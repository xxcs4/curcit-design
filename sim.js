"use strict";
/* =====================================================================
   CircuitCraft simulator — DC nodal analysis with real part ratings.
   Every wire joins pins into nets (nodes). Each part adds resistors,
   voltage sources (with internal resistance), current sources and
   diodes between its pins. The circuit is solved with modified nodal
   analysis, repeated until diodes, regulators and boards settle.
   Ratings (min/max/absolute-max volts, currents) come from datasheets.
   ===================================================================== */
const ENV0={temp:25,hum:45,dist:60,light:60,motion:false,gas:10,soil:40,rain:false,sun:80,batt:90,sound:20,flame:false,water:30};
const SIM={on:false,env:{...ENV0},ctl:{},dmg:{},res:null,showV:true};

const tok=n=>String(n).split(' · ').pop().split(' ')[0];
function pinIdxs(d,name){let r=[];d.pins.forEach((p,i)=>{if(p.n===name)r.push(i)});if(r.length)return r;
 d.pins.forEach((p,i)=>{if(tok(p.n)===name)r.push(i)});if(r.length)return r;
 d.pins.forEach((p,i)=>{if(p.n.startsWith(name))r.push(i)});return r}

/* ---------- boards ---------- */
const BOARDS={
 rpi5:{inputs:[{p:'5V',min:4.75,max:5.45,abs:6}],ties:[['USB-C VBUS','5V'],['USB-C GND','GND']],rails:[{p:'3V3',v:3.3,imax:.5}],usbHost:['USB-A 1','USB-A 2'],csiHost:['CSI/DSI CAM0','CSI/DSI CAM1'],gpio:/^GPIO/,logic:3.3,abs:3.6,imax:.016,imp:50,draw:.8},
 rpizero2w:{inputs:[{p:'5V',min:4.75,max:5.45,abs:6}],usbDev:[['USB PWR','5V'],['USB OTG','5V']],rails:[{p:'3V3',v:3.3,imax:.3}],csiHost:['CSI camera'],gpio:/^GPIO/,logic:3.3,abs:3.6,imax:.016,imp:50,draw:.35},
 pico:{inputs:[{p:'VBUS',min:4.4,max:5.5,abs:6},{p:'VSYS',min:1.8,max:5.5,abs:6}],usbDev:[['micro-USB','VBUS']],ties:[['VBUS','VSYS']],rails:[{p:'3V3(OUT)',v:3.3,imax:.3}],gpio:/^GP\d/,logic:3.3,abs:3.6,imax:.012,imp:50,draw:.03},
 uno:{inputs:[{p:'VIN',min:6.5,max:12.5,abs:20},{p:'5V',min:4.6,max:5.5,abs:6}],usbDev:[['USB-B','5V']],barrel:[['DC jack 7-12V','VIN']],ties:[['SDA','A4 SDA'],['SCL','A5 SCL']],rails:[{p:'5V',v:5,imax:.8},{p:'3V3',v:3.3,imax:.05}],gpio:/^(D\d|A\d)/,logic:5,abs:5.5,imax:.04,imp:25,draw:.05},
 nano:{inputs:[{p:'VIN',min:6.5,max:12.5,abs:20},{p:'5V',min:4.6,max:5.5,abs:6}],usbDev:[['mini-USB','5V']],rails:[{p:'5V',v:5,imax:.5},{p:'3V3',v:3.3,imax:.05}],gpio:/^(D\d|A\d)/,logic:5,abs:5.5,imax:.04,imp:25,draw:.04},
 nanoesp32:{inputs:[{p:'VBUS',min:4.5,max:5.5,abs:6},{p:'VIN',min:5,max:18,abs:21}],usbDev:[['USB-C','VBUS']],rails:[{p:'3V3',v:3.3,imax:.5}],gpio:/^(D\d|A\d)/,logic:3.3,abs:3.6,imax:.04,imp:40,draw:.1},
 mega:{inputs:[{p:'VIN',min:6.5,max:12.5,abs:20},{p:'5V',min:4.6,max:5.5,abs:6}],usbDev:[['USB-B','5V']],barrel:[['DC jack','VIN']],ties:[['SDA','D20 SDA'],['SCL','D21 SCL']],rails:[{p:'5V',v:5,imax:.8},{p:'3V3',v:3.3,imax:.05}],gpio:/^(D\d|A\d)/,logic:5,abs:5.5,imax:.04,imp:25,draw:.08},
 esp32:{inputs:[{p:'VIN',min:4.5,max:12,abs:15},{p:'3V3',min:3.0,max:3.6,abs:3.9}],usbDev:[['micro-USB','VIN']],rails:[{p:'3V3',v:3.3,imax:.5}],gpio:/^(D\d|TX|RX|VP|VN)/,logic:3.3,abs:3.6,imax:.04,imp:40,draw:.12},
 esp8266:{inputs:[{p:'VIN',min:4.5,max:10,abs:12},{p:'3V3',min:3.0,max:3.6,abs:3.9}],usbDev:[['micro-USB','VIN']],rails:[{p:'3V3',v:3.3,imax:.5}],gpio:/^(D\d|A0|RX|TX)/,logic:3.3,abs:3.6,imax:.012,imp:50,draw:.08},
 esp32cam:{inputs:[{p:'5V',min:4.7,max:5.5,abs:6},{p:'3V3',min:3.1,max:3.6,abs:3.9}],ties:[['VCC','3V3']],rails:[{p:'3V3',v:3.3,imax:.5}],gpio:/^(IO|U0)/,logic:3.3,abs:3.6,imax:.04,imp:40,draw:.25},
 bluepill:{inputs:[{p:'5V',min:4.5,max:5.5,abs:6},{p:'3V3',min:2.0,max:3.6,abs:4}],usbDev:[['micro-USB','5V']],rails:[{p:'3V3',v:3.3,imax:.3}],gpio:/^[ABC]\d/,logic:3.3,abs:3.6,imax:.025,imp:40,draw:.03},
 picow:{inputs:[{p:'VBUS',min:4.4,max:5.5,abs:6},{p:'VSYS',min:1.8,max:5.5,abs:6}],usbDev:[['micro-USB','VBUS']],ties:[['VBUS','VSYS']],rails:[{p:'3V3(OUT)',v:3.3,imax:.3}],gpio:/^GP\d/,logic:3.3,abs:3.6,imax:.012,imp:50,draw:.06},
 d1mini:{inputs:[{p:'5V',min:4.5,max:5.5,abs:6},{p:'3V3',min:3.0,max:3.6,abs:3.9}],usbDev:[['micro-USB','5V']],rails:[{p:'3V3',v:3.3,imax:.5}],gpio:/^(D\d|A0|RX|TX)/,logic:3.3,abs:3.6,imax:.012,imp:50,draw:.08},
 esp32c3:{inputs:[{p:'5V',min:4.5,max:5.5,abs:6},{p:'3V3',min:3.0,max:3.6,abs:3.9}],usbDev:[['USB-C','5V']],rails:[{p:'3V3',v:3.3,imax:.5}],gpio:/^GPIO\d/,logic:3.3,abs:3.6,imax:.04,imp:40,draw:.07}
};
/* ---------- simple powered modules ---------- */
const M=(vcc,gnd,min,max,abs,I,o)=>Object.assign({vcc,gnd,min,max,abs,I},o||{});
const I2C=['SDA','SCL'];
const MODS={
 sht3x:M('VIN','GND',2.4,5.5,6,.0015,{i2c:I2C,read:e=>`${e.temp.toFixed(1)} °C · ${Math.round(e.hum)} %RH`}),
 vl53l0x:M('VIN','GND',2.6,5.5,6,.019,{i2c:I2C,ins:['XSHUT','GPIO1'],read:e=>`${Math.min(2000,Math.round(e.dist*10))} mm`}),
 dht11:M('VCC','GND',3,5.5,6,.002,{pull:['DATA'],read:e=>`${Math.round(e.temp)} °C · ${Math.round(e.hum)} %`}),
 dht22:M('VCC','GND',3.3,6,6.5,.002,{pull:['DATA'],read:e=>`${e.temp.toFixed(1)} °C · ${e.hum.toFixed(1)} %`}),
 hcsr04:M('VCC','GND',4.5,5.5,6,.015,{ins:['TRIG'],outs:[['ECHO',(c,v)=>c.driven('TRIG')?v:0,100]],read:e=>`${Math.max(2,Math.min(400,e.dist)).toFixed(0)} cm`,note:'ECHO is shown at its HIGH pulse level'}),
 mpu6050:M('VCC','GND',3,5.5,6,.004,{i2c:I2C,read:()=>'tilt 0° · 1.00 g'}),
 bmp280:M('VCC','GND',1.7,3.6,4.25,.001,{i2c:I2C,read:()=>'1013 hPa · 0 m'}),
 bme280:M('VIN','GND',3,5.5,6,.001,{i2c:I2C,read:e=>`${e.temp.toFixed(1)} °C · ${Math.round(e.hum)} % · 1013 hPa`}),
 pir:M('VCC','GND',4.5,20,24,.0003,{outs:[['OUT',(c,v,e)=>e.motion?3.3:0,100]],read:e=>e.motion?'MOTION':'no motion'}),
 soil:M('VCC','GND',3.3,5.5,6,.005,{outs:[['AO',(c,v,e)=>v*(1-e.soil/100*0.8),1000],['DO',(c,v,e)=>e.soil<30?v:0,100]],read:e=>`moisture ${e.soil} %`}),
 mq2:M('VCC','GND',4.5,5.5,6,.15,{outs:[['AO',(c,v,e)=>v*(0.08+e.gas/100*0.85),1000],['DO',(c,v,e)=>e.gas>40?0:v,100]],read:e=>`gas ${e.gas} %`}),
 mq135:M('VCC','GND',4.5,5.5,6,.15,{outs:[['AO',(c,v,e)=>v*(0.08+e.gas/100*0.85),1000],['DO',(c,v,e)=>e.gas>40?0:v,100]],read:e=>`air ${e.gas} %`}),
 irobs:M('VCC','GND',3,5.5,6,.02,{outs:[['OUT',(c,v,e)=>e.dist<20?0:v,100]],read:e=>e.dist<20?'OBSTACLE':'clear'}),
 ds18b20:M('VDD','GND',3,5.5,6,.001,{read:e=>`${e.temp.toFixed(2)} °C`}),
 hx711:M('VCC','GND',2.6,5.5,6,.0015,{read:()=>'0.0 g'}),
 rain:M('VCC','GND',3.3,5.5,6,.005,{outs:[['AO',(c,v,e)=>e.rain?v*.25:v*.95,1000],['DO',(c,v,e)=>e.rain?0:v,100]],read:e=>e.rain?'RAIN':'dry'}),
 gps:M('VCC','GND',3,5.5,6,.045,{outs:[['TX',()=>3.3,200]],ins:['RX'],read:()=>'3D fix · 9 satellites'}),
 bno055:M('VIN','GND',3,5.5,6,.012,{i2c:I2C,read:()=>'heading 0° · level'}),
 sdcard:M('VCC','GND',4.5,5.5,6,.03,{read:()=>'card ready'}),
 ds3231:M('VCC','GND',2.3,5.5,6,.0002,{i2c:I2C,read:()=>'12:00:00'}),
 oled:M('VCC','GND',3,5.5,6,.02,{i2c:I2C,screen:1}),
 lcd1602:M('VCC','GND',4.5,5.5,6,.03,{i2c:I2C,screen:1}),
 tm1637:M('VCC','GND',3,5.5,6,.03,{screen:1}),
 nrf24:M('VCC 3.3V','GND',1.9,3.6,3.9,.012),
 lora:M('3V3','GND',1.8,3.7,3.9,.012),
 hc05:M('VCC','GND',3.6,6,7,.03),
 rc522:M('3.3V','GND',2.5,3.6,4,.013),
 sim800l:M('VCC','GND',3.4,4.4,5,.35,{note:'Needs 2 A peaks during transmit'}),
 hotspot:M('micro-USB 5V#V','micro-USB 5V#G',4.5,5.5,6,.6,{usbDev:['micro-USB 5V'],read:()=>'4G online · Wi-Fi on'}),
 imx219:M('CSI ribbon#V','CSI ribbon#G',3,3.6,4,.25,{csiDev:['CSI ribbon'],read:()=>'streaming video'}),
 ky038:M('VCC','GND',3.3,5.5,6,.005,{outs:[['AO',(c,v,e)=>v*(.3+e.sound/100*.6),1000],['DO',(c,v,e)=>e.sound>50?v:0,100]],read:e=>`sound ${e.sound} %`}),
 vs1838b:M('VCC','GND',2.7,5.5,6,.0015,{outs:[['OUT',(c,v)=>v,10000]],read:()=>'waiting for a remote'}),
 flame:M('VCC','GND',3.3,5.5,6,.005,{outs:[['DO',(c,v,e)=>e.flame?0:v,100],['AO',(c,v,e)=>e.flame?v*.15:v*.95,1000]],read:e=>e.flame?'FLAME':'no flame'}),
 waterlvl:M('+','−',3,5.5,6,.02,{outs:[['S',(c,v,e)=>v*e.water/100*.9,2000]],read:e=>`water ${e.water} %`}),
 ttp223:M('VCC','GND',2,5.5,6,.002,{outs:[['I/O',(c,v)=>c.prop.pressed?v:0,100]],read:()=>''}),
 joystick:M('+5V','GND',3,5.5,6,.001,{outs:[['VRx',(c,v)=>v*(c.prop.x??50)/100,5000],['VRy',(c,v)=>v*(c.prop.y??50)/100,5000]],ins:['SW'],read:()=>''}),
 max7219:M('VCC','GND',4,5.5,6,.15,{ins:['DIN','CS','CLK'],screen:1,read:()=>'showing a pattern'}),
 bh1750:M('VCC','GND',2.4,5.5,6,.0002,{i2c:I2C,read:e=>`${Math.round(Math.pow(10,e.light/25))} lux`}),
 max30102:M('VIN','GND',3,5.5,6,.02,{i2c:I2C,ins:['INT'],read:()=>'72 bpm · 98 % SpO2'}),
 ina219:M('VCC','GND',3,5.5,6,.001,{i2c:I2C,read:()=>''}),
 adxl345:M('VCC','GND',3,5.5,6,.0005,{i2c:I2C,read:()=>'X 0.00 g · Y 0.00 g · Z 1.00 g'}),
 hmc5883l:M('VCC','GND',3,5.5,6,.0002,{i2c:I2C,read:()=>'heading 0° N'}),
 pca9685:M('VCC','GND',2.3,5.5,6,.01,{i2c:I2C,ins:['OE'],read:()=>'16-ch PWM ready'}),
 a4988:M('VDD','GND',3,5.5,6,.008,{ins:['STEP','DIR','EN'],read:()=>'stepper driver ready'}),
 tb6612fng:M('VCC','GND',2.7,5.5,6,.002,{ins:['PWMA','AIN1','AIN2','STBY','BIN1','BIN2','PWMB'],read:()=>'dual H-bridge ready'}),
 ky040:M('+','GND',3,5.5,6,.002,{pull:['CLK','DT','SW'],read:()=>''}),
 hall:M('VCC','GND',3,5.5,6,.005,{outs:[['S',(c,v)=>c.prop.pressed?0:v,1000]],read:()=>''}),
 laser:M('VCC','GND',3.3,5.5,6,.03,{ins:['S'],read:()=>''}),
 hc12:M('VCC','GND',3.2,5.5,6,.016,{ins:['RXD','SET'],outs:[['TXD',()=>3.3,200]],read:()=>'433 MHz UART ready'}),
 esp01:M('VCC 3.3V','GND',3,3.6,3.8,.08,{ins:['RX','CH_PD','RST'],outs:[['TX',()=>3.3,200]],read:()=>'Wi-Fi ready',note:'Needs a dedicated 3.3 V supply (300 mA peaks)'})
};
const SERVO={sg90:{min:4,max:6,abs:7,ih:.15},mg996r:{min:4.8,max:7.2,abs:8.4,ih:.5},mg90s:{min:4.8,max:6,abs:7,ih:.2}};
const BATT={lipo:{vmin:6.6,vmax:8.4,r:.02,short:40},b18650:{vmin:3.0,vmax:4.2,r:.06,short:15},b9v:{vmin:7,vmax:9.4,r:1.7,short:2.5}};
const SINKS=/^(Anode|R$|G$|B$|1$|2$|\+$|PWM|SIG|IN$|IN\d|ENA|ENB|DIN|B$|Wiper)/;

