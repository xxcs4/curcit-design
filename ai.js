"use strict";
/* =====================================================================
   Circuit assistant. Uses Claude through the page's built-in "sample"
   capability (the viewer's own Claude account — no API key in the page).
   When that is unavailable, a rule-based designer builds the circuit.
   ===================================================================== */
const AI={sample:null,checked:false,busy:false,ctl:null,last:null};
(async()=>{try{if(window.claude&&window.claude.use)AI.sample=await window.claude.use('sample')}catch(e){AI.sample=null}AI.checked=true;if(typeof onAIReady=='function')onAIReady()})();

function powerHint(id){const B=BOARDS[id],m=MODS[id];
 if(B)return`board, ${B.logic} V logic, GPIO max ${Math.round(B.imax*1000)} mA, power in: ${B.inputs.map(i=>`${i.p} ${i.min}-${i.max} V`).join(' or ')}${B.usbDev?`, or its USB pin "${B.usbDev[0][0]}"`:''}`;
 if(m)return`supply ${m.min}-${m.max} V (abs max ${m.abs} V)`;
 if(SERVO[id])return`servo, ${SERVO[id].min}-${SERVO[id].max} V`;if(BATT[id])return'battery';return''}
function catalog(){return PARTS.map(d=>`${d.id} | ${d.en} | pins: ${d.pins.map(p=>p.n).join(', ')}${powerHint(d.id)?' | '+powerHint(d.id):''}`).join('\n')}
function netText(st){if(!st.parts.length)return'(empty canvas)';const ref=p=>`${p.type}#${p.uid}`;
 return'Parts:\n'+st.parts.map(p=>`- ${ref(p)} "${p.label}"${p.props&&Object.keys(p.props).length?' '+JSON.stringify(p.props):''}`).join('\n')+'\nWires:\n'+st.wires.map(w=>{const a=st.parts.find(q=>q.uid==w.a.p),b=st.parts.find(q=>q.uid==w.b.p);return a&&b?`- ${ref(a)}.${PD[a.type].pins[w.a.i].n} -> ${ref(b)}.${PD[b.type].pins[w.b.i].n} (${w.c})`:''}).join('\n')}
function simText(){const r=SIM.res;if(!r)return'(not simulated)';const ws=r.warn.filter(w=>w.lvl!='info');if(!ws.length)return'Simulation: no problems found.';
 return'Simulation problems:\n'+ws.map(w=>{const p=st.parts.find(q=>q.uid==w.uid);return`- [${w.lvl}] ${p?p.label+': ':''}${w.txt}`}).join('\n')}

const RULES=`Rules:
- Use ONLY the part types listed and their EXACT pin names, written as "ref.PIN NAME" (ref is your own short id with no dots).
- Every design needs a power source. Normally add "usb5v" and wire its "USB plug" pin to the board's USB pin (micro-USB, USB-C, USB-B, mini-USB). For a Raspberry Pi 5 wire usb5v "+5V" to "USB-C VBUS" and "GND" to "USB-C GND". Use batteries (lipo, b18650) for robots and motors.
- Respect voltage ratings: a part with max 3.6 V must use the board's 3.3 V pin. 5 V modules (HC-SR04, relay, servo, MQ sensors, LCD) use the board's 5 V pin (5V, VIN or VBUS). If a 5 V output (e.g. HC-SR04 ECHO, MQ AO) goes into a 3.3 V board, add two resistors as a divider: 1 kΩ in series and 2.2 kΩ to GND.
- Every LED gets a series resistor (props {"r":220}). Never drive motors from a GPIO: use l298n, an esc, or an npn transistor with a 1 kΩ base resistor. Servos and motors take power from 5 V or a battery.
- Connect all grounds together. I2C parts share the board's SDA and SCL pins.
- Wire colours (red, black, yellow, orange, green, blue, purple, white, brown, grey): red for +, black for GND, other colours for signals.
- In "gpio" set how each used board pin behaves when simulated: "high", "low", "pwm" (duty 0-1; servo angle = duty×180°, brushed ESC neutral = 0.5) or "in".`;
const FORMAT=`Reply with only one JSON object, no other text:
{"title":"short name","summary":"2-3 sentences on how the circuit works","parts":[{"ref":"mcu","type":"esp32","label":"ESP32"},{"ref":"r1","type":"resistor","label":"R1","props":{"r":220}}],"wires":[{"from":"mcu.D4","to":"r1.1","color":"yellow"}],"gpio":[{"pin":"mcu.D4","mode":"high"}],"notes":["one short tip per line"],"code":"a short Arduino or MicroPython sketch, at most 40 lines"}`;

