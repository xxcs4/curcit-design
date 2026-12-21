"use strict";
/* ================= geometry ================= */
const SIDES=['t','r','b','l'],DIR={t:[0,-1],r:[1,0],b:[0,1],l:[-1,0]};
function rotPt(p,x,y){const d=PD[p.type],cx=d.w/2,cy=d.h/2,a=(p.rot||0)*Math.PI/180,dx=x-cx,dy=y-cy,c=Math.round(Math.cos(a)),s=Math.round(Math.sin(a));return[p.x+cx+dx*c-dy*s,p.y+cy+dx*s+dy*c]}
function pinW(p,i){const pin=PD[p.type].pins[i],[x,y]=rotPt(p,pin.x,pin.y),k=((p.rot||0)/90)|0;return{x,y,s:SIDES[(SIDES.indexOf(pin.s)+k)%4],n:pin.n,lo:pin.lo}}
let P3D=null,D3ON=false;const D3={c:Math.cos(28*Math.PI/180),s:Math.sin(28*Math.PI/180)};
function pinD(p,i){const P=pinW(p,i);if(D3ON&&P3D&&P3D[p.type]){const z=P3D[p.type].z[i]||0;P.y-=z*D3.s/D3.c}return P}
function spr3(d){return D3ON&&P3D&&P3D[d.id]?P3D[d.id]:null}
function bbox(p){const d=PD[p.type],sw=(p.rot||0)%180!=0,w=sw?d.h:d.w,h=sw?d.w:d.h,cx=p.x+d.w/2,cy=p.y+d.h/2;return{x:cx-w/2,y:cy-h/2,w,h}}
function sceneBounds(s){if(!s.parts.length)return{x:0,y:0,w:400,h:300};let a=1e9,b=1e9,c=-1e9,e=-1e9;for(const p of s.parts){const q=bbox(p);a=Math.min(a,q.x);b=Math.min(b,q.y);c=Math.max(c,q.x+q.w);e=Math.max(e,q.y+q.h+18)}return{x:a-40,y:b-40,w:c-a+80,h:e-b+80}}