/* ---------- connector kinds (two conductors in one pin: power + ground) ---------- */
function conn(type){const b=BOARDS[type]||{},m=MODS[type]||{},o={};
 (b.usbHost||[]).forEach(n=>o[n]='usb');(b.usbDev||[]).forEach(x=>o[x[0]]='usb');(b.barrel||[]).forEach(x=>o[x[0]]='usb');
 (b.csiHost||[]).forEach(n=>o[n]='csi');(m.usbDev||[]).forEach(n=>o[n]='usb');(m.csiDev||[]).forEach(n=>o[n]='csi');
 if(type=='usb5v')o['USB plug']='usb';return o}

/* =================== netlist =================== */
function netlist(st){
 const idx=new Map(),par=[];
 const K=k=>{if(!idx.has(k)){idx.set(k,par.length);par.push(par.length)}return idx.get(k)};
 const find=x=>{while(par[x]!==x){par[x]=par[par[x]];x=par[x]}return x};
 const uni=(a,b)=>{a=find(a);b=find(b);if(a!==b)par[a]=b};
 const notes=[];const kinds={};
 for(const p of st.parts){const d=PD[p.type];if(!d)continue;const ck=conn(p.type);
  d.pins.forEach((pin,i)=>{const k=p.uid+':'+i;if(ck[pin.n]){kinds[k]=ck[pin.n];K(k+'#V');K(k+'#G')}else K(k)})}
 const wired=new Set();
 for(const w of st.wires){const a=w.a.p+':'+w.a.i,b=w.b.p+':'+w.b.i;wired.add(a);wired.add(b);
  if(!idx.has(kinds[a]?a+'#V':a)||!idx.has(kinds[b]?b+'#V':b))continue;
  if(kinds[a]&&kinds[b]){uni(K(a+'#V'),K(b+'#V'));uni(K(a+'#G'),K(b+'#G'));if(kinds[a]!=kinds[b])notes.push({lvl:'warn',txt:'A USB plug is wired to a camera ribbon connector — they are not compatible.'})}
  else if(kinds[a]||kinds[b]){const u=kinds[a]?a:b,o=kinds[a]?b:a;uni(K(u+'#V'),K(o));notes.push({lvl:'warn',uid:+u.split(':')[0],txt:'A single wire on a USB/ribbon connector only carries power. Wire it to another USB port (or use the USB 5V supply) so GND is connected too.'})}
  else uni(K(a),K(b))}
 // internal ties
 const pk=(p,name)=>{const suf=name.endsWith('#V')?'#V':name.endsWith('#G')?'#G':'',base=suf?name.slice(0,-2):name;return pinIdxs(PD[p.type],base).map(i=>p.uid+':'+i+suf).filter(k=>idx.has(k))};
 const tie=(p,a,b)=>{const A=pk(p,a),B=pk(p,b);const all=[...A,...B];for(let i=1;i<all.length;i++)uni(idx.get(all[0]),idx.get(all[i]))};
 for(const p of st.parts){const d=PD[p.type];if(!d)continue;const B=BOARDS[p.type];const ck=conn(p.type);
  if(B){tie(p,'GND','GND');['5V','3V3','VIN','VBUS'].forEach(t=>tie(p,t,t));(B.ties||[]).forEach(([a,b])=>tie(p,a,b));
   (B.usbDev||[]).concat(B.barrel||[]).forEach(([n,tg])=>{tie(p,n+'#V',tg);tie(p,n+'#G','GND')});
   (B.usbHost||[]).forEach(n=>{tie(p,n+'#V','5V');tie(p,n+'#G','GND')});(B.csiHost||[]).forEach(n=>{tie(p,n+'#V','3V3');tie(p,n+'#G','GND')})}
  const T=TIES[p.type];if(T)T.forEach(([a,b])=>tie(p,a,b));
  if(p.type=='usb5v'){tie(p,'USB plug#V','+5V');tie(p,'USB plug#G','GND')}
  if(d.shape=='breadboard'){for(const g of (d._grp||(d._grp=BB_GROUPS(d))))for(let i=1;i<g.length;i++)uni(idx.get(p.uid+':'+g[0]),idx.get(p.uid+':'+g[i]))}}
 // parts plugged into breadboard holes connect automatically
 const plugged=plugMap(st);for(const[k,h]of plugged){const kk=kinds[k]?k+'#V':k;if(idx.has(kk)&&idx.has(h)){uni(idx.get(kk),idx.get(h));wired.add(k);wired.add(h)}}
 const roots=new Map();let n=0;const nodeOf=new Map();
 for(const[k,i]of idx){const r=find(i);if(!roots.has(r))roots.set(r,n++);nodeOf.set(k,roots.get(r))}
 const members=Array.from({length:n},()=>[]);for(const[k,v]of nodeOf)members[v].push(k);
 return{n,nodeOf,members,kinds,wired,notes,plugged};
}
const TIES={irf520:[['VIN','V+']],esc45:[['BAT −','GND (black)']],bldcesc:[['BAT −','GND']],ubec:[['OUT −','IN −']],lm2596:[['OUT −','IN −']],tp4056:[['OUT +','B +'],['OUT −','B −'],['IN −','B −']]};