function designPrompt(desc,modify){return`You are an electronics engineer. Design a complete, safe, working circuit for CircuitCraft, a circuit simulator that checks real voltages and currents.

Project from the user: ${desc}
${modify?`\nThe user wants you to CHANGE their current circuit. Return the whole updated circuit (all parts and wires, keep what still fits).\n${netText(st)}\n${simText()}\n`:''}
Available parts (type | name | pins | ratings):
${catalog()}

${RULES}

${FORMAT}`}
function reviewPrompt(q){return`You are an electronics engineer reviewing a student's circuit in CircuitCraft, a simulator that checks real voltages and currents.

${netText(st)}

${simText()}

${q?`The student asks: ${q}\n`:''}
Explain clearly, for a diploma student: what the circuit does, any wiring or voltage mistakes (be specific: which pins, which values), and exactly how to fix each one. Then give 2-3 improvements. Use short paragraphs and simple bullet points with "-". No markdown headings, no tables. Under 300 words.`}

/* ---------- apply a JSON plan to the canvas ---------- */
function resolvePin(type,name,used){const d=PD[type];if(!d)return-1;name=String(name||'').trim();const L=name.toLowerCase();
 const tries=[i=>d.pins[i].n===name,i=>d.pins[i].n.toLowerCase()===L,i=>tok(d.pins[i].n).toLowerCase()===L,i=>d.pins[i].n.toLowerCase().startsWith(L+' '),i=>d.pins[i].n.toLowerCase().includes(L),i=>L.includes(tok(d.pins[i].n).toLowerCase())&&tok(d.pins[i].n).length>1];
 for(const f of tries){const m=d.pins.map((_,i)=>i).filter(f);if(m.length){m.sort((a,b)=>(used[type+a]||0)-(used[type+b]||0));return m[0]}}return-1}
function layout(parts){const col=t=>{const d=PD[t];if(d.cat=='mcu')return 1;if(d.cat=='power'&&t!='l298n')return 0;return 2};
 const cols=[[],[],[]];parts.forEach(p=>cols[col(p.type)].push(p));let x=0;const gap=70;
 const place=(list,x0,ncol)=>{let y=0,cx=x0,rowH=0,k=0,maxW=0;const colW=Math.max(...list.map(p=>PD[p.type].w),0);list.forEach(p=>{const d=PD[p.type];p.x=Math.round((x0+(k%ncol)*(colW+gap))/10)*10;p.y=Math.round(y/10)*10;rowH=Math.max(rowH,d.h);k++;if(k%ncol==0){y+=rowH+gap;rowH=0}});return ncol*(colW+gap)};
 const w0=place(cols[0],0,1);const w1=place(cols[1],w0+40,1);place(cols[2],w0+w1+60,2);}
function applyPlan(plan,modify){
 if(!plan||!Array.isArray(plan.parts))throw new Error('The answer had no parts list');
 snap();const keep=modify?{}:null;const nst={parts:[],wires:[]},refs={},skipped=[];const used={};
 for(const x of plan.parts){const type=String(x.type||'').trim();if(!PD[type]){skipped.push(`part "${x.type}" is not in the library`);continue}
  const p={uid:uidN++,type,x:0,y:0,rot:0,label:String(x.label||PD[type].en).slice(0,40),props:Object.assign({},PROPS[type]||{})};
  if(x.props&&typeof x.props=='object'){if(type=='resistor'&&+x.props.r>0)p.props.r=+x.props.r;if(type=='led'&&LEDC[x.props.color])p.props.color=x.props.color;if(type=='bench'&&+x.props.v>=0)p.props.v=Math.min(30,+x.props.v);if(type=='lm2596'&&+x.props.vout>0)p.props.vout=+x.props.vout}
  refs[String(x.ref||'p'+p.uid)]=p;nst.parts.push(p)}
 layout(nst.parts);
 const pr=s=>{s=String(s||'');const k=s.indexOf('.');if(k<0)return null;const p=refs[s.slice(0,k)];if(!p)return null;const i=resolvePin(p.type,s.slice(k+1),used);if(i<0)return null;used[p.type+i]=(used[p.type+i]||0)+1;return{p:p.uid,i}};
 for(const w of plan.wires||[]){const a=pr(w.from),b=pr(w.to);if(!a||!b){skipped.push(`wire ${w.from} → ${w.to}`);continue}if(a.p==b.p&&a.i==b.i)continue;nst.wires.push({id:'w'+(uidN++),a,b,c:WC[w.color]?w.color:'green'})}
 st=nst;sel=null;pending=null;SIM.dmg={};SIM.ctl={};
 for(const g of plan.gpio||[]){const a=pr(g.pin);if(!a)continue;const m=['high','low','pwm','in'].includes(g.mode)?g.mode:'high';SIM.ctl[a.p+':'+a.i]={mode:m,duty:Math.max(0,Math.min(1,+g.duty||.5))}}
 return skipped;
}