/* ================= drawing primitives ================= */
const rect=(x,y,w,h,rx,f,s,sw,ex='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" stroke="${s}" stroke-width="${sw}" ${ex}/>`;
const circ=(x,y,r,f,s='none',sw=0,ex='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${s}" stroke-width="${sw}" ${ex}/>`;
const line=(x1,y1,x2,y2,s,sw,ex='')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${s}" stroke-width="${sw}" stroke-linecap="round" ${ex}/>`;
const txt=(x,y,s,fs,f,font,ex='')=>`<text x="${x}" y="${y}" font-size="${fs}" fill="${f}" font-family='${font}' ${ex}>${esc(s)}</text>`;
function dS(th){return th.det.ds!=='none'?th.det.ds:'none'}
function dc(th,c){/* detail colour that keeps meaning in mono/dark themes */return['mono','paper','none','dark','black','glass','pcb'].includes(th.fill)?(th.fill=='glass'?'rgba(255,255,255,.25)':(th.fill=='pcb'?mix(c,'#0b5d2f',.5):'none')):F(th,c)}

function drawPart(d,th,p){
 const pc=(p&&d.id=='led'&&p.props&&LEDC[p.props.color])?LEDC[p.props.color][0]:d.c;
 const w=d.w,h=d.h,f=F(th,pc),s=S(th,d.c),sw=th.sw,r=th.r,ds=dS(th),D=th.det,o=[];
 if(th.render=='schem'){
  o.push(rect(0,0,w,h,r,th.fill=='none'?'none':'#ffffff',th.stroke,sw));
  const fs=Math.max(8,Math.min(13,w/9));
  o.push(txt(w/2,h/2+fs/3,(d.sh||d.en).replace(/ \(.*\)/,''),fs,th.text,th.font,'text-anchor="middle" font-weight="700"'));
  return o.join('');
 }
 const sub=d.sub||'';
 const lead=(x1,y1,x2,y2,c)=>line(x1,y1,x2,y2,WCOL(th,c),2.2);
 switch(d.shape){
 case'board':case'module':{
  const rr=d.shape=='board'?r:Math.min(r,4);
  o.push(rect(0,0,w,h,rr,f,s,sw));
  if(d.shape=='board'&&w>100){for(const[x,y]of[[9,9],[w-9,9],[9,h-9],[w-9,h-9]])o.push(circ(x,y,3.6,th.bg,s,sw*0.7))}
  else if(w>=60&&!['grid','sonar','lens','esc','heatsink'].includes(sub)){o.push(circ(6,6,2.6,th.bg,s,.8),circ(w-6,6,2.6,th.bg,s,.8))}
  // edge connectors
  for(const p of d.pins){
   const edge=p.x<=0||p.x>=w||p.y<=0||p.y>=h; if(!edge)continue;
   if(d.shape=='module'&&!d.big)continue;
  }
  if(d.shape=='board'){
   for(const p of d.pins){
    if(p.x<=0)o.push(rect(-5,p.y-7,24,14,2,D.metal,ds,1));
    else if(p.x>=w)o.push(rect(w-19,p.y-7,24,14,2,D.metal,ds,1));
    else if(p.y>=h)o.push(rect(p.x-11,h-14,22,18,2,D.header,ds,1));
    else if(p.y<=0)o.push(rect(p.x-6,-3,12,10,1,D.header,ds,1));
   }
  }
  // header strips for interior pins
  for(const p of d.pins){if(p.x>0&&p.x<w&&p.y>0&&p.y<h){const q=d.w>300?11:9;o.push(rect(p.x-q/2,p.y-q/2,q,q,1,D.header,ds,.8))}}
  // sub details
  const cx=w/2,cy=h/2;
  if(sub=='wroom'&&!detailOn(d,th)){o.push(rect(w*0.06,h*0.24,w*0.34,h*0.52,2,D.metal,ds,1));let zz=`M${w*0.07} ${h*0.3}`;for(let i=0;i<5;i++)zz+=` h6 v${h*0.08} h6 v-${h*0.08}`;o.push(`<path d="${zz}" fill="none" stroke="${D.pin}" stroke-width="1.4"/>`);o.push(txt(w*0.66,cy+4,d.en.split(' ')[0],11,D.silk,th.font,'text-anchor="middle" font-weight="700"'))}
  else if(sub=='wroomS'&&!detailOn(d,th)){o.push(rect(w*0.22,h*0.28,w*0.28,h*0.44,2,D.metal,ds,1));o.push(txt(w*0.7,cy+4,'NANO ESP32',9.5,D.silk,th.font,'text-anchor="middle" font-weight="700"'))}
  else if(sub=='lens'){const lr=Math.min(w,h)*0.22,ly=d.id=='esp32cam'?h*0.32:cy;o.push(rect(cx-lr*1.4,ly-lr*1.4,lr*2.8,lr*2.8,3,D.chip,ds,1),circ(cx,ly,lr,dc(th,'#2a3a5a'),ds,1),circ(cx-lr*.3,ly-lr*.3,lr*.25,th.fill=='real'||th.fill=='desert'||th.fill=='kids'||th.fill=='pastel'?'#9fb6e0':'none',ds,.8));if(d.id=='esp32cam')o.push(rect(w*0.2,h*0.62,w*0.6,h*0.18,2,D.metal,ds,1))}
  else if(sub=='chipS'){const q=Math.min(w,h)*0.3;o.push(rect(cx-q/2,cy-q/2-4,q,q,2,D.chip,ds,1))}
  else if(sub=='tof'){o.push(rect(cx-9,cy-10,18,10,2,D.chip,ds,1),circ(cx-4,cy-5,2,dc(th,'#444')),circ(cx+4,cy-5,2,dc(th,'#444')))}
  else if(sub=='grid'){o.push(rect(6,4,w-12,h-22,3,f,s,sw));for(let y=10;y<h-22;y+=6)o.push(line(10,y,w-10,y,s,.8));for(let x=12;x<w-10;x+=6)o.push(line(x,8,x,h-22,s,.6))}
  else if(sub=='sonar'){for(const x of[w*0.24,w*0.76]){o.push(circ(x,cy-4,h*0.33,D.metal,ds,1),circ(x,cy-4,h*0.24,dc(th,'#333'),ds,1));for(let k=1;k<4;k++)o.push(circ(x,cy-4,h*0.06*k,'none',th.fill=='real'?'#666':ds,.6))}o.push(rect(cx-7,6,14,8,1,D.metal,ds,1))}
  else if(sub=='dome'){o.push(circ(cx,cy-4,Math.min(w,h)*0.36,F(th,'#f4f4f4'),ds=='none'?'#bbb':ds,1));for(let k=1;k<4;k++)o.push(circ(cx,cy-4,Math.min(w,h)*0.09*k,'none',ds=='none'?'#ccc':ds,.6))}
  else if(sub=='gas'){o.push(circ(cx,cy-4,Math.min(w,h)*0.32,D.metal,ds,1));for(let k=1;k<5;k++)o.push(circ(cx,cy-4,Math.min(w,h)*0.065*k,'none',th.fill=='real'?'#8a8f98':ds,.7))}
  else if(sub=='ir'){o.push(circ(cx-8,10,5,F(th,'#f0f0f0'),ds=='none'?'#999':ds,1),circ(cx+8,10,5,dc(th,'#222'),ds,1),rect(cx-7,cy+2,14,10,1,F(th,'#1f4fd0'),ds,1))}
  else if(sub=='pot'){o.push(rect(cx-8,cy-12,16,14,2,F(th,'#2a5fd8'),S(th,'#2a5fd8'),1),line(cx-4,cy-5,cx+4,cy-5,D.metal=='none'?ds:'#fff',1.4),rect(cx-12,cy+5,24,7,1,D.chip,ds,1))}
  else if(sub=='esc'){o.push(rect(10,6,w-20,h-20,8,f,s,sw),txt(cx,cy+2,'ESC',14,th.fill=='real'?'#ff5252':D.silk,th.font,'text-anchor="middle" font-weight="800"'),rect(cx-16,cy+6,32,8,2,F(th,'#d32f2f'),ds,1));
   if(th.fill=='real'||th.fill=='desert'||th.fill=='kids'){for(const p of d.pins){if(p.x<=0)o.push(lead(0,p.y,10,p.y,p.n.includes('red')?'#e53935':p.n.includes('black')||p.n.startsWith('GND')?'#222':'#f2f2f2'));if(p.x>=w)o.push(lead(w-10,p.y,w,p.y,'#1e6fe0'));if(p.y>=h)o.push(lead(p.x,h-14,p.x,h,p.n.includes('+')?'#e53935':'#222'))}}}
  else if(sub=='heatsink'){for(let x=15;x<w-12;x+=8)o.push(rect(x,8,5,32,1,D.chip,ds,1));o.push(rect(10,44,w-20,10,1,D.chip,ds,1));for(const y of[40,54])o.push(rect(-2,y-6,14,12,1,F(th,'#1e6fe0'),ds,1),rect(w-12,y-6,14,12,1,F(th,'#1e6fe0'),ds,1))}
  else if(sub=='relay'){o.push(rect(cx-22,8,44,32,2,F(th,'#2a7bdc'),S(th,'#2a7bdc'),1),txt(cx,28,'RELAY',8,th.fill=='real'?'#fff':D.silk,th.font,'text-anchor="middle"'),rect(w-20,12,18,36,2,F(th,'#1e6fe0'),ds,1))}
  else if(sub=='screen'){o.push(rect(6,12,w-12,h-22,2,dc(th,'#050505'),ds,1));for(let k=0;k<3;k++)o.push(rect(12,22+k*10,(w-28)*(0.9-k*0.2),4,1,th.fill=='real'?'#4fc3f7':(D.ds=='none'?'#888':D.ds),'none',0))}
  else if(sub=='lcd'){o.push(rect(20,12,w-34,h-24,3,dc(th,'#9ccc4a'),ds,1));for(let row=0;row<2;row++)for(let k=0;k<16;k++)o.push(rect(28+k*9.3,20+row*20,7,14,1,th.fill=='real'?'rgba(30,70,20,.25)':'none',ds,.4));o.push(txt(30,33,'HELLO CPSAR',11,th.fill=='real'?'#1e3a10':D.silk,'Consolas,monospace'))}
  else if(sub=='seg'){o.push(rect(8,8,w-24,h-16,2,dc(th,'#111'),ds,1),txt(8+(w-24)/2,h/2+9,'88:88',24,th.fill=='real'?'#ff3d3d':(D.ds=='none'?'#333':D.ds),'Consolas,monospace','text-anchor="middle" font-weight="700"'))}
  else if(sub=='antenna'){let zz=`M${w-8} 10`;for(let i=0;i<4;i++)zz+=` v${(h-20)/8} h-10 v${(h-20)/8} h10`;o.push(`<path d="${zz}" fill="none" stroke="${D.pin}" stroke-width="2"/>`);const q=Math.min(w,h)*0.26;o.push(rect(cx-q/2-6,cy-q/2,q,q,2,D.chip,ds,1))}
  else if(sub=='coil'){for(let k=0;k<4;k++)o.push(rect(14+k*5,10+k*5,w-28-k*10,h-34-k*10,6,'none',th.fill=='real'?'#e2b33c':D.pin,1.6));o.push(rect(cx-9,h-30,18,12,1,D.chip,ds,1))}
  else if(sub=='patch'){const q=Math.min(w,h)*0.48;o.push(rect(cx-q/2,cy-q/2-6,q,q,3,F(th,'#d8c9a3'),ds=='none'?'#a89870':ds,1),circ(cx,cy-6,3,D.metal,ds,1))}
  else if(sub=='buck'){o.push(circ(w*0.3,cy,12,D.chip,ds,1),txt(w*0.3,cy+3,'330',7,D.silk,th.font,'text-anchor="middle"'),rect(w*0.55,cy-8,12,16,2,F(th,'#1e6fe0'),ds,1),circ(w*0.78,cy,7,dc(th,'#1a1a1a'),ds,1))}
  else if(sub=='mic'){o.push(circ(w*0.3,cy,12,D.metal,ds,1),circ(w*0.3,cy,8,dc(th,'#222'),ds,1),rect(w*0.55,cy-8,12,16,2,F(th,'#2a5fd8'),ds,1))}
  else if(sub=='traces'){for(let k=0;k<5;k++)o.push(rect(10+k*5,8,3,h-34,1,D.pin,'none',0))}
  else if(sub=='touch'){o.push(circ(cx,cy-5,13,D.pin,'none',0),circ(cx,cy-5,9,f,'none',0),circ(cx,cy-5,4,D.pin,'none',0))}
  else if(sub=='stick'){o.push(rect(18,10,w-26,w-26,4,D.metal,ds,1),circ(cx+4,cy-5,22,dc(th,'#2a2a2a'),ds,1),circ(cx+4,cy-5,13,dc(th,'#111'),ds,1))}
  else if(sub=='keys'){const lab='123A456B789C*0#D';for(let r2=0;r2<4;r2++)for(let c2=0;c2<4;c2++){const x=10+c2*24,y=8+r2*24;o.push(rect(x,y,20,20,4,th.fill=='real'||th.fill=='desert'?(c2==3?'#d84343':'#3c7be0'):'none',ds=='none'?'#888':ds,1),txt(x+10,y+14,lab[r2*4+c2],10,th.fill=='real'?'#fff':D.silk,th.font,'text-anchor="middle" font-weight="700"'))}}
  else if(sub=='term'){o.push(rect(w-26,4,22,h-8,2,F(th,'#1e6fe0'),ds,1),rect(cx-12,cy-8,22,16,2,D.chip,ds,1))}
  else if(sub=='matrix'){o.push(rect(16,6,w-22,w-22,2,dc(th,'#111'),ds,1));for(let r2=0;r2<8;r2++)for(let c2=0;c2<8;c2++)o.push(circ(22+c2*((w-34)/7.6),12+r2*((w-34)/7.6),3.4,th.fill=='real'?'#5a1010':D.pin,'none',0))}
  else if(sub=='tag'){o.push(txt(cx,cy+4,d.tag,11,th.fill=='real'?'#fff':D.silk,th.font,'text-anchor="middle" font-weight="800"'))}
  const realF=['real','desert','kids'].includes(th.fill)||th.photo;
  if(d.shape=='board'&&realF&&DETAIL[d.id]){o.push(DETAIL[d.id](d,th,D));}
  else if(d.shape=='board'&&!['wroom','wroomS'].includes(sub)){const q=Math.min(w,h)*0.26;if(sub!='lens')o.push(rect(cx-q/2,cy-q/2-h*0.04,q,q,2,D.chip,ds,1));o.push(txt(cx,cy+q*0.5+h*0.12,d.en,Math.max(9,Math.min(15,w/16)),D.silk,th.font,'text-anchor="middle" font-weight="700" opacity=".92"'))}
  break}
 case'servo':{o.push(rect(16,8,w-22,h-16,3,f,s,sw),rect(10,h/2-5,w-10,10,3,f,s,sw),circ(17,h/2,2,th.bg,s,.6),circ(w-4,h/2,2,th.bg,s,.6),circ(w-28,h/2,10,F(th,'#f2f2f2'),ds=='none'?'#999':ds,1),rect(w-31,4,6,h/2-4,3,F(th,'#f2f2f2'),ds=='none'?'#999':ds,1),circ(w-28,h/2,3,D.metal,ds,1),txt(w*0.42,h/2+4,d.id=='sg90'?'SG90':'MG996R',9,th.fill=='real'?'#fff':D.silk,th.font,'text-anchor="middle" font-weight="700"'));
  const cols=['#7b4a2a','#e53935','#fb8c00'];d.pins.forEach((p,i)=>o.push(lead(0,p.y,16,p.y,cols[i])));break}
 case'motor':{o.push(rect(14,4,w-36,h-8,10,f,s,sw),`<ellipse cx="${w-22}" cy="${h/2}" rx="8" ry="${h/2-4}" fill="${f}" stroke="${s}" stroke-width="${sw}"/>`,rect(w-16,h/2-3,16,6,2,D.metal,ds,1));for(let x=26;x<w-36;x+=10)o.push(line(x,8,x,h-8,s,.5,'opacity=".5"'));d.pins.forEach(p=>o.push(rect(4,p.y-3,12,6,1,D.pin,ds,1)));break}
 case'bldc':{const rr=Math.min(w,h)/2-6;o.push(circ(w/2+4,h/2,rr,f,s,sw),circ(w/2+4,h/2,rr*0.55,D.metal,ds,1),circ(w/2+4,h/2,4,D.chip,ds,1));for(let k=0;k<6;k++){const a=k*Math.PI/3;o.push(line(w/2+4+Math.cos(a)*rr*.62,h/2+Math.sin(a)*rr*.62,w/2+4+Math.cos(a)*rr*.92,h/2+Math.sin(a)*rr*.92,s,1.2))}
  d.pins.forEach(p=>o.push(lead(0,p.y,w/2-rr+4,p.y,d.id=='stepper'?'#e53935':'#222')));break}
 case'battery':{const bw=w-10;o.push(rect(0,0,bw,h,6,f,s,sw),rect(8,6,bw-16,h-12,3,'none',th.fill=='real'?'rgba(255,255,255,.35)':ds,1),txt(bw/2,h/2+5,d.tag,13,th.fill=='real'||th.fill=='desert'?'#fff':D.silk,th.font,'text-anchor="middle" font-weight="800"'));d.pins.forEach(p=>o.push(lead(bw,p.y,w,p.y,p.n.startsWith('+')?'#e53935':'#222')));break}
 case'led':{const lx=w/2,col=d.id=='rgbled'?'#e8f0ff':pc;o.push(...d.pins.map(p=>line(p.x,34,p.x,h,D.metal=='none'?ds:'#9aa0a6',1.6)),rect(lx-13,30,26,5,1,F(th,col),S(th,col),1),`<path d="M${lx-11} 31 V18 A11 11 0 0 1 ${lx+11} 18 V31 Z" fill="${F(th,col)}" fill-opacity=".9" stroke="${S(th,col)}" stroke-width="${sw}"/>`);if(th.fill=='real')o.push(`<path d="M${lx-6} 26 V18 A6 6 0 0 1 ${lx} 12" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="2"/>`);break}
 case'resistor':{o.push(line(0,h/2,w,h/2,D.metal=='none'?ds:'#9aa0a6',1.8),rect(w*0.24,2,w*0.52,h-4,7,f,s,sw));['#7b4a2a','#222222','#e53935','#c9a227'].forEach((c,i)=>o.push(rect(w*0.32+i*8,2,4,h-4,0,dc(th,c),'none',0)));break}
 case'cap':{o.push(...d.pins.map(p=>line(p.x,h*0.6,p.x,h,D.metal=='none'?ds:'#9aa0a6',1.6)),rect(3,0,w-6,h*0.62,5,f,s,sw),rect(w-11,2,5,h*0.62-4,1,th.fill=='real'?'#cfd8ff':ds,'none',0),txt(w-8.5,h*0.36,'−',9,th.fill=='real'?'#1f3fa0':th.bg,th.font,'text-anchor="middle"'));break}
 case'buzzer':{o.push(...d.pins.map(p=>line(p.x,40,p.x,h,D.metal=='none'?ds:'#9aa0a6',1.6)),circ(w/2,22,21,f,s,sw),circ(w/2,22,7,dc(th,'#444'),ds,1),txt(w/2-12,14,'+',10,th.fill=='real'?'#fff':D.silk,th.font,'text-anchor="middle"'));break}
 case'button':{o.push(line(0,h/2,10,h/2,D.metal=='none'?ds:'#9aa0a6',2),line(w-10,h/2,w,h/2,D.metal=='none'?ds:'#9aa0a6',2),rect(6,6,w-12,h-12,3,D.metal=='none'?'none':D.metal,ds=='none'?'#777':ds,1),circ(w/2,h/2,(w-12)*0.3,f,s,sw));break}
 case'pot':{o.push(...d.pins.map(p=>line(p.x,h-20,p.x,h,D.metal=='none'?ds:'#9aa0a6',1.6)),rect(4,0,w-8,h-18,4,f,s,sw),circ(w/2,(h-18)/2,13,D.metal,ds,1),line(w/2,(h-18)/2,w/2,(h-18)/2-11,D.chip=='none'?ds:D.chip,2.5));break}
 case'diode':{o.push(line(0,h/2,w,h/2,D.metal=='none'?ds:'#9aa0a6',1.8),rect(w*0.28,3,w*0.44,h-6,3,f,s,sw),rect(w*0.62,3,5,h-6,0,D.metal=='none'?ds:'#d0d0d0','none',0));break}
 case'to92':{o.push(...d.pins.map(p=>line(p.x,30,p.x,h,D.metal=='none'?ds:'#9aa0a6',1.6)),`<path d="M5 30 V14 A15 15 0 0 1 35 14 V30 Z" fill="${f}" stroke="${s}" stroke-width="${sw}"/>`,txt(20,24,d.tag||'18B20',6.5,th.fill=='real'?'#ccc':D.silk,th.font,'text-anchor="middle"'));break}
 case'ldr':{o.push(...d.pins.map(p=>line(p.x,34,p.x,h,D.metal=='none'?ds:'#9aa0a6',1.6)),circ(w/2,18,16,f,s,sw),`<path d="M${w/2-9} 12 h18 l-18 4 h18 l-18 4 h18 l-18 4 h18" fill="none" stroke="${th.fill=='real'?'#b5542a':ds}" stroke-width="1.4"/>`);break}
 case'panel':{const bw=w-10;o.push(rect(0,0,bw,h,3,f,s,sw));for(let x=bw/4;x<bw;x+=bw/4)o.push(line(x,4,x,h-4,D.metal=='none'?ds:'#9fb3d9',1));for(let y=h/3;y<h;y+=h/3)o.push(line(4,y,bw-4,y,D.metal=='none'?ds:'#9fb3d9',1));d.pins.forEach(p=>o.push(lead(bw,p.y,w,p.y,p.n=='+'?'#e53935':'#222')));break}
 case'strip':{o.push(rect(10,4,w-10,h-8,3,f,s==='none'?'none':'#bbb',sw||1));for(let x=26;x<w-6;x+=34){o.push(rect(x-8,h/2-8,16,16,2,F(th,'#fafafa'),ds=='none'?'#bbb':ds,1),circ(x,h/2,4,th.fill=='real'?['#ff5252','#69f0ae','#40c4ff','#ffd740','#e040fb'][(x/34|0)%5]:D.pin))}d.pins.forEach((p,i)=>o.push(lead(0,p.y,10,p.y,['#e53935','#2e9e48','#f2f2f2'][i])));break}
 case'breadboard':{const ph=th.photo;o.push(rect(0,0,w,h,6,f,s,sw));if(ph)o.push(rect(0,0,w,h,6,`url(#${PID}gs)`,'none',0));
  o.push(rect(6,104,w-12,12,2,th.fill=='real'||ph?'#e3ded3':'none',ds=='none'?'#cfc8b8':ds,1));
  const railC=[['#d32f2f',14],['#1565c0',36],['#d32f2f',174],['#1565c0',196]];railC.forEach(([c,y])=>o.push(line(12,y,w-12,y,F(th,c),1.2,'opacity=".8"')));
  const hole=th.fill=='real'||th.fill=='desert'||th.fill=='kids'||ph?'#3a3833':th.det.pin;
  d.pins.forEach(p=>o.push(`<rect x="${p.x-2.3}" y="${p.y-2.3}" width="4.6" height="4.6" rx="0.8" fill="${hole}"/>`));
  for(let c=1;c<=30;c+=(c==1?4:5))o.push(txt(20+(c-1)*10,52,String(c),6,th.fill=='mono'||th.fill=='paper'?'#555':'#9a9284',th.font,'text-anchor="middle"'));
  'abcdefghij'.split('').forEach((r,k)=>o.push(txt(8,(k<5?62+k*10:122+(k-5)*10),r,6,'#9a9284',th.font,'text-anchor="middle"')));
  break}
 case'photo':{o.push(`<clipPath id="${PID}c${d.id}"><rect width="${w}" height="${h}" rx="8"/></clipPath>`,rect(0,0,w,h,8,'#ffffff','none',0),`<image href="${d.img}" x="0" y="0" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice" clip-path="url(#${PID}c${d.id})"${th.fill=='mono'||th.fill=='paper'?' filter="grayscale(1)" opacity=".85"':''}/>`,rect(0,0,w,h,8,'none',th.stroke=='auto'||th.stroke=='light'||th.stroke=='soft'?'#555':th.stroke,Math.max(1,sw)));break}
 case'fan':{const cx=w/2+4,cy=h/2,rr=Math.min(w,h)/2-4;o.push(rect(8,0,w-8,h,6,f,s,sw),circ(cx,cy,rr-2,dc(th,'#111'),ds,1));for(let k=0;k<7;k++){const a=k*Math.PI*2/7;o.push(`<path d="M${cx} ${cy} q${Math.cos(a)*rr*.6} ${Math.sin(a)*rr*.6} ${Math.cos(a+.6)*rr*.85} ${Math.sin(a+.6)*rr*.85}" fill="none" stroke="${D.metal=='none'?ds:'#555'}" stroke-width="5" stroke-linecap="round"/>`)}o.push(circ(cx,cy,7,F(th,'#333'),ds,1));d.pins.forEach((p,i)=>o.push(lead(0,p.y,10,p.y,i?'#222':'#e53935')));break}
 case'supply':{o.push(rect(0,0,w-6,h,8,f,s,sw),rect(10,10,w-34,h*0.42,3,dc(th,'#0b1a10'),ds,1),txt(10+(w-34)/2,10+h*0.21+5,d.tag,12,th.fill=='real'?'#7CFC9A':D.silk,'Consolas,monospace','text-anchor="middle" font-weight="700"'),circ(18,h-14,5,F(th,'#d32f2f'),ds,1),circ(34,h-14,5,F(th,'#222'),ds,1));d.pins.forEach(p=>o.push(rect(w-14,p.y-5,14,10,2,D.metal,ds,1)));break}
 case'hotspot':{o.push(rect(0,0,w,h,14,f,s,sw),rect(18,16,w-36,h-34,4,dc(th,'#0d2233'),ds,1),txt(w/2,h/2+2,'4G LTE',14,th.fill=='real'?'#4fc3f7':D.silk,th.font,'text-anchor="middle" font-weight="800"'));for(let k=0;k<4;k++)o.push(rect(w-50+k*7,h-26-k*4,4,6+k*4,1,th.fill=='real'?'#4fc3f7':D.pin,'none',0));o.push(rect(-4,38,12,14,2,D.metal,ds,1));break}
 }
 if(th.photo)o.push(photoSheen(d,PID));
 return o.join('');
}
function pinMarks(d,th){if(d.shape=='breadboard')return'';return d.pins.map(p=>{if(th.render=='schem')return rect(p.x-2.2,p.y-2.2,4.4,4.4,0,th.stroke,'none',0);return circ(p.x,p.y,d.w>300?2.7:2.3,th.det.pin,th.det.pin==th.bg?'#888':'none',0)}).join('')}

/* ================= wires ================= */
function wirePath(a,b,route,pts){
 const da=DIR[a.s]||[0,0],db=DIR[b.s]||[0,0];
 if(pts&&pts.length){
  if(route=='straight')return`M${a.x} ${a.y} `+pts.map(q=>`L${q.x} ${q.y}`).join(' ')+` L${b.x} ${b.y}`;
  if(route=='curve'){
   const P=[a,...pts,b],T=P.map((p,i)=>{if(i===0){const dd=Math.max(24,Math.hypot(P[1].x-a.x,P[1].y-a.y)*0.36);return[da[0]*dd,da[1]*dd]}if(i===P.length-1){const dd=Math.max(24,Math.hypot(b.x-P[i-1].x,b.y-P[i-1].y)*0.36);return[-db[0]*dd,-db[1]*dd]}return[(P[i+1].x-P[i-1].x)*0.24,(P[i+1].y-P[i-1].y)*0.24]});
   let d=`M${P[0].x} ${P[0].y}`;for(let i=0;i<P.length-1;i++){d+=` C${P[i].x+T[i][0]} ${P[i].y+T[i][1]} ${P[i+1].x-T[i+1][0]} ${P[i+1].y-T[i+1][1]} ${P[i+1].x} ${P[i+1].y}`}return d;
  }
  const a1=[a.x+da[0]*12,a.y+da[1]*12],b1=[b.x+db[0]*12,b.y+db[1]*12];
  let d=`M${a.x} ${a.y} L${a1[0]} ${a1[1]}`,cx=a1[0],cy=a1[1];
  for(const q of pts){if(Math.abs(q.x-cx)>=Math.abs(q.y-cy))d+=` L${q.x} ${cy} L${q.x} ${q.y}`;else d+=` L${cx} ${q.y} L${q.x} ${q.y}`;cx=q.x;cy=q.y}
  if(da[0]!==0||db[0]!==0)d+=` L${b1[0]} ${cy} L${b1[0]} ${b1[1]}`;else d+=` L${cx} ${b1[1]} L${b1[0]} ${b1[1]}`;
  return d+` L${b.x} ${b.y}`;
 }
 if(route=='straight')return`M${a.x} ${a.y} L${b.x} ${b.y}`;
 if(route=='curve'){const dist=Math.hypot(b.x-a.x,b.y-a.y),k=Math.max(28,dist*0.38);return`M${a.x} ${a.y} C${a.x+da[0]*k} ${a.y+da[1]*k} ${b.x+db[0]*k} ${b.y+db[1]*k} ${b.x} ${b.y}`}
 const a1=[a.x+da[0]*14,a.y+da[1]*14],b1=[b.x+db[0]*14,b.y+db[1]*14];
 let mid;if(da[0]!==0){const mx=(a1[0]+b1[0])/2;mid=`L${mx} ${a1[1]} L${mx} ${b1[1]}`}else{const my=(a1[1]+b1[1])/2;mid=`L${a1[0]} ${my} L${b1[0]} ${my}`}
 return`M${a.x} ${a.y} L${a1[0]} ${a1[1]} ${mid} L${b1[0]} ${b1[1]} L${b.x} ${b.y}`;
}
function drawWire(w,s,th,selected,interactive){
 const pa=s.parts.find(p=>p.uid==w.a.p),pb=s.parts.find(p=>p.uid==w.b.p);if(!pa||!pb)return'';
 const A=pinD(pa,w.a.i),B=pinD(pb,w.b.i),d=wirePath(A,B,ROUTE||th.wire.route,w.pts),c=WCOL(th,WC[w.c]||w.c),W=th.wire.w,o=[];
 if(th.wire.outline)o.push(`<path d="${d}" fill="none" stroke="${mix(c,'#000000',.45)}" stroke-width="${W+2}" stroke-linecap="round" stroke-linejoin="round"/>`);
 o.push(`<path d="${d}" fill="none" stroke="${c}" stroke-width="${W}" stroke-linecap="round" stroke-linejoin="round"/>`);
 if(th.wire.shine)o.push(`<path d="${d}" fill="none" stroke="#ffffff" stroke-opacity=".28" stroke-width="${W*0.3}" stroke-linecap="round" transform="translate(-1 -1.2)"/>`);
 if(th.wire.pads)o.push(circ(A.x,A.y,4.5,c),circ(B.x,B.y,4.5,c));
 if(selected)o.push(`<path d="${d}" fill="none" stroke="#f28c28" stroke-width="${W+5}" stroke-opacity=".45" stroke-linecap="round" stroke-dasharray="6 5"/>`);
 if(interactive)o.push(`<path d="${d}" fill="none" stroke="transparent" stroke-width="${Math.max(12,W+8)}" data-wire="${w.id}"/>`);
 if(selected&&interactive&&w.pts&&w.pts.length)w.pts.forEach((pt,idx)=>o.push(`<circle cx="${pt.x}" cy="${pt.y}" r="5.5" fill="#0f172a" stroke="#f28c28" stroke-width="2.2" data-wpt="${w.id}:${idx}" style="cursor:grab"/>`));
 return o.join('');
}

/* ================= scene ================= */
let PID='m';
function defs(th,pid,vb){
 PID=pid;let g='';
 if(th.grid=='dots')g=`<pattern id="${pid}g" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1.1" fill="${th.gc}"/></pattern>`;
 if(th.grid=='lines')g=`<pattern id="${pid}g" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="${th.gc}" stroke-width="1"/></pattern>`;
 const bgG=th.bg2?`<linearGradient id="${pid}bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${th.bg}"/><stop offset="1" stop-color="${th.bg2}"/></linearGradient>`:'';
 let f='';
 if(th.filter=='glow')f=`<filter id="${pid}f" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`;
 if(th.filter=='rough')f=`<filter id="${pid}f"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="3.2"/></filter>`;
 if(th.filter=='pencil')f=`<filter id="${pid}f"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="1" seed="7" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="1.6" result="d"/><feComponentTransfer in="d"><feFuncA type="linear" slope=".85"/></feComponentTransfer></filter>`;
 const sb=`<filter id="${pid}sb" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="5"/></filter>`;
 let ph='';if(th.photo){const L=(id,st,x2,y2)=>`<linearGradient id="${pid}${id}" x1="0" y1="0" x2="${x2??1}" y2="${y2??1}">${st.map(([o,c,a])=>`<stop offset="${o}" stop-color="${c}" stop-opacity="${a??1}"/>`).join('')}</linearGradient>`;
  ph=L('gm',[[0,'#f7f8fa'],[.45,'#b9bfc7'],[.55,'#9aa1aa'],[1,'#e9ecef']],0,1)+L('gg',[[0,'#fff3b0'],[.5,'#d4a12f'],[1,'#f6d77a']])+L('gc',[[0,'#3b3d42'],[.5,'#1d1e21'],[1,'#0c0c0d']])+L('gh',[[0,'#2b2b2b'],[1,'#0a0a0a']],0,1)
   +L('gs',[[0,'#ffffff',.30],[.35,'#ffffff',.06],[.7,'#000000',0],[1,'#000000',.22]])+L('gy',[[0,'#000000',.25],[.3,'#ffffff',.35],[.55,'#ffffff',.05],[1,'#000000',.35]],0,1)
   +`<radialGradient id="${pid}gl" cx=".35" cy=".3" r=".7"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset=".4" stop-color="#fff" stop-opacity=".1"/><stop offset="1" stop-color="#000" stop-opacity=".2"/></radialGradient>`
   +`<pattern id="${pid}tr" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M0 10h14l6 6h20M8 40V28l6-6M30 0v8l-6 6" fill="none" stroke="#ffffff" stroke-opacity=".10" stroke-width="1.2"/></pattern>`
   +`<filter id="${pid}ds" x="-20%" y="-20%" width="150%" height="160%"><feDropShadow dx="2.5" dy="5" stdDeviation="3.5" flood-color="#000" flood-opacity="${th.dark?.55:.3}"/></filter>`}
 let wd='';if(th.wood)wd=`<filter id="${pid}wd" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.0035 0.11" numOctaves="4" seed="11"/><feColorMatrix type="matrix" values="0.62 0 0 0 0.16  0.40 0 0 0 0.09  0.20 0 0 0 0.03  0 0 0 0 1"/></filter><radialGradient id="${pid}vg" cx=".5" cy=".45" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></radialGradient><radialGradient id="${pid}lamp" cx=".3" cy=".15" r=".6"><stop offset="0" stop-color="#ffe8c2" stop-opacity=".22"/><stop offset="1" stop-color="#ffe8c2" stop-opacity="0"/></radialGradient>`;
 return`<defs>${g}${bgG}${f}${sb}${ph}${wd}</defs>`;
}
function scene(s,th,o){
 // o: {pid, interactive, view|vb, sel, pending, ptr, showPinLabels, marquee, probe, probe2}
 D3ON=!!(th.d3&&P3D);const pid=o.pid,out=[defs(th,pid)],bgFill=th.bg2?`url(#${pid}bg)`:th.bg;
 if(o.vb)out.push(rect(o.vb.x,o.vb.y,o.vb.w,o.vb.h,0,bgFill,'none',0));else out.push(`<rect width="100%" height="100%" fill="${bgFill}"/>`);
 if(th.wood){for(const fl of[`${bgFill}" filter="url(#${pid}wd)`,`url(#${pid}lamp)`,`url(#${pid}vg)`])out.push(o.vb?`<rect x="${o.vb.x}" y="${o.vb.y}" width="${o.vb.w}" height="${o.vb.h}" fill="${fl}"/>`:`<rect width="100%" height="100%" fill="${fl}"/>`)}
 out.push(o.view?`<g transform="translate(${o.view.tx} ${o.view.ty}) scale(${o.view.s})${D3ON?` scale(1 ${D3.c})`:''}">`:(D3ON?`<g transform="scale(1 ${D3.c})">`:'<g>'));
 if(th.grid!='none')out.push(o.vb?rect(o.vb.x,o.vb.y,o.vb.w,o.vb.h,0,`url(#${pid}g)`,'none',0):rect(-20000,-20000,40000,40000,0,`url(#${pid}g)`,'none',0));
 out.push(`<g ${th.filter?`filter="url(#${pid}f)"`:''}>`);
 const ord=[...s.parts.filter(p=>PD[p.type]&&PD[p.type].shape=='breadboard'),...s.parts.filter(p=>!PD[p.type]||PD[p.type].shape!='breadboard')];
 if(D3ON){const cyc=p=>p.y+PD[p.type].h/2;ord.sort((a,b)=>(PD[a.type].shape=='breadboard'?-1e6:cyc(a))-(PD[b.type].shape=='breadboard'?-1e6:cyc(b)))}
 for(const p of ord){const d=PD[p.type];if(!d)continue;const sp=spr3(d);out.push(`<g ${o.interactive?`data-part="${p.uid}" style="cursor:${o.sim?'pointer':'move'}"`:''} ${th.photo&&!sp?`filter="url(#${pid}ds)"`:''} transform="translate(${p.x} ${p.y}) rotate(${p.rot||0} ${d.w/2} ${d.h/2})">${sp?sprite3d(p,d,sp):`${th.fidget?`<g class="fz${o.jig==p.uid?' jig':''}">`:'<g>'}${drawPart(d,th,p)}${pinMarks(d,th)}</g>`}${o.sim?simOverlay(p,d,th,o.sim.rep[p.uid],pid):''}</g>`)}
 out.push(th.photo?`<g filter="url(#${pid}ds)">`:'<g>');for(const w of s.wires)out.push(drawWire(w,s,th,(o.sel&&o.sel.w==w.id)||(o.hiW&&o.hiW.has(w.id)),o.interactive));
 if(o.hiK&&o.hiK.size){for(const k of o.hiK){const[u,i]=k.split(':').map(Number);const p=s.parts.find(q=>q.uid==u);if(!p||!PD[p.type]||PD[p.type].shape=='breadboard')continue;const P=pinD(p,i);out.push(circ(P.x,P.y,5.5,'none','#38bdf8',2.2,'pointer-events="none"'))}}out.push('</g>');
 if(o.sim)out.push(simWires(s,th,o.sim));
 out.push('</g>');
 if(o.interactive){for(const[k,h]of plugMap(s)){const[u,i]=h.split(':').map(Number);const b=s.parts.find(q=>q.uid==u);if(!b)continue;const P=pinD(b,i);out.push(rect(P.x-3.6,P.y-3.6,7.2,7.2,1.5,'none','#22c55e',1.6,'pointer-events="none"'))}}
 if(o.sim)out.push(simBadges(s,th,o.sim,o));
 // labels
 for(const p of s.parts){const b=bbox(p);out.push(txt(b.x+b.w/2,b.y+b.h+15,(p.label||PD[p.type].en)+(p.type=='resistor'?' · '+fmtR((p.props&&p.props.r)||220):''),11.5,th.text,th.font,`text-anchor="middle" font-weight="600" stroke="${th.bg}" stroke-width="3.5" paint-order="stroke" stroke-linejoin="round" ${o.interactive?`data-part="${p.uid}"`:''}`))}
 // pin labels
 const selSet=new Set(o.sel?(o.sel.ps&&o.sel.ps.length?o.sel.ps:(o.sel.p!=null?[o.sel.p]:[])):[]);
 for(const p of s.parts){const d=PD[p.type];if(d.noLabels)continue;const isSel=selSet.has(p.uid);const show=th.render=='schem'?(d.pins.length<=48):isSel||(o.view&&o.view.s>1.9);if(!show)continue;
  d.pins.forEach((pin,i)=>{const P=pinD(p,i),dd=DIR[P.s],sign=P.lo?1:-1,off=6,fs=d.pins.length>30?6.2:7;let a;
   if(dd[0]!==0){const x=P.x+dd[0]*off*sign;a=txt(x,P.y+2.4,P.n,fs,th.text,th.font,`text-anchor="${(dd[0]*sign)>0?'start':'end'}" opacity=".9"`)}
   else{const dir=dd[1]*sign; /* +1 = down */ a=dir>0?txt(P.x-off,P.y+2.4,P.n,fs,th.text,th.font,`text-anchor="end" transform="rotate(-90 ${P.x} ${P.y})" opacity=".9"`):txt(P.x+off,P.y+2.4,P.n,fs,th.text,th.font,`text-anchor="start" transform="rotate(-90 ${P.x} ${P.y})" opacity=".9"`)}
   out.push(a)})}
 // selection boxes (single or multi-select)
 for(const uid of selSet){const p=s.parts.find(q=>q.uid==uid);if(p){const b=bbox(p);out.push(rect(b.x-6,b.y-6,b.w+12,b.h+12,6,'none','#f28c28',1.7,'stroke-dasharray="6 4" pointer-events="none"'))}}
 if(o.marquee)out.push(rect(o.marquee.x,o.marquee.y,o.marquee.w,o.marquee.h,3,'rgba(56,189,248,0.12)','#38bdf8',1.4,'stroke-dasharray="5 3" pointer-events="none"'));
 // pin hit / highlight layer
 if(o.interactive){
  const used=new Set();s.wires.forEach(w=>{used.add(w.a.p+':'+w.a.i);used.add(w.b.p+':'+w.b.i)});
  for(const p of s.parts){const d=PD[p.type];d.pins.forEach((pin,i)=>{const P=pinD(p,i),k=p.uid+':'+i,isP=o.pending&&o.pending.p==p.uid&&o.pending.i==i;
   if(isP)out.push(circ(P.x,P.y,7,'none','#f28c28',2.5));
   out.push(`<circle cx="${P.x}" cy="${P.y}" r="${d.shape=='breadboard'?4.4:d.pins.length>30?5:6.5}" fill="${used.has(k)?'transparent':'rgba(242,140,40,0.001)'}" data-pin="${k}" style="cursor:crosshair"><title>${esc(pname(d)+' — '+pin.n)}</title></circle>`)})}
  const drawProbeTag=(k,col,lbl,dy)=>{const[u,i]=k.split(':').map(Number);const p=s.parts.find(q=>q.uid==u);if(!p)return;const P=pinD(p,i),v=pinVolt(k),ia=o.sim.pinOut[o.sim.net.kinds[k]?k+'#V':k]||0;
   const t1=`${lbl} · ${PD[p.type].pins[i].n}`,t2=v==null?'not connected':`${v.toFixed(2)} V`+(Math.abs(ia)>1e-5?` · ${Math.abs(ia)>=1?Math.abs(ia).toFixed(2)+' A':(Math.abs(ia)*1000).toFixed(1)+' mA'}`:'');
   const tw=Math.max(t1.length,t2.length)*6.1+16;out.push(`<g pointer-events="none">${circ(P.x,P.y,7,'none',col,2.5)}${rect(P.x+10,P.y-34+dy,tw,30,6,'#0e1117',col,1.2)}${txt(P.x+18,P.y-21+dy,t1,10,col,'system-ui,sans-serif','font-weight="700"')}${txt(P.x+18,P.y-9+dy,t2,11.5,'#f1f5f9','system-ui,sans-serif','font-weight="700"')}</g>`)};
  if(o.probe&&o.sim)drawProbeTag(o.probe,'#38bdf8','CH1',0);
  if(o.probe2&&o.sim)drawProbeTag(o.probe2,'#f28c28','CH2',o.probe===o.probe2?34:0);
  if(o.pending&&o.ptr){const p=s.parts.find(q=>q.uid==o.pending.p);if(p){const P=pinD(p,o.pending.i);out.push(line(P.x,P.y,o.ptr.x,o.ptr.y,'#f28c28',2,'stroke-dasharray="5 4"'))}}
 }
 out.push('</g>');return out.join('');
}


/* ================= simulation overlays ================= */
function anim(attr,from,to,dur){return`<animate attributeName="${attr}" from="${from}" to="${to}" dur="${dur}s" repeatCount="indefinite"/>`}
function spin(cx,cy,spd){if(!spd||Math.abs(spd)<.02)return'';const dur=Math.max(.15,1.2/Math.abs(spd)).toFixed(2),to=spd<0?-360:360;return`<animateTransform attributeName="transform" type="rotate" from="0 ${cx} ${cy}" to="${to} ${cx} ${cy}" dur="${dur}s" repeatCount="indefinite"/>`}
function simOverlay(p,d,th,r,pid){
 if(!r)return'';const w=d.w,h=d.h,v=r.vis||{},o=[];
 if(r.state=='burnt'){o.push(`<g pointer-events="none"><ellipse cx="${w/2}" cy="${h/2}" rx="${Math.max(16,w*.35)}" ry="${Math.max(12,h*.3)}" fill="#333" opacity=".55" filter="url(#${pid}sb)"/>${line(w/2-10,h/2-10,w/2+10,h/2+10,'#ff3b30',4)}${line(w/2+10,h/2-10,w/2-10,h/2+10,'#ff3b30',4)}</g>`);return o.join('')}
 if(d.cat=='mcu'&&v.on)o.push(circ(d.w-14,d.h-14,3.5,'#39ff6a','none',0,'opacity=".95"'),circ(d.w-14,d.h-14,7,'#39ff6a','none',0,`opacity=".35" filter="url(#${pid}sb)"`));
 if(v.b){let lx=w/2,ly=22;const tot=v.b.reduce((a,x)=>a+x.b,0);if(tot>0.02){let col=v.b.length==1?v.b[0].col:'#ffffff';if(v.b.length>1){const rgb=[0,0,0];v.b.forEach(x=>{const c=hx(x.col);c.forEach((q,i)=>rgb[i]+=q*x.b)});const m=Math.max(...rgb,1);col=toHex(rgb.map(q=>q/m*255))}
  const b=Math.min(1,tot);o.push(`<g pointer-events="none"><circle cx="${lx}" cy="${ly}" r="${12+16*b}" fill="${col}" opacity="${(.25+.5*b).toFixed(2)}" filter="url(#${pid}sb)"/><circle cx="${lx}" cy="${ly}" r="${5+4*b}" fill="#ffffff" opacity="${(.4+.5*b).toFixed(2)}"/></g>`)}}
 if(v.ang!=null&&SERVO[d.id]){const cx=w-28,cy=h/2,a=v.ang-90;o.push(`<g transform="rotate(${a} ${cx} ${cy})" pointer-events="none"><rect x="${cx-3.5}" y="${cy-h/2-6}" width="7" height="${h/2+6}" rx="3.5" fill="#ffffff" stroke="#f28c28" stroke-width="1.5"/></g>`)}
 if(v.spd!=null&&(d.id=='dcmotor')){o.push(`<g pointer-events="none"><circle cx="${w-4}" cy="${h/2}" r="9" fill="none" stroke="#f28c28" stroke-width="2" stroke-dasharray="6 4">${spin(w-4,h/2,v.spd)}</circle></g>`)}
 if(v.spd!=null&&(d.id=='bldc'||d.id=='stepper'||d.id=='nema17'||d.id=='vibmotor')){const cx=w/2+4,cy=h/2,rr=Math.min(w,h)/2-6;o.push(`<g pointer-events="none"><g>${line(cx-rr*1.3,cy,cx+rr*1.3,cy,'#f28c28',4)}${line(cx,cy-rr*1.3,cx,cy+rr*1.3,'#f28c28',2,'opacity=".5"')}${spin(cx,cy,v.spd)}</g></g>`)}
 if(v.on&&d.id=='laser')o.push(`<g pointer-events="none">${line(w,h/2,w+42,h/2,'#ff2a2a',2.2,'opacity=".85"')}${circ(w+42,h/2,5,'#ff2a2a','none',0,`opacity=".75" filter="url(#${pid}sb)"`)}${circ(w+42,h/2,2.2,'#fff','none',0)}</g>`);
 if(v.on&&d.id=='buzzer'){for(let k=0;k<3;k++)o.push(`<path d="M${w/2+24+k*7} ${6+k*2} q8 16 0 32" fill="none" stroke="#f28c28" stroke-width="2" opacity="0">${`<animate attributeName="opacity" values="0;1;0" dur="0.9s" begin="${k*0.3}s" repeatCount="indefinite"/>`}</path>`)}
 if(v.screen){const t=d.id=='oled'?['24.6°C 45%','CPSAR OK']:d.id=='lcd1602'?['HELLO WORLD','T:25C H:45%']:['12:34'];
  if(d.id=='oled')o.push(rect(6,12,w-12,h-22,2,'#000','none',0),txt(w/2,30,t[0],9,'#7fdcff','Consolas,monospace','text-anchor="middle"'),txt(w/2,44,t[1],9,'#7fdcff','Consolas,monospace','text-anchor="middle"'));
  if(d.id=='lcd1602')o.push(rect(20,12,w-34,h-24,3,'#3aa0ff','none',0),txt(28,33,t[0],12,'#e6f4ff','Consolas,monospace'),txt(28,53,t[1],12,'#e6f4ff','Consolas,monospace'));
  if(d.id=='tm1637')o.push(rect(8,8,w-24,h-16,2,'#111','none',0),txt(8+(w-24)/2,h/2+9,t[0],24,'#ff3d3d','Consolas,monospace','text-anchor="middle" font-weight="700"'))}
 if(v.on&&d.id=='relay')o.push(circ(w-11,8,3.5,'#ff3030'),circ(w-11,8,7,'#ff3030','none',0,`opacity=".4" filter="url(#${pid}sb)"`));
 if(v.on&&d.id=='ws2812'){for(let x=26;x<w-6;x+=34)o.push(circ(x,h/2,9,['#ff5252','#69f0ae','#40c4ff','#ffd740','#e040fb'][(x/34|0)%5],'none',0,`opacity=".85" filter="url(#${pid}sb)"`))}
 if(v.pressed)o.push(circ(w/2,h/2,(w-12)*0.3,'#f28c28','none',0,'opacity=".7"'));
 return o.join('');
}
function wireKeys(w,s){const r=SIM.res;if(!r)return[];const ka=w.a.p+':'+w.a.i,kb=w.b.p+':'+w.b.i;return[r.net.kinds[ka]?ka+'#V':ka,r.net.kinds[kb]?kb+'#V':kb]}
function simWires(s,th,R){const o=[];
 for(const w of s.wires){const pa=s.parts.find(p=>p.uid==w.a.p),pb=s.parts.find(p=>p.uid==w.b.p);if(!pa||!pb)continue;
  const[ka,kb]=wireKeys(w,s),Ia=R.pinOut[ka]||0,Ib=R.pinOut[kb]||0,m=Math.max(Math.abs(Ia),Math.abs(Ib));if(m<2e-4)continue;
  const fwd=(Ia>0)||(Ib<0&&!(Ia<0));const A=pinD(pa,w.a.i),B=pinD(pb,w.b.i),d=wirePath(A,B,ROUTE||th.wire.route,w.pts);
  const dur=Math.min(2.2,Math.max(.25,1.8-Math.log10(m*1000)*0.45)).toFixed(2);
  o.push(`<path d="${d}" fill="none" stroke="${th.dark?'#ffffff':'#ffd54a'}" stroke-opacity=".9" stroke-width="${Math.max(1.6,th.wire.w*0.45)}" stroke-dasharray="3 11" stroke-linecap="round" pointer-events="none">${anim('stroke-dashoffset',0,fwd?-14:14,dur)}</path>`)}
 return o.join('')}
function simBadges(s,th,R,opt){const o=[];const seen=new Set();
 if(SIM.showV)for(const w of s.wires){const pa=s.parts.find(p=>p.uid==w.a.p),pb=s.parts.find(p=>p.uid==w.b.p);if(!pa||!pb)continue;const[ka]=wireKeys(w,s);const n=R.net.nodeOf.get(ka);if(n==null||seen.has(n))continue;seen.add(n);
  const v=R.X[n];if(Math.abs(v)<0.02)continue;const A=pinD(pa,w.a.i),dd=DIR[A.s];const x=A.x+dd[0]*22,y=A.y+dd[1]*22;const t=`${v.toFixed(v>=10?1:2)} V`;const tw=t.length*6.3+10;
  o.push(`<g pointer-events="none">${rect(x-tw/2,y-8,tw,16,8,'#0f172a','#38bdf8',1,'opacity=".92"')}${txt(x,y+4,t,10.5,'#e0f2fe','system-ui,sans-serif','text-anchor="middle" font-weight="700"')}</g>`)}
 const COL={ok:'#22c55e',off:'#94a3b8',warn:'#f59e0b',err:'#ef4444',burnt:'#ef4444'};
 for(const p of s.parts){const r=R.rep[p.uid];if(!r)continue;const b=bbox(p);const c=COL[r.state]||'#94a3b8';
  o.push(`<g pointer-events="none">${circ(b.x+b.w+2,b.y-2,7,c,'#fff',2)}${r.state=='warn'||r.state=='err'||r.state=='burnt'?txt(b.x+b.w+2,b.y+2,'!',10,'#fff','system-ui','text-anchor="middle" font-weight="900"'):''}</g>`);
  if(r.read&&r.read!='no power'&&r.state!='off'||r.state=='burnt'){const t=r.read;const tw=Math.min(260,t.length*6.1+14);const x=b.x+b.w/2,y=b.y-14;
   o.push(`<g pointer-events="none">${rect(x-tw/2,y-9,tw,18,9,r.state=='burnt'?'#7f1d1d':'#111827',c,1.2,'opacity=".93"')}${txt(x,y+4,t,10.5,'#f8fafc','system-ui,sans-serif','text-anchor="middle" font-weight="600"')}</g>`)}}
 return o.join('')}

function photoSheen(d,pid){const w=d.w,h=d.h,sh=d.shape,r=6;
 if(sh=='board'||sh=='module'||sh=='supply'||sh=='hotspot'){let x='';if(sh=='board')x=rect(0,0,w,h,r,`url(#${pid}tr)`,'none',0);return x+rect(0,0,w,h,r,`url(#${pid}gs)`,'#ffffff',.6,'stroke-opacity=".25"')}
 if(sh=='battery'||sh=='panel')return rect(0,0,w-10,h,6,`url(#${pid}gs)`,'none',0);
 if(sh=='motor')return rect(14,4,w-36,h-8,10,`url(#${pid}gy)`,'none',0);
 if(sh=='servo')return rect(16,8,w-22,h-16,3,`url(#${pid}gs)`,'none',0);
 if(sh=='led')return`<path d="M${w/2-11} 31 V18 A11 11 0 0 1 ${w/2+11} 18 V31 Z" fill="url(#${pid}gl)"/>`;
 if(sh=='buzzer'||sh=='bldc'||sh=='ldr')return circ(sh=='bldc'?w/2+4:w/2,sh=='buzzer'?22:sh=='ldr'?18:h/2,sh=='buzzer'?21:sh=='ldr'?16:Math.min(w,h)/2-6,`url(#${pid}gl)`);
 if(sh=='resistor'||sh=='diode')return rect(w*0.24,2,w*0.52,h-4,7,`url(#${pid}gy)`,'none',0);
 if(sh=='cap'||sh=='to92')return rect(3,0,w-6,h*0.55,5,`url(#${pid}gy)`,'none',0,'transform="rotate(90 '+w/2+' '+h*0.27+') translate(0 0)" opacity=".0"')+rect(3,0,w-6,h*0.6,5,`url(#${pid}gs)`,'none',0);
 return''}

/* ================= realistic board details (breadboard / photo styles) ================= */
function dip(x,y,w,h,n,D,label){let o=rect(x,y,w,h,2,D.chip,'none',0)+`<circle cx="${x+5}" cy="${y+h/2}" r="2.4" fill="#555"/>`;const st=(w-8)/(n-1);
 for(let k=0;k<n;k++){o+=rect(x+4+k*st-1.6,y-4,3.2,4,.5,D.metal,'none',0)+rect(x+4+k*st-1.6,y+h,3.2,4,.5,D.metal,'none',0)}
 if(label)o+=txt(x+w/2,y+h/2+2.5,label,Math.min(8,w/12),'#d9d9d9','Consolas,monospace','text-anchor="middle"');return o}
function qfp(x,y,s,D,label){let o=rect(x,y,s,s,1.5,D.chip,'none',0);const n=Math.max(4,Math.round(s/4));for(let k=0;k<n;k++){const t=x+3+k*(s-6)/(n-1);o+=rect(t-.8,y-3,1.6,3,0,D.metal,'none',0)+rect(t-.8,y+s,1.6,3,0,D.metal,'none',0)+rect(x-3,t-.8,3,1.6,0,D.metal,'none',0)+rect(x+s,t-.8,3,1.6,0,D.metal,'none',0)}
 o+=`<circle cx="${x+4}" cy="${y+4}" r="1.4" fill="#666"/>`;if(label)o+=txt(x+s/2,y+s/2+2,label,Math.max(4,s/7),'#cfcfcf','Consolas,monospace','text-anchor="middle"');return o}
function smd(x,y,w,h,c){return rect(x,y,w,h,.6,c,'none',0)+rect(x,y,1.4,h,0,'#d8d8d8','none',0)+rect(x+w-1.4,y,1.4,h,0,'#d8d8d8','none',0)}
function ledDot(x,y,c,lab){return rect(x,y,5,3,.6,c,'none',0)+(lab?txt(x+8,y+3,lab,5,'#fff','system-ui'):'')}
function btn(x,y,s,D){return rect(x,y,s,s,1.5,D.metal,'none',0)+circ(x+s/2,y+s/2,s*.3,'#222')}
const DETAIL={
 uno(d,th,D){const o=[];
  o.push(rect(-9,30,46,44,2,D.metal,'#8a9099',.8),rect(-4,36,30,32,1,'#c9ced5','none',0),rect(2,42,20,20,1,'#2b2b2b','none',0));
  o.push(rect(-6,150,42,36,3,'#141414','none',0),circ(8,168,7,'#2a2a2a','#000',1));
  o.push(btn(44,8,16,D),rect(92,92,24,10,5,D.metal,'#8a9099',.6),txt(104,99,'16.000',4.5,'#444','system-ui','text-anchor="middle"'));
  o.push(dip(140,128,122,28,14,D,'ATMEGA328P-PU'));
  o.push(qfp(58,86,18,D,''),smd(86,120,8,4,'#2a2a2a'),smd(86,128,8,4,'#7b5a36'),smd(98,120,8,4,'#2a2a2a'),rect(52,120,20,24,2,'#1a1a1a','none',0));
  o.push(ledDot(132,62,'#ffcf3a','L'),ledDot(132,72,'#ffa53a','TX'),ledDot(132,80,'#ffa53a','RX'),ledDot(250,100,'#4ade80','ON'));
  o.push(txt(150,36,'DIGITAL (PWM~)',7.5,'#fff','system-ui','font-weight="700"'),txt(96,186,'POWER',7.5,'#fff','system-ui','font-weight="700"'),txt(195,186,'ANALOG IN',7.5,'#fff','system-ui','font-weight="700"'));
  o.push(txt(160,108,d.id=='mega'?'MEGA 2560':'UNO',d.id=='mega'?20:28,'#fff','Arial Black,Arial,sans-serif','font-style="italic" font-weight="900" opacity=".95"'),txt(162,72,'ARDUINO',9,'#fff','Arial,sans-serif','font-weight="700" letter-spacing="1.5"'));
  return o.join('')},
 nano(d,th,D){const o=[];o.push(rect(-8,26,28,24,2,D.metal,'#8a9099',.8),rect(-4,31,14,14,1,'#2b2b2b','none',0));
  o.push(qfp(84,24,26,D,'328P'),btn(130,30,14,D),smd(60,30,7,4,'#2a2a2a'),smd(60,40,7,4,'#2a2a2a'),rect(150,28,22,20,2,'#1a1a1a','none',0));
  o.push(ledDot(40,24,'#4ade80','ON'),ledDot(40,48,'#ffcf3a','L'),txt(120,62,'NANO',8,'#fff','Arial,sans-serif','font-weight="800"'));return o.join('')},
 nanoesp32(d,th,D){const o=[];o.push(rect(-8,27,24,22,5,D.metal,'#8a9099',.8),rect(-4,33,14,10,3,'#222','none',0));o.push(rect(44,21,58,34,2,D.metal,'#8a9099',.6),txt(73,41,'ESP32-S3',6.5,'#555','Consolas,monospace','text-anchor="middle"'));
  o.push(btn(112,30,14,D),rect(138,26,22,24,2,'#1a1a1a','none',0),ledDot(166,28,'#4ade80',''),ledDot(166,44,'#ff5a5a',''),txt(150,62,'NANO ESP32',6.5,'#fff','Arial,sans-serif','font-weight="800" text-anchor="middle"'));return o.join('')},
 esp32(d,th,D){const o=[];const w=d.w,h=d.h;
  o.push(rect(14,20,82,50,2,D.metal,'#8a9099',.6));let zz='M18 26';for(let i=0;i<5;i++)zz+=' h5 v12 h5 v-12';o.push(`<path d="${zz}" fill="none" stroke="${D.pin}" stroke-width="1.6"/>`,rect(22,44,66,22,1,'#c9ced5','none',0),txt(55,58,d.id=='esp8266'?'ESP-12E':'ESP-WROOM-32',6,'#444','Consolas,monospace','text-anchor="middle"'));
  o.push(rect(w-22,33,28,24,2,D.metal,'#8a9099',.8),rect(w-17,39,12,12,1,'#2b2b2b','none',0));
  o.push(btn(w-58,22,13,D),btn(w-58,56,13,D),txt(w-51,19,'EN',5,'#fff','system-ui','text-anchor="middle"'),txt(w-51,76,'BOOT',5,'#fff','system-ui','text-anchor="middle"'));
  o.push(qfp(118,36,18,D,''),rect(146,24,16,10,1,'#1a1a1a','none',0),rect(146,54,18,14,1,'#1a1a1a','none',0),ledDot(176,40,'#ff5a5a',''),smd(176,50,6,3,'#7b5a36'));
  o.push(txt(140,15,d.id=='esp8266'?'NodeMCU':'ESP32 DEVKIT V1',6.5,'#fff','Arial,sans-serif','font-weight="800" text-anchor="middle"'));return o.join('')},
 rpi5(d,th,D){const o=[];
  o.push(rect(272,40,74,46,2,D.metal,'#8a9099',.8),rect(276,46,64,12,1,'#1d3fae','none',0),rect(276,66,64,12,1,'#1d3fae','none',0));
  o.push(rect(272,90,74,32,2,D.metal,'#8a9099',.8),rect(276,96,64,10,1,'#222','none',0),rect(276,108,64,10,1,'#222','none',0));
  o.push(rect(270,146,78,52,2,D.metal,'#8a9099',.8),rect(282,158,52,30,2,'#111','none',0));
  o.push(rect(-6,160,22,32,4,D.metal,'#8a9099',.8),rect(40,218,22,14,2,D.metal,'none',0),rect(72,218,22,14,2,D.metal,'none',0));
  o.push(rect(104,86,62,62,3,D.metal,'#8a9099',.8),txt(135,114,'BCM2712',7,'#444','Consolas,monospace','text-anchor="middle"'),txt(135,124,'©2023',5,'#666','Consolas,monospace','text-anchor="middle"'));
  o.push(rect(180,92,44,50,2,D.chip,'none',0),txt(202,120,'LPDDR4X',5,'#ccc','Consolas,monospace','text-anchor="middle"'),qfp(232,150,24,D,'RP1'));
  o.push(rect(140,214,36,12,2,'#f1f1f1','#bbb',.6),rect(182,214,36,12,2,'#f1f1f1','#bbb',.6),rect(20,40,18,40,2,'#f1f1f1','#bbb',.6),ledDot(20,96,'#ff4d4d',''),ledDot(20,104,'#4ade80',''));
  o.push(txt(118,190,'Raspberry Pi 5',13,'#fff','Arial,sans-serif','font-weight="700" opacity=".95"'));return o.join('')}};
DETAIL.mega=DETAIL.uno;DETAIL.esp8266=DETAIL.esp32;

function detailOn(d,th){return(['real','desert','kids'].includes(th.fill)||th.photo)&&!!DETAIL[d.id]}

function sprite3d(p,d,sp){const r=(((p.rot||0)%360)+360)%360,rr=[0,90,180,270].includes(r)?r:0,b=sp.r[rr];
 return`<rect x="0" y="0" width="${d.w}" height="${d.h}" fill="transparent"/><g transform="rotate(${-(p.rot||0)} ${d.w/2} ${d.h/2}) translate(${d.w/2} ${d.h/2}) scale(1 ${(1/D3.c).toFixed(5)})" pointer-events="none"><image href="${(window.SPRITE_DATA&&SPRITE_DATA[d.id+'_'+rr])||`p3d/${d.id}_${rr}.webp`}" x="${b[0]}" y="${b[1]}" width="${b[2]}" height="${b[3]}" preserveAspectRatio="none"/></g>`}