/* =================== solver =================== */
function solve(n,E){
 const G=new Float64Array(n*n),R=new Float64Array(n);
 const add=(a,b,g)=>{if(a>=0)G[a*n+a]+=g;if(b>=0)G[b*n+b]+=g;if(a>=0&&b>=0){G[a*n+b]-=g;G[b*n+a]-=g}};
 const inj=(a,i)=>{if(a>=0)R[a]+=i};
 for(const e of E){
  if(e.t=='R')add(e.a,e.b,1/e.r);
  else if(e.t=='V'||(e.t=='D'&&e.on)){const g=1/e.r,v=e.t=='V'?e.v:e.vf;add(e.a,e.b,g);inj(e.a,v*g);inj(e.b,-v*g)}
  else if(e.t=='D')add(e.a,e.b,1e-9);
  else if(e.t=='I'){inj(e.a,-e.i);inj(e.b,e.i)}}
 for(let i=0;i<n;i++)G[i*n+i]+=1e-11;
 // gaussian elimination with partial pivoting
 for(let c=0;c<n;c++){let piv=c,mx=Math.abs(G[c*n+c]);for(let r=c+1;r<n;r++){const v=Math.abs(G[r*n+c]);if(v>mx){mx=v;piv=r}}
  if(mx<1e-300)continue;
  if(piv!=c){for(let k=0;k<n;k++){const t=G[c*n+k];G[c*n+k]=G[piv*n+k];G[piv*n+k]=t}const t=R[c];R[c]=R[piv];R[piv]=t}
  const d=G[c*n+c];for(let r=c+1;r<n;r++){const f=G[r*n+c]/d;if(f===0)continue;for(let k=c;k<n;k++)G[r*n+k]-=f*G[c*n+k];R[r]-=f*R[c]}}
 const X=new Float64Array(n);
 for(let r=n-1;r>=0;r--){let s=R[r];for(let k=r+1;k<n;k++)s-=G[r*n+k]*X[k];const d=G[r*n+r];X[r]=Math.abs(d)<1e-300?0:s/d}
 return X;
}
const eCur=(e,X)=>{const va=e.a>=0?X[e.a]:0,vb=e.b>=0?X[e.b]:0;
 if(e.t=='R')return(va-vb)/e.r;if(e.t=='V')return(va-vb-e.v)/e.r;if(e.t=='D')return e.on?(va-vb-e.vf)/e.r:(va-vb)*1e-9;if(e.t=='I')return e.i;return 0};

/* =================== part models =================== */
function mkCtx(p,net,E,X,S,run){
 const d=PD[p.type];
 const node=name=>{const suf=name.endsWith('#V')?'#V':name.endsWith('#G')?'#G':'',base=suf?name.slice(0,-2):name;const ix=pinIdxs(d,base);for(const i of ix){const k=p.uid+':'+i+suf;if(net.nodeOf.has(k))return net.nodeOf.get(k)}return -1};
 const key=name=>{const suf=name.endsWith('#V')?'#V':name.endsWith('#G')?'#G':'',base=suf?name.slice(0,-2):name;const ix=pinIdxs(d,base);return ix.length?p.uid+':'+ix[0]+suf:null};
 const V=name=>{const i=node(name);return i>=0&&X?X[i]:0};
 const el=(o,tag,pa,pb)=>{o.uid=p.uid;o.tag=tag;o.pa=pa?key(pa):null;o.pb=pb?key(pb):null;E.push(o);return o};
 const c={p,d,st:S[p.uid]||(S[p.uid]={}),env:SIM.env,prop:p.props||{},run,
  node,V,vd:(a,b)=>V(a)-V(b),
  R:(a,b,r,tag)=>{const A=node(a),B=node(b);if(A<0||B<0||A===B)return;el({t:'R',a:A,b:B,r:Math.max(r,1e-3)},tag||'r'+a+b,a,b)},
  Vs:(a,b,v,r,tag)=>{const A=node(a),B=node(b);if(A<0||B<0||A===B)return;el({t:'V',a:A,b:B,v,r:Math.max(r,1e-3)},tag,a,b)},
  Is:(a,b,i,tag)=>{const A=node(a),B=node(b);if(A<0||B<0||A===B||!isFinite(i))return;el({t:'I',a:A,b:B,i},tag,a,b)},
  D:(a,b,vf,r,tag)=>{const A=node(a),B=node(b);if(A<0||B<0||A===B)return;const on=(c.st.don||(c.st.don={}))[tag];el({t:'D',a:A,b:B,vf,r,on:!!on},tag,a,b)},
  I:tag=>{const e=E.find(x=>x.uid===p.uid&&x.tag===tag);return e&&X?eCur(e,X):0},
  shorted:(a,b)=>{const A=node(a),B=node(b);return A>=0&&A===B&&c.wired(a)},
  wired:name=>{const ix=pinIdxs(d,name);return ix.some(i=>net.wired.has(p.uid+':'+i))},
  // the GPIO (if any) that drives the net of this pin
  drive:name=>{const i=node(name);return i>=0?(run.drivers[i]||null):null},
  driven:name=>{const dr=c.drive(name);return!!(dr&&dr.on&&(dr.mode=='high'||dr.mode=='pwm'||(dr.mode=='pulse'&&dr.phase)))},
  boardOn:name=>{const i=node(name);return i>=0&&!!run.boardNodes[i]}};
 return c;
}

/* each model: build(c) adds elements; upd(c) -> true if its state changed; rep(c) -> report */
const MODELS={};
function boardModel(type){const B=BOARDS[type];return{
 build(c){if(SIM.dmg[c.p.uid])return;const st=c.st;
  if(st.act){const inp=B.inputs[st.act-1];c.R(inp.p,'GND',Math.max(st.vin||5,1)/B.draw,'draw');
   let k=0;for(const r of B.rails){k++;if(c.node(r.p)===c.node(inp.p))continue;c.Vs(r.p,'GND',r.v,.05,'rail'+k)}
   if(st.conv>0)c.Is(inp.p,'GND',st.conv,'conv');}
  c.d.pins.forEach((pin,i)=>{if(!B.gpio.test(tok(pin.n)))return;const k=c.p.uid+':'+i;if(!c.run.net.wired.has(k))return;
   const ctl=SIM.ctl[k]||{mode:'in'};const nm=pin.n;
   if(st.act&&ctl.mode!='in'){const v=ctl.mode=='high'?B.logic:ctl.mode=='low'?0:ctl.mode=='pulse'?(ctl.phase?B.logic:0):B.logic*(ctl.duty??.5);c.Vs(nm,'GND',v,B.imp,'g'+i)}
   else c.R(nm,'GND',1e6,'g'+i)})},
 upd(c){const st=c.st;let act=0,vin=0;B.inputs.forEach((inp,i)=>{const v=c.vd(inp.p,'GND');if(!act&&v>=inp.min&&v<=inp.abs){act=i+1;vin=v}});
  let conv=0;if(act){let k=0;for(const r of B.rails){k++;const ir=-c.I('rail'+k);if(ir>0)conv+=ir*r.v/(.85*Math.max(vin,1))}}
  const ch=act!==st.act||Math.abs((st.conv||0)-conv)>Math.max(.002,conv*.02)||Math.abs((st.vin||0)-vin)>.05;
  st.act=act;st.vin=vin;st.conv=conv;return ch},
 rep(c){const st=c.st,o={msgs:[]};let burn=null;
  B.inputs.forEach(inp=>{const v=c.vd(inp.p,'GND');if(v>inp.abs)burn=`${v.toFixed(2)} V on ${inp.p} — maximum is ${inp.abs} V`;else if(v<-0.6)burn=`Reverse polarity on ${inp.p} (${v.toFixed(2)} V)`;
   else if(v>inp.max&&v<=inp.abs)o.msgs.push({lvl:'warn',txt:`${inp.p} is ${v.toFixed(2)} V, above the recommended ${inp.max} V`});
   else if(v>0.5&&v<inp.min&&!st.act)o.msgs.push({lvl:'warn',txt:`${inp.p} is only ${v.toFixed(2)} V — needs ${inp.min}–${inp.max} V (brown-out)`})});
  if(burn)return{burn};
  if(!st.act)return Object.assign(o,{state:'off',read:'no power'});
  const inp=B.inputs[st.act-1];const iin=Math.max(0,c.I('draw'))+(st.conv||0);
  o.vin=st.vin;o.i=iin;o.read=`running · ${(iin*1000).toFixed(0)} mA`;
  c.d.pins.forEach((pin,i)=>{if(!B.gpio.test(tok(pin.n)))return;const k=c.p.uid+':'+i;if(!c.run.net.wired.has(k))return;
   const v=c.vd(pin.n,'GND');if(v>B.abs+0.2)o.msgs.push({lvl:'err',txt:`${v.toFixed(2)} V reaches ${pin.n}, a ${B.logic} V pin (max ${B.abs} V). This can destroy the chip — add a voltage divider or level shifter.`});
   const ctl=SIM.ctl[k];if(ctl&&ctl.mode!='in'){const ig=Math.abs(c.I('g'+i));if(ig>B.imax*1.05)o.msgs.push({lvl:'err',txt:`${pin.n} is asked for ${(ig*1000).toFixed(0)} mA, but a pin gives at most ${(B.imax*1000).toFixed(0)} mA. Drive the load through a transistor or driver.`})}});
  let k=0;for(const r of B.rails){k++;const ir=-c.I('rail'+k);if(ir>r.imax)o.msgs.push({lvl:'warn',txt:`The ${r.p} supply pin gives ${(ir*1000).toFixed(0)} mA, over its ${(r.imax*1000).toFixed(0)} mA limit`})}
  o.state=o.msgs.some(m=>m.lvl=='err')?'err':o.msgs.length?'warn':'ok';o.vis={on:1};return o}}}