/* ---------- rule-based designer (works offline) ---------- */
const BMAP={
 esp32:{v5:'VIN',v3:'3V3',gnd:'GND',usb:'micro-USB',sda:'D21 SDA',scl:'D22',dig:['D4','D5','D18','D19','D23','D25','D26','D27','D13','D14','D15','D2','D12'],pwm:['D13','D12','D14','D27'],adc:['D34','D35','D32','D33'],logic:3.3},
 esp32c3:{v5:'5V',v3:'3V3',gnd:'GND',usb:'USB-C',sda:'GPIO8 SDA',scl:'GPIO9 SCL',dig:['GPIO4','GPIO5','GPIO6','GPIO7','GPIO10','GPIO3','GPIO2'],pwm:['GPIO4','GPIO5','GPIO6','GPIO7'],adc:['GPIO0','GPIO1','GPIO2','GPIO3'],logic:3.3},
 d1mini:{v5:'5V',v3:'3V3',gnd:'GND',usb:'micro-USB',sda:'D2 SDA',scl:'D1 SCL',dig:['D5','D6','D7','D0','D3','D4'],pwm:['D5','D6','D7','D8'],adc:['A0'],logic:3.3},
 uno:{v5:'5V',v3:'3V3',gnd:'GND',usb:'USB-B',sda:'A4 SDA',scl:'A5 SCL',dig:['D2','D4','D7','D8','D12','D13','D3 ~','D5 ~'],pwm:['D9 ~','D10 ~','D11 ~','D6 ~'],adc:['A0','A1','A2','A3'],logic:5},
 mega:{v5:'5V',v3:'3V3',gnd:'GND',usb:'USB-B',sda:'D20 SDA',scl:'D21 SCL',dig:['D2','D4','D7','D8','D12','D13','D22','D23','D24','D25'],pwm:['D9','D10','D11','D6'],adc:['A0','A1','A2','A3'],logic:5},
 nano:{v5:'5V',v3:'3V3',gnd:'GND',usb:'mini-USB',sda:'A4 SDA',scl:'A5 SCL',dig:['D2','D4','D7','D8','D12','D3','D5'],pwm:['D9','D10','D11','D6'],adc:['A0','A1','A2','A3'],logic:5},
 nanoesp32:{v5:'VBUS',v3:'3V3',gnd:'GND',usb:'USB-C',sda:'A4 SDA',scl:'A5 SCL',dig:['D2','D3','D4','D5','D6','D7','D8','D12'],pwm:['D9','D10','D11','D13'],adc:['A0','A1','A2','A3'],logic:3.3},
 rpi5:{v5:'2 · 5V',v3:'1 · 3V3',gnd:'GND',sda:'3 · GPIO2 SDA',scl:'5 · GPIO3 SCL',dig:['7 · GPIO4','11 · GPIO17','13 · GPIO27','15 · GPIO22','16 · GPIO23','18 · GPIO24','22 · GPIO25','29 · GPIO5','31 · GPIO6','37 · GPIO26'],pwm:['32 · GPIO12 PWM0','33 · GPIO13 PWM1'],adc:[],logic:3.3},
 pico:{v5:'40 · VBUS',v3:'36 · 3V3(OUT)',gnd:'GND',usb:'micro-USB',sda:'6 · GP4',scl:'7 · GP5',dig:['1 · GP0','2 · GP1','4 · GP2','5 · GP3','9 · GP6','10 · GP7','11 · GP8','12 · GP9'],pwm:['14 · GP10','15 · GP11','16 · GP12'],adc:['31 · GP26 ADC0','32 · GP27 ADC1'],logic:3.3}};