for(const t in BOARDS)MODELS[t]=boardModel(t);

function modModel(type){const m=MODS[type];return{
 build(c){if(SIM.dmg[c.p.uid])return;const vn=m.max<4?3.3:Math.min(m.max,Math.max(m.min,5));c.R(m.vcc,m.gnd,vn/m.I,'load');
  (m.i2c||[]).concat(m.pull||[]).forEach(n=>c.R(n,m.vcc,10000,'pu'+n));(m.ins||[]).forEach(n=>c.R(n,m.gnd,1e6,'in'+n));
  if(c.st.on)(m.outs||[]).forEach(([n,f,r])=>{const v=f(c,c.st.v||0,SIM.env);c.Vs(n,m.gnd,v,r,'o'+n)})},
 upd(c){const v=c.vd(m.vcc,m.gnd),on=v>=m.min*0.95&&v<=m.abs,ch=on!==!!c.st.on||(on&&Math.abs(v-(c.st.v||0))>.05);c.st.on=on;c.st.v=v;return ch},
 rep(c){const v=c.vd(m.vcc,m.gnd),o={msgs:[],vin:v,i:Math.max(0,c.I('load'))};
  if(v>m.abs)return{burn:`${v.toFixed(2)} V supply — this part is rated ${m.min}–${m.max} V (absolute max ${m.abs} V)`};
  if(v<-0.6)return{burn:`Reverse polarity (${v.toFixed(2)} V)`};
  if(v>m.max)o.msgs.push({lvl:'warn',txt:`Supply ${v.toFixed(2)} V is above the ${m.max} V rating`});
  if(!c.st.on){if(v>0.3)o.msgs.push({lvl:'warn',txt:`Only ${v.toFixed(2)} V — needs at least ${m.min} V`});return Object.assign(o,{state:o.msgs.length?'warn':'off',read:'no power'})}
  const sig=(m.i2c||[]).concat(m.pull||[],m.ins||[],(m.outs||[]).map(x=>x[0]));const linked=!sig.length||sig.some(n=>c.boardOn(n))||!!m.csiDev||!!m.usbDev;
  if(m.i2c&&!m.i2c.every(n=>c.wired(n)))o.msgs.push({lvl:'warn',txt:'SDA and SCL must both be wired to the board for I2C to work'});
  if(sig.length&&!linked)o.msgs.push({lvl:'info',txt:'Powered, but its data pins are not connected to a powered board'});
  o.read=m.read?m.read(SIM.env):'powered';if(m.note)o.msgs.push({lvl:'info',txt:m.note});
  o.state=o.msgs.some(x=>x.lvl=='warn')?'warn':'ok';o.vis={on:1,linked,screen:m.screen&&linked};return o}}}
for(const t in MODS)if(MODS[t])MODELS[t]=modModel(t);

const ledM=(pins,col)=>({
 build(c){if(SIM.dmg[c.p.uid])return;pins.forEach(([a,k,cl])=>{const C=cl||LEDC[c.prop.color||'red']||LEDC.red;c.D(a,k,C[1],15,'d'+a)})},
 upd(c){let ch=false;const don=c.st.don||(c.st.don={});pins.forEach(([a,k,cl])=>{const C=cl||LEDC[c.prop.color||'red']||LEDC.red,tg='d'+a,v=c.vd(a,k),on=don[tg];
  if(on&&c.I(tg)<0){don[tg]=false;ch=true}else if(!on&&v>C[1]){don[tg]=true;ch=true}});return ch},
 rep(c){let mx=0,o={msgs:[],vis:{b:[]}};for(const[a,k,cl]of pins){const i=c.I('d'+a),v=c.vd(a,k);mx=Math.max(mx,i);
   if(v<-5.5)return{burn:'Reverse voltage over 5 V'};if(i>0.045)return{burn:`${(i*1000).toFixed(0)} mA through the LED (max 20–30 mA). Add a 220 Ω resistor in series.`};
   if(i>0.026)o.msgs.push({lvl:'warn',txt:`${(i*1000).toFixed(0)} mA is above the 20 mA rating — use a bigger resistor`});
   o.vis.b.push({b:Math.min(1,i/0.018),col:(cl||LEDC[c.prop.color||'red']||LEDC.red)[0]})}
  o.i=mx;o.read=mx>0.0005?`${(mx*1000).toFixed(1)} mA`:'off';o.state=o.msgs.length?'warn':mx>0.0005?'ok':'off';return o}});
MODELS.led=ledM([['Anode +','Cathode −']]);
MODELS.rgbled=ledM([['R','GND',['#ff3b3b',2.0]],['G','GND',['#3bff6a',3.0]],['B','GND',['#3b8bff',3.0]]]);

MODELS.resistor={build(c){if(SIM.dmg[c.p.uid])return;c.R('1','2',c.prop.r||220,'r')},upd:()=>false,
 rep(c){const i=Math.abs(c.I('r')),r=c.prop.r||220,P=i*i*r;if(P>0.5)return{burn:`Dissipating ${P.toFixed(2)} W — a ¼ W resistor burns. Use a bigger value or a power resistor.`};
  return{state:P>0.25?'warn':i>1e-5?'ok':'off',i,read:`${fmtR(r)} · ${(i*1000).toFixed(1)} mA`,msgs:P>0.25?[{lvl:'warn',txt:`${P.toFixed(2)} W is over the ¼ W rating — it will get very hot`}]:[]}}};
MODELS.cap={build(c){c.R('+','−',1e8,'leak')},upd:()=>false,rep(c){const v=c.vd('+','−');if(v>25)return{burn:`${v.toFixed(1)} V across a 25 V capacitor`};if(v<-1)return{burn:'Electrolytic capacitor connected backwards'};return{state:v>0.1?'ok':'off',read:`${v.toFixed(2)} V`,msgs:[]}}};
MODELS.button={build(c){c.R('A','B',c.prop.pressed?0.05:1e9,'sw')},upd:()=>false,rep(c){return{state:'ok',read:c.prop.pressed?'PRESSED':'released',msgs:[],vis:{pressed:c.prop.pressed}}}};
MODELS.pot={build(c){const k=(c.prop.knob??50)/100;c.R('1','Wiper',10000*k+1,'a');c.R('Wiper','3',10000*(1-k)+1,'b')},upd:()=>false,rep(c){return{state:'ok',read:`knob ${c.prop.knob??50} % · wiper ${c.vd('Wiper','3').toFixed(2)} V`,msgs:[]}}};
MODELS.diode={build(c){if(SIM.dmg[c.p.uid])return;c.D('Anode','Cathode',.7,.15,'d')},upd(c){const don=c.st.don||(c.st.don={}),on=don.d,v=c.vd('Anode','Cathode');if(on&&c.I('d')<0){don.d=false;return true}if(!on&&v>.7){don.d=true;return true}return false},
 rep(c){const i=c.I('d');if(i>1.2)return{burn:`${i.toFixed(2)} A — rated 1 A`};return{state:i>1e-4?'ok':'off',read:i>1e-4?`conducting ${(i*1000).toFixed(0)} mA`:'blocking',msgs:[]}}};
MODELS.ldr={build(c){c.R('Leg 1','Leg 2',Math.pow(10,6-3*SIM.env.light/100),'r')},upd:()=>false,rep(c){const r=Math.pow(10,6-3*SIM.env.light/100);return{state:'ok',read:`${fmtR(Math.round(r))} at ${SIM.env.light} % light`,msgs:[]}}};
MODELS.buzzer={build(c){if(SIM.dmg[c.p.uid])return;c.D('+','−',1.5,140,'d')},upd(c){const don=c.st.don||(c.st.don={}),on=don.d,v=c.vd('+','−');if(on&&c.I('d')<0){don.d=false;return true}if(!on&&v>1.5){don.d=true;return true}return false},
 rep(c){const v=c.vd('+','−'),i=c.I('d');if(v>8)return{burn:`${v.toFixed(1)} V — buzzer rated 3.3–5 V`};const on=i>.008;return{state:on?'ok':'off',i,read:on?`beeping · ${(i*1000).toFixed(0)} mA`:'silent',msgs:[],vis:{on}}}};
MODELS.dcmotor={build(c){if(SIM.dmg[c.p.uid])return;c.R('M+','M−',8,'m')},upd:()=>false,rep(c){const v=c.vd('M+','M−'),i=c.I('m');if(Math.abs(v)>16)return{burn:`${v.toFixed(1)} V burns a small 6 V motor`};
 const s=v/6;return{state:Math.abs(s)>.05?'ok':'off',i:Math.abs(i),read:Math.abs(s)>.05?`${Math.round(Math.abs(s)*9000)} rpm ${s<0?'(reverse)':''} · ${Math.abs(i).toFixed(2)} A`:'stopped',msgs:[],vis:{spd:s}}}};
function servoM(type){const S=SERVO[type];return{
 build(c){if(SIM.dmg[c.p.uid])return;const dr=c.drive('PWM');const moving=dr&&dr.on&&dr.mode=='pwm';const v=Math.max(c.st.v||5,1);c.R('VCC','GND',v/(moving?S.ih:.01),'load');c.R('PWM','GND',1e5,'sig')},
 upd(c){const v=c.vd('VCC','GND'),ch=Math.abs(v-(c.st.v||0))>.05;c.st.v=v;return ch},
 rep(c){const v=c.vd('VCC','GND'),o={msgs:[],vin:v,i:Math.max(0,c.I('load'))};if(v>S.abs)return{burn:`${v.toFixed(2)} V — servo rated ${S.min}–${S.max} V`};if(v<-0.6)return{burn:'Power wired backwards'};
  const dr=c.drive('PWM');if(v<1)return Object.assign(o,{state:'off',read:'no power'});
  if(v<S.min)o.msgs.push({lvl:'warn',txt:`${v.toFixed(2)} V is under ${S.min} V — the servo will jitter or reset the board`});
  if(!dr||!dr.on)return Object.assign(o,{state:'warn',read:'no signal',msgs:o.msgs.concat([{lvl:'info',txt:'Connect PWM to a GPIO and set it to PWM in Simulate'}])});
  if(dr.mode!='pwm'){o.msgs.push({lvl:'warn',txt:'The signal pin gets a steady level, not a 50 Hz PWM pulse — set the GPIO to PWM'});return Object.assign(o,{state:'warn',read:'holding'})}
  const ang=Math.round((dr.duty??.5)*180);o.read=`${ang}° · ${(o.i*1000).toFixed(0)} mA`;o.vis={ang};o.state=o.msgs.length?'warn':'ok';return o}}}
MODELS.sg90=servoM('sg90');MODELS.mg996r=servoM('mg996r');MODELS.mg90s=servoM('mg90s');

function battM(type){const B=BATT[type];return{
 build(c){if(SIM.dmg[c.p.uid])return;const ch=SIM.env.batt/100;c.Vs(c.d.pins[0].n,c.d.pins[1].n,B.vmin+(B.vmax-B.vmin)*ch,B.r,'v')},upd:()=>false,
 rep(c){if(c.shorted(c.d.pins[0].n,c.d.pins[1].n))return{burn:'Short circuit! + is wired straight to −. The battery overheats and can catch fire.'};const i=-c.I('v'),cap=c.prop.cap||PROPS[type].cap;if(i>B.short)return{burn:`Short circuit! ${i.toFixed(0)} A out of the battery — it overheats. Never wire + straight to −.`};
  const v=c.vd(c.d.pins[0].n,c.d.pins[1].n),o={msgs:[],vin:v,i,src:1};
  if(i>0.001){const h=cap*0.8/(i*1000);o.life=h;o.read=`${v.toFixed(2)} V · ${i>=1?i.toFixed(2)+' A':(i*1000).toFixed(0)+' mA'} · ≈${h>=1?h.toFixed(1)+' h':(h*60).toFixed(0)+' min'}`}
  else if(i<-0.001)o.read=`charging ${(-i*1000).toFixed(0)} mA`;else o.read=`${v.toFixed(2)} V · idle`;
  if(SIM.env.batt<10)o.msgs.push({lvl:'warn',txt:'Battery almost empty — LiPo/Li-ion cells are damaged below 3.0 V per cell'});
  o.state=o.msgs.length?'warn':i>0.001?'ok':'off';return o}}}
MODELS.lipo=battM('lipo');MODELS.b18650=battM('b18650');MODELS.b9v=battM('b9v');
MODELS.solar={build(c){const s=SIM.env.sun/100;c.Vs('+','−',s>0?7.2*Math.min(1,.35+.65*s):0,32,'v')},upd:()=>false,rep(c){const i=-c.I('v');return{state:i>.001?'ok':'off',src:1,i,read:`${c.vd('+','−').toFixed(2)} V · ${(i*1000).toFixed(0)} mA · sun ${SIM.env.sun} %`,msgs:[]}}};
MODELS.usb5v={build(c){c.Vs('+5V','GND',5.05,.1,'v')},upd:()=>false,rep(c){if(c.shorted('+5V','GND'))return{burn:'Short circuit on the USB supply — the port shuts down'};const i=-c.I('v'),o={msgs:[],src:1,i,read:`${c.vd('+5V','GND').toFixed(2)} V · ${(i*1000).toFixed(0)} mA`};
 if(i>8)return{burn:'Short circuit on the USB supply — the port shuts down'};if(i>2.1)o.msgs.push({lvl:'warn',txt:`${i.toFixed(2)} A is more than a USB port gives (≈2 A) — use a separate supply for motors`});o.state=o.msgs.length?'warn':i>.001?'ok':'off';return o}};
MODELS.bench={build(c){const v=c.prop.v??12,il=c.prop.ilim??3;if(c.st.cc)c.Is('−','+',il,'v');else c.Vs('+','−',v,.01,'v')},
 upd(c){const v=c.prop.v??12,il=c.prop.ilim??3;if(!c.st.cc){const i=-c.I('v');if(i>il*1.001){c.st.cc=true;return true}}else{if(c.vd('+','−')>v){c.st.cc=false;return true}}return false},
 rep(c){const i=c.st.cc?(c.prop.ilim??3):-c.I('v');return{state:c.st.cc?'warn':i>.001?'ok':'off',src:1,i,read:`${c.st.cc?'CC limit':'CV'} · ${c.vd('+','−').toFixed(2)} V · ${i.toFixed(3)} A`,msgs:c.st.cc?[{lvl:'warn',txt:'Current limit reached — something draws too much (check for a short)'}]:[]}}};
function regM(o){return{
 build(c){if(SIM.dmg[c.p.uid])return;const st=c.st;if(st.on){c.Vs(o.out,o.og,st.vo,o.r,'out');if(o.lin)c.Is(o.inp,o.ig,(st.iout||0)+.005,'q');else if(st.pin>0)c.Is(o.inp,o.ig,st.pin,'q')}},
 upd(c){const st=c.st,vin=c.vd(o.inp,o.ig),on=vin>=o.min&&vin<=o.abs,vo=on?o.vout(c,vin):0,iout=on?Math.max(0,-c.I('out')):0,pin=on?(iout*vo)/(o.eff*Math.max(vin,1)):0;
  const ch=on!==!!st.on||Math.abs((st.vo||0)-vo)>.02||Math.abs((st.pin||0)-pin)>Math.max(.002,pin*.02)||Math.abs((st.iout||0)-iout)>Math.max(.002,iout*.02);Object.assign(st,{on,vo,iout,pin,vin});return ch},
 rep(c){const st=c.st,vin=c.vd(o.inp,o.ig);if(vin>o.abs)return{burn:`${vin.toFixed(1)} V input — maximum ${o.abs} V`};if(vin<-0.6)return{burn:'Input wired backwards'};
  if(!st.on)return{state:vin>.3?'warn':'off',read:'off',msgs:vin>.3?[{lvl:'warn',txt:`Input ${vin.toFixed(2)} V is below the ${o.min} V it needs`}]:[]};
  const r={msgs:[],vin,i:st.iout,read:`${vin.toFixed(1)} V → ${c.vd(o.out,o.og).toFixed(2)} V · ${st.iout>=1?st.iout.toFixed(2)+' A':(st.iout*1000).toFixed(0)+' mA'}`};
  if(st.iout>o.imax)r.msgs.push({lvl:'warn',txt:`Output ${st.iout.toFixed(2)} A is over the ${o.imax} A rating`});
  if(o.lin&&(vin-st.vo)*st.iout>1)r.msgs.push({lvl:'warn',txt:`Wastes ${((vin-st.vo)*st.iout).toFixed(1)} W as heat — use a buck converter instead`});
  r.state=r.msgs.length?'warn':'ok';return r}}}
MODELS.ubec=regM({inp:'IN +',ig:'IN −',out:'OUT +',og:'OUT −',min:6,abs:26,eff:.9,r:.02,imax:8,vout:()=>5.2});
MODELS.lm2596=regM({inp:'IN +',ig:'IN −',out:'OUT +',og:'OUT −',min:4,abs:45,eff:.85,r:.05,imax:3,vout:(c,vin)=>Math.min(c.prop.vout??5,Math.max(0,vin-1.5))});
MODELS.ams1117=regM({inp:'VIN',ig:'GND',out:'VOUT',og:'GND',min:1.5,abs:15,eff:1,r:.05,imax:.8,lin:1,vout:(c,vin)=>Math.min(3.3,Math.max(0,vin-1.1))});
MODELS.tp4056={build(c){if(c.st.chg)c.Is('IN +','B +',1.0,'chg')},upd(c){const vi=c.vd('IN +','IN −'),vb=c.vd('B +','B −'),chg=vi>=4.5&&vi<=6&&vb>2.5&&vb<4.15;const ch=chg!==!!c.st.chg;c.st.chg=chg;return ch},
 rep(c){const vi=c.vd('IN +','IN −');if(vi>8)return{burn:`${vi.toFixed(1)} V on the USB input (max 8 V)`};return{state:c.st.chg?'ok':'off',read:c.st.chg?'charging 1.0 A':vi>4.5?'battery full / no battery':'no input',msgs:[]}}};
function escM(o){return{
 build(c){if(SIM.dmg[c.p.uid])return;const st=c.st;if(!st.on)return;c.Vs(o.bec,o.g,o.bv,.05,'bec');
  if(o.brushed){if(Math.abs(st.t||0)>0)c.Vs('Motor +','Motor −',(st.vb||0)*st.t,.03,'mot');else c.R('Motor +','Motor −',1e6,'mot')}
  if(st.pin>0)c.Is('BAT +','BAT −',st.pin,'q')},
 upd(c){const st=c.st,vb=c.vd('BAT +','BAT −'),on=vb>=o.min&&vb<=o.abs;const dr=c.drive(o.sig);let t=0;
  if(on&&dr&&dr.on&&dr.mode=='pwm'){const d=dr.duty??.5;t=o.brushed?(Math.abs(d-.5)<.03?0:(d-.5)*2):d}
  const ibec=on?Math.max(0,-c.I('bec')):0,im=on&&o.brushed?Math.abs(c.I('mot')):0;
  const pout=ibec*o.bv+(o.brushed?im*Math.abs((st.vb||0)*t):o.pmax*t*t);const pin=on?pout/(.92*Math.max(vb,1)):0;
  const ch=on!==!!st.on||Math.abs((st.t||0)-t)>.01||Math.abs((st.pin||0)-pin)>Math.max(.005,pin*.02)||Math.abs((st.vb||0)-vb)>.05;Object.assign(st,{on,t,pin,vb,im});return ch},
 rep(c){const st=c.st,vb=c.vd('BAT +','BAT −');if(vb>o.abs)return{burn:`${vb.toFixed(1)} V battery — this ESC takes at most ${o.abs} V`};if(vb<-0.6)return{burn:'Battery connected backwards'};
  if(!st.on)return{state:vb>.3?'warn':'off',read:'no battery',msgs:vb>.3?[{lvl:'warn',txt:`${vb.toFixed(1)} V is below the ${o.min} V it needs`}]:[]};
  const dr=c.drive(o.sig),r={msgs:[],vin:vb,i:st.pin,vis:{t:st.t}};
  if(!dr||!dr.on)r.msgs.push({lvl:'info',txt:'No signal on SIG — the ESC stays at neutral (safe)'});else if(dr.mode!='pwm')r.msgs.push({lvl:'warn',txt:'SIG needs a 50 Hz PWM pulse (1–2 ms), not a steady level'});
  if(st.im>o.imax)r.msgs.push({lvl:'warn',txt:`Motor current ${st.im.toFixed(1)} A is over ${o.imax} A`});
  r.read=`throttle ${Math.round((st.t||0)*100)} % · BEC ${o.bv} V`;r.state=r.msgs.some(m=>m.lvl=='warn')?'warn':'ok';return r}}}