BMAP.picow=BMAP.pico;
const KW=[[/\b(led|light up|indicator|blink)/,'led'],[/temp|humid|weather|climate/,'dht22'],[/distance|ultrasonic|parking|obstacle avoid/,'hcsr04'],[/motion|intrud|pir|presence/,'pir'],[/buzz|alarm|beep|siren|horn/,'buzzer'],[/servo|door|lock|gate|pan|tilt/,'sg90'],[/stepper|nema\s*17|a4988|cnc/,'a4988'],[/tb6612/,'tb6612fng'],[/\b(car|robot|wheel|rover)\b|dc motor/,'l298n'],[/gas|smoke|leak/,'mq2'],[/air quality|co2|pollution/,'mq135'],[/soil|plant|irrigat|garden/,'soil'],[/pump|fan|lamp|relay|appliance/,'relay'],[/oled|screen|display/,'oled'],[/\blcd\b/,'lcd1602'],[/gps|track|location/,'gps'],[/bh1750|\blux\b/,'bh1750'],[/ldr|light sensor|dark|brightness/,'ldr'],[/rfid|card|tag reader/,'rc522'],[/button|press|switch/,'button'],[/pressure|altitude|barometer/,'bmp280'],[/bluetooth/,'hc05'],[/lora|long range/,'lora'],[/rgb|neopixel|strip|ws2812/,'ws2812'],[/tilt|gyro|acceleromet|balance/,'mpu6050'],[/rain/,'rain'],[/laser distance|tof|vl53/,'vl53l0x'],[/\blaser\b|ky-?008/,'laser'],[/heart|pulse|spo2|max30102/,'max30102'],[/ina219|power monitor|current sensor/,'ina219'],[/adxl345/,'adxl345'],[/compass|magnetomet|hmc5883/,'hmc5883l'],[/pca9685|16[- ]ch/,'pca9685'],[/encoder|rotary|ky-?040/,'ky040'],[/\bhall\b|magnet sensor|ky-?003/,'hall'],[/thermistor|\bntc\b/,'ntc'],[/hc-?12|433/,'hc12'],[/vibra|haptic/,'vibmotor']];
function offlineDesign(desc){const t=' '+desc.toLowerCase()+' ';
 const board=/pico\s*w|picow/.test(t)?'picow':/raspberry|\bpi 5\b|\brpi\b/.test(t)&&!/pico/.test(t)?'rpi5':/pico/.test(t)?'pico':/esp32[- ]?c3|\bc3\b|supermini/.test(t)?'esp32c3':/d1\s*mini|wemos|esp8266/.test(t)?'d1mini':/\bmega\b/.test(t)?'mega':/\buno\b|arduino uno/.test(t)?'uno':/nano esp32/.test(t)?'nanoesp32':/\bnano\b/.test(t)?'nano':/arduino/.test(t)?'uno':'esp32';
 let types=[];for(const[re,ty]of KW)if(re.test(t)&&!types.includes(ty))types.push(ty);if(!types.length)types=['led'];
 const B=BMAP[board];const parts=[{ref:'mcu',type:board,label:PD[board].en}],wires=[],gpio=[],notes=[];
 const dig=[...B.dig],pwm=[...B.pwm],adc=[...B.adc];const take=(arr,alt)=>arr.length?arr.shift():(alt&&alt.length?alt.shift():null);
 const W=(a,b,c)=>wires.push({from:a,to:b,color:c});const P=(ref,type,label,props)=>{parts.push({ref,type,label:label||PD[type].en,props})};
 if(board=='rpi5'){P('pwr','usb5v','USB-C 5V supply');W('pwr.+5V','mcu.USB-C VBUS','red');W('pwr.GND','mcu.USB-C GND','black')}else{P('pwr','usb5v','USB 5V (laptop)');W('pwr.USB plug','mcu.'+B.usb,'grey')}
 const vcc=need=>need==3?B.v3:B.v5;let n=0;const divider=(src,ref,pin)=>{P(ref+'ra','resistor','1k',{r:1000});P(ref+'rb','resistor','2.2k',{r:2200});W(src,ref+'ra.1','yellow');W(ref+'ra.2','mcu.'+pin,'yellow');W(ref+'ra.2',ref+'rb.1','yellow');W(ref+'rb.2','mcu.'+B.gnd,'black');notes.push(`${src.split('.')[0]}: a 1k/2.2k divider brings the 5 V signal down to a safe 3.4 V`)};
 const sig=(from,pin,mode)=>{W(from,'mcu.'+pin,['yellow','green','blue','orange','white','purple'][n++%6]);if(mode)gpio.push({pin:'mcu.'+pin,mode:mode,duty:.5})};
 for(const ty of types){const r=ty+(++n);
  if(ty=='led'){const g=take(dig,pwm);P(r,'led','LED',{color:'red'});P(r+'r','resistor','220R',{r:220});sig(r+'r.1',g,'high');W(r+'r.2',r+'.Anode +','orange');W(r+'.Cathode −','mcu.'+B.gnd,'black')}
  else if(ty=='buzzer'){const g=take(dig,pwm);P(r,'buzzer','Buzzer');sig(r+'.+',g,'high');W(r+'.−','mcu.'+B.gnd,'black')}
  else if(ty=='laser'){const g=take(dig,pwm);P(r,'laser','Laser KY-008');W(r+'.VCC','mcu.'+B.v5,'red');W(r+'.GND','mcu.'+B.gnd,'black');sig(r+'.S',g,'high')}
  else if(ty=='sg90'){const g=take(pwm,dig);P(r,'sg90','Servo');W(r+'.VCC 5V (red)','mcu.'+B.v5,'red');W(r+'.GND (brown)','mcu.'+B.gnd,'brown');sig(r+'.PWM (orange)',g,'pwm')}
  else if(['dht22','dht11'].includes(ty)){const g=take(dig);P(r,ty);W(r+'.VCC','mcu.'+B.v3,'red');W(r+'.GND','mcu.'+B.gnd,'black');sig(r+'.DATA',g,'in')}
  else if(['oled','bmp280','mpu6050','vl53l0x','sht3x','bme280','lcd1602','bh1750','max30102','ina219','adxl345','hmc5883l','pca9685'].includes(ty)){const d=PD[ty];const vp=d.pins.find(p=>/^(VCC|VIN)/.test(p.n)).n;P(r,ty);W(r+'.'+vp,'mcu.'+(ty=='lcd1602'?B.v5:B.v3),'red');W(r+'.GND','mcu.'+B.gnd,'black');W(r+'.SDA','mcu.'+B.sda,'green');W(r+'.SCL','mcu.'+B.scl,'orange');
   if(ty=='lcd1602'&&B.logic<5)notes.push('The LCD runs on 5 V; its I2C pull-ups go to 5 V too — use a level shifter on SDA/SCL for a 3.3 V board');
   if(ty=='pca9685'){W(r+'.V+ (pwr)','mcu.'+B.v5,'red');W(r+'.GND (pwr)','mcu.'+B.gnd,'black')}}
  else if(ty=='hcsr04'){const g1=take(dig),g2=take(dig);P(r,'hcsr04','HC-SR04');W(r+'.VCC','mcu.'+B.v5,'red');W(r+'.GND','mcu.'+B.gnd,'black');sig(r+'.TRIG',g1,'high');if(B.logic<5)divider(r+'.ECHO',r,g2);else sig(r+'.ECHO',g2,'in')}
  else if(ty=='pir'||ty=='irobs'){const g=take(dig);P(r,ty);W(r+'.VCC','mcu.'+B.v5,'red');W(r+'.GND','mcu.'+B.gnd,'black');sig(r+'.OUT',g,'in')}
  else if(ty=='hall'){const g=take(dig);P(r,'hall','Hall sensor');W(r+'.VCC','mcu.'+B.v3,'red');W(r+'.GND','mcu.'+B.gnd,'black');sig(r+'.S',g,'in')}
  else if(ty=='ky040'){P(r,'ky040','Rotary encoder');W(r+'.+','mcu.'+B.v3,'red');W(r+'.GND','mcu.'+B.gnd,'black');['CLK','DT','SW'].forEach(x=>{const g=take(dig);if(g)sig(r+'.'+x,g,'in')})}
  else if(['soil','rain'].includes(ty)){P(r,ty);W(r+'.VCC','mcu.'+B.v3,'red');W(r+'.GND','mcu.'+B.gnd,'black');const a=take(adc);if(a)sig(r+'.AO',a,'in');else sig(r+'.DO',take(dig),'in')}
  else if(['mq2','mq135'].includes(ty)){P(r,ty);W(r+'.VCC','mcu.'+B.v5,'red');W(r+'.GND','mcu.'+B.gnd,'black');const a=take(adc);if(a){if(B.logic<5)divider(r+'.AO',r,a);else sig(r+'.AO',a,'in')}else{const g=take(dig);if(B.logic<5)divider(r+'.DO',r,g);else sig(r+'.DO',g,'in')}}
  else if(ty=='ldr'||ty=='ntc'){const a=take(adc);if(!a){notes.push('This board has no analog input — use a digital sensor module instead');continue}P(r,ty,ty=='ntc'?'NTC 10k':'LDR');P(r+'r','resistor','10k',{r:10000});W(r+(ty=='ntc'?'.1':'.Leg 1'),'mcu.'+B.v3,'red');W(r+(ty=='ntc'?'.2':'.Leg 2'),r+'r.1','yellow');W(r+'r.2','mcu.'+B.gnd,'black');sig(r+'r.1',a,'in')}
  else if(ty=='relay'){const g=take(dig);P(r,'relay','Relay');W(r+'.VCC','mcu.'+B.v5,'red');W(r+'.GND','mcu.'+B.gnd,'black');sig(r+'.IN',g,'high');notes.push('The relay switches the pump/lamp through COM and NO. Keep mains wiring insulated and away from the board.')}
  else if(ty=='gps'||ty=='hc05'||ty=='hc12'){const g1=take(dig),g2=take(dig);P(r,ty);W(r+'.VCC','mcu.'+(ty=='hc12'?B.v3:B.v5),'red');W(r+'.GND','mcu.'+B.gnd,'black');sig(r+(ty=='gps'?'.TX':'.TXD'),g1,'in');sig(r+(ty=='gps'?'.RX':'.RXD'),g2,'high')}
  else if(ty=='rc522'){P(r,'rc522','RFID');W(r+'.3.3V','mcu.'+B.v3,'red');W(r+'.GND','mcu.'+B.gnd,'black');['SDA','SCK','MOSI','MISO','RST'].forEach(x=>{const g=take(dig);if(g)sig(r+'.'+x,g,x=='MISO'?'in':'high')})}
  else if(ty=='lora'){P(r,'lora','LoRa');W(r+'.3V3','mcu.'+B.v3,'red');W(r+'.GND','mcu.'+B.gnd,'black');['SCK','MOSI','MISO','NSS','RST','DIO0'].forEach(x=>{const g=take(dig);if(g)sig(r+'.'+x,g,['MISO','DIO0'].includes(x)?'in':'high')})}
  else if(ty=='ws2812'){const g=take(dig);P(r,'ws2812','LED strip');W(r+'.5V','mcu.'+B.v5,'red');W(r+'.GND','mcu.'+B.gnd,'black');sig(r+'.DIN',g,'high')}
  else if(ty=='button'){const g=take(dig);P(r,'button','Button');sig(r+'.A',g,'in');W(r+'.B','mcu.'+B.gnd,'black');notes.push('Read the button with INPUT_PULLUP: pressed = LOW')}
  else if(ty=='vibmotor'){const g=take(dig,pwm);P(r,'vibmotor','Vib motor');P(r+'q','npn','2N2222');P(r+'r','resistor','1k',{r:1000});sig(r+'r.1',g,'high');W(r+'r.2',r+'q.B','yellow');W(r+'q.E','mcu.'+B.gnd,'black');W(r+'.+ (red)','mcu.'+B.v3,'red');W(r+'.− (blue)',r+'q.C','blue')}
  else if(ty=='a4988'){P('drv','a4988','A4988');P('mot','nema17','NEMA 17');P('sup','bench','12V supply',{v:12,ilim:3});
   W('drv.VDD','mcu.'+B.v3,'red');W('drv.GND','mcu.'+B.gnd,'black');W('drv.RST','drv.SLP','white');
   W('sup.+','drv.VMOT','red');W('sup.−','drv.GND (mot)','black');
   W('drv.1A','mot.1A','green');W('drv.1B','mot.1B','blue');W('drv.2A','mot.2A','orange');W('drv.2B','mot.2B','purple');
   const gs=take(dig),gd=take(dig);if(gs)sig('drv.STEP',gs,'high');if(gd)sig('drv.DIR',gd,'high');
   notes.push('A4988: add a 100 µF capacitor across VMOT and GND (mot) on real hardware.')}
  else if(ty=='tb6612fng'){P('drv','tb6612fng','TB6612FNG');P('bat','lipo','Motor LiPo');P('ml','dcmotor','Left motor');P('mr','dcmotor','Right motor');
   W('drv.VCC','mcu.'+B.v3,'red');W('drv.GND','mcu.'+B.gnd,'black');W('bat.+ (red)','drv.VM','red');W('bat.− (black)','drv.GND','black');
   W('drv.AO1','ml.M+','blue');W('drv.AO2','ml.M−','blue');W('drv.BO1','mr.M+','blue');W('drv.BO2','mr.M−','blue');
   ['STBY','AIN1','AIN2','BIN1','BIN2'].forEach((x,k)=>{const g=take(dig);if(g)sig('drv.'+x,g,k%2?'low':'high')})}
  else if(ty=='l298n'){P('drv','l298n','Motor driver');P('bat','lipo','Motor battery');P('ml','dcmotor','Left motor');P('mr','dcmotor','Right motor');W('bat.+ (red)','drv.12V','red');W('bat.− (black)','drv.GND','black');W('drv.GND','mcu.'+B.gnd,'black');
   W('drv.OUT1','ml.M+','blue');W('drv.OUT2','ml.M−','blue');W('drv.OUT3','mr.M+','blue');W('drv.OUT4','mr.M−','blue');['IN1','IN2','IN3','IN4'].forEach((x,k)=>{const g=take(dig);if(g)sig('drv.'+x,g,k%2?'low':'high')})}
 }
 const nm=types.map(x=>PD[x].en).join(', ');
 return{title:`${PD[board].en} + ${nm}`,summary:`A ${PD[board].en} powered from USB reads/controls: ${nm}. Each part is wired to a safe supply pin, shares GND with the board, and uses its own GPIO pin.`,parts,wires,gpio,notes,code:''};
}