MODELS.esc45=escM({brushed:1,min:5.5,abs:14,bec:'BEC +5–6V (red)',g:'GND (black)',bv:6,sig:'SIG (white)',imax:45});
MODELS.bldcesc=escM({brushed:0,min:7,abs:18,bec:'BEC 5V',g:'GND',bv:5,sig:'SIG',pmax:120,imax:30});
MODELS.bldc={build(c){c.R('A','B',1e6,'x')},upd:()=>false,rep(c){const e=c.run.parts.find(q=>q.type=='bldcesc'&&c.run.sameNode(q,'A',c.p,'A'));const t=e?(c.run.S[e.uid]||{}).t||0:0;return{state:t>.02?'ok':'off',read:t>.02?`${Math.round(t*8800)} rpm`:'stopped',msgs:[],vis:{spd:t}}}};
MODELS.relay={build(c){if(SIM.dmg[c.p.uid])return;const a=c.st.a,v=Math.max(c.st.v||5,1);c.R('IN','GND',10000,'in');c.R('VCC','GND',v/(a?.07:.002),'coil');c.R('COM','NO',a?.02:1e9,'no');c.R('COM','NC',a?1e9:.02,'nc')},
 upd(c){const v=c.vd('VCC','GND'),a=v>=4&&c.vd('IN','GND')>2.0,ch=a!==!!c.st.a||Math.abs(v-(c.st.v||0))>.1;c.st.a=a;c.st.v=v;return ch},
 rep(c){const v=c.vd('VCC','GND');if(v>7)return{burn:`${v.toFixed(1)} V on a 5 V relay coil`};const r={msgs:[],vin:v,read:c.st.a?'ON · COM–NO closed':'OFF · COM–NC closed',vis:{on:c.st.a}};
  if(v>1&&v<4)r.msgs.push({lvl:'warn',txt:`${v.toFixed(2)} V is too low to pull in a 5 V relay — power VCC from 5 V`});r.state=r.msgs.length?'warn':v>1?'ok':'off';return r}};
MODELS.ws2812={build(c){const v=Math.max(c.st.v||5,1),lit=c.st.on&&c.driven('DIN');c.R('5V','GND',v/(lit?.3:.005),'load');c.R('DIN','GND',1e6,'din')},
 upd(c){const v=c.vd('5V','GND'),on=v>=3.5,ch=on!==!!c.st.on||Math.abs(v-(c.st.v||0))>.05;c.st.on=on;c.st.v=v;return ch},
 rep(c){const v=c.vd('5V','GND');if(v>6)return{burn:`${v.toFixed(1)} V — WS2812 takes 5 V`};const lit=c.st.on&&c.driven('DIN');return{state:c.st.on?'ok':'off',i:c.I('load'),read:lit?`lit · ${(c.I('load')*1000).toFixed(0)} mA`:c.st.on?'powered, no data':'no power',msgs:[],vis:{on:lit}}}};
MODELS.l298n={build(c){if(SIM.dmg[c.p.uid])return;const st=c.st;['IN1','IN2','IN3','IN4','ENA','ENB'].forEach(n=>c.R(n,'GND',1e4,'i'+n));if(!st.on)return;
  c.R('12V','GND',(st.v||12)/.036,'logic');if(st.v>=7)c.Vs('5V','GND',5,.1,'v5');
  const ch=[['OUT1','OUT2','IN1','IN2','ENA'],['OUT3','OUT4','IN3','IN4','ENB']];
  ch.forEach(([o1,o2,i1,i2,en],k)=>{const enOn=!c.wired(en)||c.vd(en,'GND')>2.3;const vo=Math.max(0,(st.v||0)-1.4);
   if(enOn){c.Vs(o1,'GND',c.vd(i1,'GND')>2.3?vo:0,.5,'o'+o1);c.Vs(o2,'GND',c.vd(i2,'GND')>2.3?vo:0,.5,'o'+o2)}else{c.R(o1,'GND',1e6,'o'+o1);c.R(o2,'GND',1e6,'o'+o2)}});
  if(st.pin>0)c.Is('12V','GND',st.pin,'q')},
 upd(c){const st=c.st,v=c.vd('12V','GND'),on=v>=5&&v<=46;let pout=0;if(on)['OUT1','OUT2','OUT3','OUT4'].forEach(o=>{const i=-c.I('o'+o);if(i>0)pout+=i*Math.max(0,c.vd(o,'GND'))});const pin=on?pout/(.75*Math.max(v,1)):0;const ins=['IN1','IN2','IN3','IN4','ENA','ENB'].map(n=>c.vd(n,'GND')>2.3?1:0).join('');
  const ch=ins!==st.ins||on!==!!st.on||Math.abs((st.v||0)-v)>.05||Math.abs((st.pin||0)-pin)>Math.max(.003,pin*.02);Object.assign(st,{on,v,pin,ins});return ch},
 rep(c){const v=c.vd('12V','GND');if(v>46)return{burn:`${v.toFixed(0)} V — L298N max is 46 V`};if(!c.st.on)return{state:'off',read:'no motor power on 12V',msgs:[]};
  const r={msgs:[],vin:v,read:`${v.toFixed(1)} V in`};['OUT1','OUT2','OUT3','OUT4'].forEach(o=>{const i=Math.abs(c.I('o'+o));if(i>2)r.msgs.push({lvl:'warn',txt:`${o} gives ${i.toFixed(1)} A, over the 2 A rating`})});
  if(v<7&&c.wired('5V'))r.msgs.push({lvl:'warn',txt:'Below 7 V the onboard 5 V regulator does not work — feed 5V yourself'});r.state=r.msgs.length?'warn':'ok';return r}};
MODELS.uln2003={build(c){const n=c.st.n||0,v=Math.max(c.st.v||5,1);['IN1','IN2','IN3','IN4'].forEach(x=>c.R(x,'GND',2700,'i'+x));c.R('+5V','GND',v/(.002+.08*n),'load')},
 upd(c){const v=c.vd('+5V','GND');let n=0;if(v>=4)['IN1','IN2','IN3','IN4'].forEach(x=>{if(c.vd(x,'GND')>2)n++});const ch=n!==(c.st.n||0)||Math.abs(v-(c.st.v||0))>.1;c.st.n=n;c.st.v=v;return ch},
 rep(c){const v=c.vd('+5V','GND');if(v>15)return{burn:`${v.toFixed(0)} V — max 12 V for this board`};return{state:v>=4?'ok':'off',read:v>=4?`${c.st.n||0} coils on`:'no power',msgs:[],vis:{n:c.st.n||0}}}};
MODELS.stepper={build(){},upd:()=>false,rep(c){const u=c.run.parts.find(q=>q.type=='uln2003'&&c.run.sameNode(q,'Motor socket',c.p,'5-wire plug'));const n=u?(c.run.S[u.uid]||{}).n||0:0;return{state:n?'ok':'off',read:n?'stepping':'stopped',msgs:[],vis:{spd:n?0.3:0}}}};
MODELS.npn={build(c){if(SIM.dmg[c.p.uid])return;c.D('B','E',.65,30,'be');const m=c.st.m||'off';if(m=='off')c.R('C','E',1e8,'ce');else if(m=='sat')c.R('C','E',.25,'ce');else c.Is('C','E',100*Math.max(0,c.I('be')),'ce')},
 upd(c){let ch=false;const don=c.st.don||(c.st.don={});const on=don.be,vbe=c.vd('B','E');if(on&&c.I('be')<0){don.be=false;ch=true}else if(!on&&vbe>.65){don.be=true;ch=true}
  const ib=don.be?Math.max(0,c.I('be')):0;let m=c.st.m||'off';const nm=ib<1e-6?'off':m=='off'?'sat':m;
  if(nm=='sat'&&c.I('ce')>100*ib*1.01)m='act';else if(nm=='act'&&c.vd('C','E')<.2)m='sat';else m=nm;if(m!==c.st.m){c.st.m=m;ch=true}return ch},
 rep(c){const ic=Math.abs(c.I('ce'));if(ic>.8)return{burn:`${ic.toFixed(2)} A through the transistor (max 0.6 A) — use a MOSFET or motor driver`};
  return{state:c.st.m&&c.st.m!='off'?'ok':'off',read:c.st.m=='sat'?`ON · ${(ic*1000).toFixed(0)} mA`:c.st.m=='act'?`partly on · ${(ic*1000).toFixed(0)} mA`:'OFF',msgs:c.st.m=='act'&&ic>.05?[{lvl:'warn',txt:`Not fully on: the base current only allows ${(ic*1000).toFixed(0)} mA. Use a smaller base resistor, or a logic-level MOSFET / motor driver for this load.`}]:[]}}};

/* =================== GPIO defaults =================== */
function gpioPins(st){const out=[];for(const p of st.parts){const B=BOARDS[p.type];if(!B)continue;PD[p.type].pins.forEach((pin,i)=>{if(B.gpio.test(tok(pin.n)))out.push({p,i,k:p.uid+':'+i,pin})})}return out}
function defaultCtl(st,net,k){const n=net.nodeOf.get(k);if(n==null)return{mode:'in'};const ms=net.members[n].filter(x=>x!==k);
 for(const m of ms){const[u,i]=m.split('#')[0].split(':').map(Number);const p=st.parts.find(q=>q.uid===u);if(!p)continue;const nm=PD[p.type].pins[i].n;
  if(/PWM|SIG/.test(nm)&&(SERVO[p.type]||p.type=='esc45'||p.type=='bldcesc'))return{mode:'pwm',duty:p.type=='bldcesc'?0:.5};
  if(['led','rgbled','resistor','buzzer','relay','l298n','uln2003','npn','ws2812','a4988','tb6612fng','laser'].includes(p.type))return{mode:'high'};
  if(MODS[p.type]&&/^(TRIG|RXD?|CE|CSN|NSS|CS|SCK|MOSI|RST|XSHUT|CLK|DIO)$/.test(tok(nm)))return{mode:'high'}}
 return{mode:'in'}}

/* =================== run =================== */
function simulate(st){
 const t0=performance.now();
 const net=netlist(st);const parts=st.parts.filter(p=>PD[p.type]&&MODELS[p.type]);
 // GPIO controls: keep user choices, add defaults for newly wired pins, drop stale ones
 const live=new Set();for(const g of gpioPins(st)){if(!net.wired.has(g.k))continue;live.add(g.k);if(!SIM.ctl[g.k])SIM.ctl[g.k]=defaultCtl(st,net,g.k)}
 for(const k in SIM.ctl)if(!live.has(k))delete SIM.ctl[k];
 let result=null;
 for(let pass=0;pass<4;pass++){
  const S={};const run={net,parts,S,drivers:{},boardNodes:{},sameNode:(p1,n1,p2,n2)=>{const a=PD[p1.type].pins.findIndex(x=>x.n==n1),b=PD[p2.type].pins.findIndex(x=>x.n==n2);return a>=0&&b>=0&&net.nodeOf.get(p1.uid+':'+a)===net.nodeOf.get(p2.uid+':'+b)}};
  let X=null,E=[],it=0,conv=false;
  for(it=0;it<80;it++){
   E=[];const ctxs=parts.map(p=>mkCtx(p,net,E,X,S,run));
   // drivers: powered boards' GPIOs
   run.drivers={};run.boardNodes={};
   for(const c of ctxs){const B=BOARDS[c.p.type];if(!B||SIM.dmg[c.p.uid])continue;const on=!!c.st.act;
    c.d.pins.forEach((pin,i)=>{const k=c.p.uid+':'+i,n=net.nodeOf.get(k);if(n==null)return;if(on)run.boardNodes[n]=1;if(!B.gpio.test(tok(pin.n))||!net.wired.has(k))return;const ctl=SIM.ctl[k]||{mode:'in'};if(ctl.mode!='in')run.drivers[n]={...ctl,on};})}
   for(const c of ctxs)MODELS[c.p.type].build(c);
   anchor(net,E);
   X=solve(net.n,E);
   let ch=false;const ctx2=parts.map(p=>mkCtx(p,net,E,X,S,run));
   for(const c of ctx2)if(MODELS[c.p.type].upd(c))ch=true;
   if(!ch){conv=true;break}
  }
  const ctxs=parts.map(p=>mkCtx(p,net,E,X,S,run));
  let burned=false;const rep={};
  for(const c of ctxs){if(SIM.dmg[c.p.uid]){rep[c.p.uid]={state:'burnt',msgs:[{lvl:'err',txt:SIM.dmg[c.p.uid]}],read:'BURNT'};continue}
   const r=MODELS[c.p.type].rep(c)||{state:'ok',msgs:[]};if(r.burn){SIM.dmg[c.p.uid]=r.burn;burned=true;rep[c.p.uid]={state:'burnt',msgs:[{lvl:'err',txt:r.burn}],read:'BURNT'}}else rep[c.p.uid]=r}
  // pin currents (out of part into net)
  const pinOut={};for(const e of E){if(e.pa==null&&e.pb==null)continue;const i=eCur(e,X);if(e.pa)pinOut[e.pa]=(pinOut[e.pa]||0)-i;if(e.pb)pinOut[e.pb]=(pinOut[e.pb]||0)+i}
  result={net,X,E,rep,pinOut,S,conv,it,ms:0};
  if(!burned)break;
 }
 result.ms=performance.now()-t0;
 result.warn=[...net.notes];
 for(const p of parts){const r=result.rep[p.uid];if(r&&r.msgs)for(const m of r.msgs)result.warn.push({...m,uid:p.uid})}
 return result;
}
function anchor(net,E){
 // tie one node of every connected group of elements to ground, preferring board GND / supply negative
 const par=Array.from({length:net.n},(_,i)=>i),f=x=>{while(par[x]!==x){par[x]=par[par[x]];x=par[x]}return x};
 for(const e of E)if(e.a>=0&&e.b>=0)par[f(e.a)]=f(e.b);
 const score=new Array(net.n).fill(0);
 net.members.forEach((ks,n)=>{for(const k of ks){const[u,i]=k.split('#')[0].split(':').map(Number);const p=SIMST.parts.find(q=>q.uid===u);if(!p)continue;const nm=PD[p.type].pins[i].n;
  const s=(BOARDS[p.type]&&(tok(nm)=='GND'||k.endsWith('#G')))?3:(/^(−|GND|IN −|BAT −)/.test(nm)||nm.startsWith('− '))&&(BATT[p.type]||['usb5v','bench','solar','esc45','bldcesc','ubec','lm2596','lm7805'].includes(p.type))?2:/GND|−/.test(nm)?1:0;if(s>score[n])score[n]=s}});
 const best={};for(let n=0;n<net.n;n++){const r=f(n);if(best[r]==null||score[n]>score[best[r]])best[r]=n}
 for(const r in best)E.push({t:'R',a:best[r],b:-1,r:1e-3,tag:'anchor'});
}
let SIMST={parts:[]};
function runSim(st){SIMST=st;SIM.res=simulate(st);return SIM.res}
function pinVolt(k){const r=SIM.res;if(!r)return null;const n=r.net.nodeOf.get(r.net.kinds[k]?k+'#V':k);return n==null?null:r.X[n]}

/* ---------- models for the extra shop parts ---------- */
{const base=MODELS.ttp223;MODELS.ttp223={build:base.build,upd:base.upd,rep(c){const r=base.rep(c);if(r.state!='off'&&!r.burn)r.read=c.prop.pressed?'TOUCHED':'not touched';r.vis=Object.assign(r.vis||{},{pressed:c.prop.pressed});return r}}}
{const base=MODELS.joystick;MODELS.joystick={build(c){base.build(c);c.R('SW','GND',c.prop.pressed?.1:1e9,'sw')},upd:base.upd,rep(c){const r=base.rep(c);if(r.state!='off'&&!r.burn)r.read=`X ${c.prop.x??50} % · Y ${c.prop.y??50} %${c.prop.pressed?' · pressed':''}`;return r}}}
MODELS.keypad={build(){},upd:()=>false,rep:()=>({state:'ok',read:'',msgs:[{lvl:'info',txt:'Keys are read by scanning rows/columns in code'}]})};
MODELS.acs712={build(c){if(SIM.dmg[c.p.uid])return;c.R('IP+','IP−',.0012,'sh');c.R('VCC','GND',5/.01,'load');if(c.st.on)c.Vs('OUT','GND',c.st.v/5*2.5+.185*(c.st.ip||0),200,'out')},
 upd(c){const v=c.vd('VCC','GND'),on=v>=4.5&&v<=6,ip=c.I('sh'),ch=on!==!!c.st.on||Math.abs(v-(c.st.v||0))>.05||Math.abs(ip-(c.st.ip||0))>.01;Object.assign(c.st,{on,v,ip});return ch},
 rep(c){const v=c.vd('VCC','GND'),ip=c.I('sh');if(v>6)return{burn:`${v.toFixed(1)} V — ACS712 takes 5 V`};if(Math.abs(ip)>20)return{burn:`${ip.toFixed(0)} A through a 5 A sensor`};
  const r={msgs:[],vin:v,read:c.st.on?`${ip.toFixed(2)} A → OUT ${(c.st.v/5*2.5+.185*ip).toFixed(2)} V`:'no power'};if(Math.abs(ip)>5)r.msgs.push({lvl:'warn',txt:`${ip.toFixed(1)} A is over the 5 A range`});if(v>1&&v<4.5)r.msgs.push({lvl:'warn',txt:'Needs 5 V on VCC'});r.state=r.msgs.length?'warn':c.st.on?'ok':'off';return r}};
MODELS.irf520={build(c){if(SIM.dmg[c.p.uid])return;c.R('SIG','GND',1e4,'sig');const vg=c.st.vg||0;c.R('V−','GND (power)',vg>=8?.3:vg>=4.5?1.5:vg>=3?8:1e8,'ds');c.R('GND','GND (power)',.01,'g')},
 upd(c){const vg=c.vd('SIG','GND'),ch=Math.abs(vg-(c.st.vg||0))>.05;c.st.vg=vg;return ch},
 rep(c){const vg=c.vd('SIG','GND'),id=Math.abs(c.I('ds'));if(id>6)return{burn:`${id.toFixed(1)} A through the MOSFET`};const r={msgs:[],read:vg>=4.5?`ON · ${id.toFixed(2)} A`:vg>=3?`barely on · ${id.toFixed(2)} A`:'OFF'};
  if(vg>=3&&vg<4.5)r.msgs.push({lvl:'warn',txt:`Only ${vg.toFixed(1)} V on SIG. The IRF520 is not a logic-level MOSFET, so from a 3.3 V board it barely turns on. Use an IRLZ44N module or a 5 V board.`});
  else if(vg>=4.5&&vg<8&&id>.5)r.msgs.push({lvl:'info',txt:'Partly on at 5 V gate — fine for small loads, gets warm above ~1 A'});r.state=r.msgs.some(m=>m.lvl=='warn')?'warn':vg>=3?'ok':'off';return r}};
const motorLike=(R,rated,word)=>({build(c){if(SIM.dmg[c.p.uid])return;c.R(c.d.pins[0].n,c.d.pins[1].n,R,'m')},upd:()=>false,
 rep(c){const v=c.vd(c.d.pins[0].n,c.d.pins[1].n),i=Math.abs(c.I('m'));if(Math.abs(v)>rated*2.2)return{burn:`${v.toFixed(1)} V burns a ${rated} V ${word}`};const s=v/rated;
  return{state:Math.abs(s)>.15?'ok':'off',i,read:Math.abs(s)>.15?`${word} on · ${(i*1000).toFixed(0)} mA`:'off',msgs:Math.abs(v)>rated*1.25?[{lvl:'warn',txt:`${v.toFixed(1)} V is above its ${rated} V rating`}]:[],vis:{spd:s}}}});