/* =====================================================================
   AI providers — so future students can use the assistant anywhere:
   • inside Claude: the built-in Claude (no key)
   • on their own website (e.g. GitHub Pages): their own free key for
     Google Gemini or OpenRouter, kept only in their browser
   • otherwise: the rule-based designer
   ===================================================================== */
const IN_CLAUDE=!!window.claude;
const PROV={kind:'auto',gemini:{key:'',model:'gemini-flash-latest'},openrouter:{key:'',model:''}};
try{Object.assign(PROV,JSON.parse(localStorage.getItem('cc2_ai')||'{}'))}catch(e){}
function saveProv(){try{localStorage.setItem('cc2_ai',JSON.stringify(PROV))}catch(e){}}
function aiMode(){const k=PROV.kind;if(k=='rules')return'rules';
 if((k=='auto'||k=='claude')&&AI.sample)return'claude';
 if(!IN_CLAUDE){if((k=='auto'||k=='gemini')&&PROV.gemini.key)return'gemini';if((k=='auto'||k=='openrouter')&&PROV.openrouter.key&&PROV.openrouter.model)return'openrouter'}
 return'rules'}
const b64=blob=>new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(String(r.result).split(',')[1]);r.onerror=rej;r.readAsDataURL(blob)});
async function aiText(prompt,o={}){const mode=aiMode();
 if(mode=='claude'){const r=await AI.sample(prompt,{signal:o.signal,cache:false,onText:o.onText,images:o.images&&o.images.length?o.images:undefined});return r.text}
 if(mode=='gemini'){const parts=[{text:prompt}];for(const im of o.images||[])parts.push({inline_data:{mime_type:im.type||'image/jpeg',data:await b64(im)}});
  const res=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(PROV.gemini.model||'gemini-flash-latest')}:generateContent?key=${encodeURIComponent(PROV.gemini.key)}`,{method:'POST',signal:o.signal,headers:{'Content-Type':'application/json'},body:JSON.stringify({contents:[{role:'user',parts}],generationConfig:o.json?{responseMimeType:'application/json'}:{}})});
  const j=await res.json().catch(()=>({}));if(!res.ok)throw{code:'provider',message:(j.error&&j.error.message)||('Gemini error '+res.status)};
  const t=((j.candidates||[])[0]?.content?.parts||[]).map(p=>p.text||'').join('');if(!t)throw{code:'empty_completion',message:'Gemini returned no text'};o.onText&&o.onText({text:t});return t}
 if(mode=='openrouter'){const content=[{type:'text',text:prompt}];for(const im of o.images||[])content.push({type:'image_url',image_url:{url:`data:${im.type||'image/jpeg'};base64,${await b64(im)}`}});
  const res=await fetch('https://openrouter.ai/api/v1/chat/completions',{method:'POST',signal:o.signal,headers:{'Content-Type':'application/json','Authorization':'Bearer '+PROV.openrouter.key,'X-Title':'CircuitCraft'},body:JSON.stringify({model:PROV.openrouter.model,messages:[{role:'user',content:o.images&&o.images.length?content:prompt}]})});
  const j=await res.json().catch(()=>({}));if(!res.ok)throw{code:'provider',message:(j.error&&j.error.message)||('OpenRouter error '+res.status)};
  const t=(j.choices||[])[0]?.message?.content||'';if(!t)throw{code:'empty_completion',message:'OpenRouter returned no text'};o.onText&&o.onText({text:t});return t}
 throw{code:'no_ai',message:'No AI available'}}
function parseJSONloose(t){t=String(t||'').trim();try{return JSON.parse(t)}catch(e){}const f=t.match(/```(?:json)?\s*([\s\S]*?)```/);if(f){try{return JSON.parse(f[1])}catch(e){}}const a=t.indexOf('{'),b=t.lastIndexOf('}');if(a>=0&&b>a){try{return JSON.parse(t.slice(a,b+1))}catch(e){}}throw{code:'invalid_json',message:'The answer was not valid JSON',text:t}}
async function aiJSON(prompt,o={}){if(aiMode()=='claude'&&!(o.images&&o.images.length))return AI.sample.json(prompt,{signal:o.signal,cache:false,onText:o.onText});return parseJSONloose(await aiText(prompt,Object.assign({},o,{json:true})))}

/* ---------- part from a photo ---------- */
function photoPrompt(hint){return`You are helping a student add an electronics part to CircuitCraft, a circuit simulator, from a photo they took.${hint?` The student says it is: "${hint}".`:''}
Identify the part. Read the pin labels printed on the board if you can; otherwise use the standard pinout for this kind of module. For each pin say which edge of the part it sits on in the photo (left, right, top or bottom), in order along that edge.
Reply with only one JSON object, no other text:
{"name":"short part name, e.g. HC-SR501 PIR sensor","category":"mcu|sensor|act|power|display|comm|passive","description":"one sentence on what it does","pins":[{"name":"VCC","side":"bottom"},{"name":"OUT","side":"bottom"},{"name":"GND","side":"bottom"}],"power":{"vcc":"the supply pin name, or empty if none","gnd":"the ground pin name, or empty","min":3.3,"max":5.5,"abs":6,"mA":20},"specs":[["Voltage","3.3–5 V"],["Interface","digital"]],"search":"words to search for it in a shop","price_omr":1.0}
If the photo does not show an electronics part, reply {"error":"what you see instead"}.`}
function buildCustomDef(info,img,aspect){const sides={left:[],right:[],top:[],bottom:[]};
 (info.pins||[]).slice(0,48).forEach(p=>{const s=String(p.side||'bottom').toLowerCase();(sides[s]||sides.bottom).push(String(p.name||'pin').slice(0,24))});
 let w=120,h=Math.round(120/Math.max(.4,Math.min(2.5,aspect||1)));if(h>150){h=150;w=Math.round(150*aspect)}
 w=Math.max(w,(Math.max(sides.top.length,sides.bottom.length)+1)*12);h=Math.max(h,(Math.max(sides.left.length,sides.right.length)+1)*12);w=Math.round(w/10)*10;h=Math.round(h/10)*10;
 const pins=[];const place=(arr,f)=>arr.forEach((n,k)=>{const t=(k+1)/(arr.length+1);pins.push(Object.assign({n},f(t)))});
 place(sides.left,t=>({x:0,y:Math.round(h*t),s:'l'}));place(sides.right,t=>({x:w,y:Math.round(h*t),s:'r'}));place(sides.top,t=>({x:Math.round(w*t),y:0,s:'t'}));place(sides.bottom,t=>({x:Math.round(w*t),y:h,s:'b'}));
 const nm=String(info.name||'My part').slice(0,40),cat=CATS[info.category]&&info.category!='custom'?info.category:'sensor';
 const pw=info.power||{};
 return{id:'c'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),cat:'custom',realCat:cat,en:nm,ar:nm,w,h,shape:'photo',img,c:'#555555',pins,
  sp:(Array.isArray(info.specs)?info.specs:[]).slice(0,8).map(x=>[String(x[0]||'').slice(0,30),String(x[1]||'').slice(0,80)]),
  d:[String(info.description||'Part added from a photo.').slice(0,200),String(info.description||'قطعة مضافة من صورة.').slice(0,200)],
  ds:'https://www.alldatasheet.com/view.jsp?Searchword='+encodeURIComponent(nm),p:Math.max(0,+info.price_omr||0),q:String(info.search||nm).slice(0,60),
  pwr:pw.vcc&&pw.gnd?{vcc:String(pw.vcc),gnd:String(pw.gnd),min:+pw.min||3,max:+pw.max||5.5,abs:+pw.abs||((+pw.max||5.5)+.5),mA:+pw.mA||20}:null,custom:1}}