MODELS.pump=motorLike(25,5,'pump');MODELS.fan5v=motorLike(25,5,'fan');MODELS.vibmotor=motorLike(40,3,'vibration motor');
MODELS.lm7805=regM({inp:'IN',ig:'GND',out:'OUT',og:'GND',min:7,abs:35,eff:1,r:.05,imax:1,lin:1,vout:(c,vin)=>Math.min(5,Math.max(0,vin-2))});
MODELS.slidesw={build(c){const p=!!c.prop.pressed;c.R('COM','A',p?1e9:0.05,'a');c.R('COM','B',p?0.05:1e9,'b')},upd:()=>false,
 rep(c){return{state:'ok',read:c.prop.pressed?'Position B (COM–B)':'Position A (COM–A)',msgs:[],vis:{pressed:c.prop.pressed}}}};
MODELS.terminal={build(){},upd:()=>false,rep:()=>({state:'ok',read:'2-pin terminal',msgs:[]})};
MODELS.ntc={build(c){const r=10000*Math.exp(3950*(1/(SIM.env.temp+273.15)-1/298.15));c.R('1','2',r,'r')},upd:()=>false,
 rep(c){const r=10000*Math.exp(3950*(1/(SIM.env.temp+273.15)-1/298.15));return{state:'ok',read:`${fmtR(Math.round(r))} at ${SIM.env.temp} °C`,msgs:[]}}};
{const base=MODELS.ina219;MODELS.ina219={build(c){if(SIM.dmg[c.p.uid])return;base.build(c);c.R('VIN+','VIN−',0.1,'sh')},upd:base.upd,
 rep(c){const r=base.rep(c);if(r.burn)return r;const i=c.I('sh'),vb=c.vd('VIN−','GND');if(Math.abs(i)>3.5)r.msgs.push({lvl:'warn',txt:`${i.toFixed(2)} A is over the ±3.2 A range`});
  if(vb>26)return{burn:`${vb.toFixed(1)} V bus — INA219 max is 26 V`};if(r.state!='off')r.read=`${vb.toFixed(2)} V · ${(i*1000).toFixed(0)} mA · ${(vb*i).toFixed(2)} W`;return r}}}
{const base=MODELS.ky040;MODELS.ky040={build(c){base.build(c);c.R('SW','GND',c.prop.pressed?.1:1e9,'sw')},upd:base.upd,
 rep(c){const r=base.rep(c);if(r.state!='off'&&!r.burn)r.read=c.prop.pressed?'button PRESSED':'encoder ready';r.vis=Object.assign(r.vis||{},{pressed:c.prop.pressed});return r}}}
{const base=MODELS.hall;MODELS.hall={build:base.build,upd:base.upd,
 rep(c){const r=base.rep(c);if(r.state!='off'&&!r.burn)r.read=c.prop.pressed?'MAGNET detected (LOW)':'no magnet (HIGH)';r.vis=Object.assign(r.vis||{},{pressed:c.prop.pressed});return r}}}
{const base=MODELS.laser;MODELS.laser={build:base.build,upd:base.upd,
 rep(c){const r=base.rep(c);if(r.burn||r.state=='off')return r;const on=!c.wired('S')||c.vd('S','GND')>2.0;r.read=on?'LASER ON (5 mW)':'standby (S LOW)';r.vis=Object.assign(r.vis||{},{on});return r}}}
{const base=MODELS.a4988;MODELS.a4988={build(c){if(SIM.dmg[c.p.uid])return;base.build(c);if(c.st.motOn)c.R('VMOT','GND (mot)',Math.max(c.st.vm||12,1)/(c.st.step?.6:.05),'mot')},
 upd(c){const bch=base.upd(c),vm=c.vd('VMOT','GND (mot)'),motOn=vm>=8&&vm<=38,en=!c.wired('EN')||c.vd('EN','GND')<1.5,step=motOn&&c.st.on&&en&&c.driven('STEP');
  const ch=bch||motOn!==!!c.st.motOn||step!==!!c.st.step||Math.abs((c.st.vm||0)-vm)>.1;Object.assign(c.st,{motOn,vm,step});return ch},
 rep(c){const r=base.rep(c);if(r.burn)return r;const vm=c.vd('VMOT','GND (mot)');if(vm>38)return{burn:`${vm.toFixed(1)} V on VMOT — A4988 max is 35 V`};
  if(vm<-0.6)return{burn:'VMOT wired backwards'};if(r.state=='off')return r;if(!c.st.motOn){r.msgs.push({lvl:'info',txt:'Connect 8–35 V motor power to VMOT and GND (mot)'});r.read='logic on · no VMOT'}
  else r.read=c.st.step?`stepping · ${vm.toFixed(1)} V`:`holding · ${vm.toFixed(1)} V`;return r}}}
{const base=MODELS.tb6612fng;MODELS.tb6612fng={build(c){if(SIM.dmg[c.p.uid])return;base.build(c);const st=c.st;if(!st.on||!st.motOn)return;
  const stby=!c.wired('STBY')||c.vd('STBY','GND')>2.0;const ch=[['AO1','AO2','AIN1','AIN2','PWMA'],['BO1','BO2','BIN1','BIN2','PWMB']];
  ch.forEach(([o1,o2,i1,i2,pw])=>{const on=stby&&(!c.wired(pw)||c.vd(pw,'GND')>1.5);const vo=Math.max(0,(st.vm||0)-0.3);
   if(on){c.Vs(o1,'GND',c.vd(i1,'GND')>2.0?vo:0,.35,'o'+o1);c.Vs(o2,'GND',c.vd(i2,'GND')>2.0?vo:0,.35,'o'+o2)}else{c.R(o1,'GND',1e6,'o'+o1);c.R(o2,'GND',1e6,'o'+o2)}});
  if(st.pin>0)c.Is('VM','GND',st.pin,'qm')},
 upd(c){const bch=base.upd(c),st=c.st,vm=c.vd('VM','GND'),motOn=vm>=2.5&&vm<=15;let pout=0;
  if(st.on&&motOn)['AO1','AO2','BO1','BO2'].forEach(o=>{const i=-c.I('o'+o);if(i>0)pout+=i*Math.max(0,c.vd(o,'GND'))});
  const pin=motOn?pout/(.9*Math.max(vm,1)):0;const ins=['AIN1','AIN2','PWMA','STBY','BIN1','BIN2','PWMB'].map(n=>c.vd(n,'GND')>2.0?1:0).join('');
  const ch=bch||ins!==st.ins||motOn!==!!st.motOn||Math.abs((st.vm||0)-vm)>.05||Math.abs((st.pin||0)-pin)>Math.max(.003,pin*.02);Object.assign(st,{motOn,vm,pin,ins});return ch},
 rep(c){const r=base.rep(c);if(r.burn)return r;const vm=c.vd('VM','GND');if(vm>15)return{burn:`${vm.toFixed(1)} V on VM — TB6612FNG max is 13.5 V`};
  if(r.state=='off')return r;if(!c.st.motOn){r.msgs.push({lvl:'info',txt:'Connect 2.5–13.5 V motor power to VM'});r.read='logic on · no VM'}else r.read=`${vm.toFixed(1)} V motor rail`;
  ['AO1','AO2','BO1','BO2'].forEach(o=>{const i=Math.abs(c.I('o'+o));if(i>1.2)r.msgs.push({lvl:'warn',txt:`${o} gives ${i.toFixed(2)} A, over 1.2 A continuous`})});r.state=r.msgs.some(m=>m.lvl=='warn')?'warn':'ok';return r}}}
MODELS.nema17={build(c){c.R('1A','1B',4,'ca');c.R('2A','2B',4,'cb')},upd:()=>false,
 rep(c){const d=c.run.parts.find(q=>q.type=='a4988'&&c.run.sameNode(q,'1A',c.p,'1A'));const st=d?(c.run.S[d.uid]||{}):{};
  const step=!!st.step,hold=!!st.motOn&&!step;return{state:step||hold?'ok':'off',read:step?'stepping':hold?'holding torque':'stopped',msgs:[],vis:{spd:step?0.5:0}}}};

/* ---------- parts made from a photo ---------- */
function registerCustom(def){if(!PD[def.id]){PARTS.push(def)}else{Object.assign(PD[def.id],def);return}PD[def.id]=def;
 const pw=def.pwr;if(pw&&pw.vcc&&pw.gnd&&pinIdxs(def,pw.vcc).length&&pinIdxs(def,pw.gnd).length){MODS[def.id]=M(pw.vcc,pw.gnd,+pw.min||3,+pw.max||5.5,+pw.abs||(+pw.max||5.5)+0.5,Math.max(.0005,(+pw.mA||20)/1000),{read:()=>'powered'});MODELS[def.id]=modModel(def.id)}
 else MODELS[def.id]={build(){},upd:()=>false,rep:()=>({state:'ok',read:'',msgs:[]})}}

/* ---------- breadboard plug-in detection (pin lands on or near a hole) ---------- */
function plugMap(st){const out=[];const bbs=st.parts.filter(p=>PD[p.type]&&PD[p.type].shape=='breadboard');if(!bbs.length)return out;
 const holes=new Map(),hlist=[];for(const b of bbs)PD[b.type].pins.forEach((pin,i)=>{const P=pinW(b,i),key=b.uid+':'+i;holes.set(Math.round(P.x)+','+Math.round(P.y),key);hlist.push({x:P.x,y:P.y,key})});
 const used=new Set();
 for(const p of st.parts){const d=PD[p.type];if(!d||d.shape=='breadboard')continue;d.pins.forEach((pin,i)=>{const P=pinW(p,i),ex=holes.get(Math.round(P.x)+','+Math.round(P.y));
  if(ex&&!used.has(ex)){used.add(ex);out.push([p.uid+':'+i,ex]);return}
  let best=null,bd=3.5;for(const h of hlist){if(used.has(h.key))continue;const dd=Math.hypot(P.x-h.x,P.y-h.y);if(dd<=bd){bd=dd;best=h.key}}
  if(best){used.add(best);out.push([p.uid+':'+i,best])}})}
 return out}
MODELS.breadboard={build(){},upd:()=>false,rep:()=>({state:'ok',read:'',msgs:[]})};
