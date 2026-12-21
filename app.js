"use strict";
{
/* ================= extra UI text ================= */
Object.assign(T.en,{make:'Make',makeTab:'Make',design:'Design',simulate:'Simulate',assistant:'Assistant',addPart:'Add part',details:'Details',simTab:'Simulate',aiTab:'Assistant',
 hintIdle:'Tap “Add part”, drag parts to move them, then tap a pin and another pin to wire them',hintSim:'Simulating — tap a pin to measure it, tap a button to press it',
 menuExample:'Load CPSAR example',menuNew:'New blank circuit',menuSvg:'Export picture (SVG)',menuPng:'Export picture (PNG)',menuSave:'Save circuit file',menuOpen:'Open circuit file',menuLang:'العربية',wireShape:'Wire shape',wireColor:'Wire colour',
 run:'Running',stopped:'Stopped',reset:'Repair burnt parts',showV:'Show voltages on wires',problems:'Problems',noProblems:'No problems found — everything is within its ratings.',
 power:'Power sources',controls:'Board pins (GPIO)',inputs:'Buttons and knobs',environment:'Surroundings (what sensors feel)',solved:'Solved',nodes:'nets',
 temp:'Temperature',hum:'Humidity',dist:'Distance',light:'Light',motion:'Motion',gas:'Gas level',soil:'Soil moisture',rain:'Rain',sun:'Sunlight',batt:'Battery charge',
 mIn:'Input',mLow:'LOW',mHigh:'HIGH',mPwm:'PWM',angle:'angle',throttle:'throttle',duty:'duty',press:'Press',release:'Release',
 elec:'Electrical',status:'Status',supply:'Supply',current:'Current',props:'Settings',value:'Value',color:'Colour',knob:'Knob',voltage:'Voltage',ilim:'Current limit',cap:'Capacity',vout:'Output voltage',
 st_ok:'Working',st_off:'Off',st_warn:'Warning',st_err:'Problem',st_burnt:'Burnt',
 aiIntro:'Describe your project and the assistant designs the full circuit — parts, wiring and a starter sketch — then the simulator checks it. Or ask it to check the circuit on the canvas.',
 aiClaude:'Uses Claude through this page: no API key needed. Each request uses your own Claude usage.',aiOffline:'Claude is not available in this view, so the built-in designer (rules, no AI) is used. It handles common sensors, LEDs, servos and motors.',
 aiPh:'e.g. Smart plant watering with ESP32: soil sensor, pump relay, OLED screen',modify:'Change the circuit on the canvas instead of starting over',designBtn:'Design circuit',reviewBtn:'Check my circuit',stopBtn:'Stop',
 thinking:'Thinking… (this can take up to a minute)',copy:'Copy',copied:'Copied',skipped:'Skipped (could not match)',applied:'Circuit placed on the canvas. Switching to Simulate…',
 askPh:'Question about your circuit (optional)',sketch:'Starter code',notes:'Notes',aiErr:'The assistant could not answer',denied:'Claude access was declined for this page, so the built-in designer is used.',rate:'Too many requests — wait a minute and try again.',offlineBtn:'Use built-in designer',
 ex1:'Smart plant watering with ESP32',ex2:'Obstacle-avoiding robot car with Arduino',ex3:'Weather station with OLED',ex4:'Motion alarm with buzzer and LED',ex5:'Servo door lock with button',
 loaded:'CPSAR circuit loaded',priceNote2:'Prices in Omani rials (OMR). Without ≈: Oasis Tech Oman listing (Dec 2026). ≈ = estimate.',from:'From',to:'To'});
Object.assign(T.ar,{make:'تصنيع',makeTab:'تصنيع',design:'تصميم',simulate:'محاكاة',assistant:'المساعد',addPart:'إضافة قطعة',details:'التفاصيل',simTab:'المحاكاة',aiTab:'المساعد',
 hintIdle:'اضغط "إضافة قطعة"، اسحب القطع لتحريكها، ثم اضغط طرفاً وطرفاً آخر للتوصيل',hintSim:'المحاكاة تعمل — اضغط طرفاً لقياسه، واضغط الزر لتشغيله',
 menuExample:'تحميل مثال CPSAR',menuNew:'دائرة جديدة فارغة',menuSvg:'تصدير صورة (SVG)',menuPng:'تصدير صورة (PNG)',menuSave:'حفظ ملف الدائرة',menuOpen:'فتح ملف دائرة',menuLang:'English',wireShape:'شكل الأسلاك',wireColor:'لون السلك',
 run:'تعمل',stopped:'متوقفة',reset:'إصلاح القطع المحترقة',showV:'إظهار الجهد على الأسلاك',problems:'المشاكل',noProblems:'لا توجد مشاكل — كل القطع ضمن حدودها.',
 power:'مصادر الطاقة',controls:'أطراف اللوحة (GPIO)',inputs:'الأزرار والمقابض',environment:'البيئة المحيطة (ما تستشعره الحساسات)',solved:'تم الحل',nodes:'عقدة',
 temp:'الحرارة',hum:'الرطوبة',dist:'المسافة',light:'الضوء',motion:'حركة',gas:'نسبة الغاز',soil:'رطوبة التربة',rain:'مطر',sun:'ضوء الشمس',batt:'شحن البطارية',
 mIn:'إدخال',mLow:'منخفض',mHigh:'مرتفع',mPwm:'PWM',angle:'الزاوية',throttle:'الدفع',duty:'النسبة',press:'اضغط',release:'أفلت',
 elec:'الكهرباء',status:'الحالة',supply:'التغذية',current:'التيار',props:'الإعدادات',value:'القيمة',color:'اللون',knob:'المقبض',voltage:'الجهد',ilim:'حد التيار',cap:'السعة',vout:'جهد الخرج',
 st_ok:'تعمل',st_off:'مطفأة',st_warn:'تحذير',st_err:'مشكلة',st_burnt:'محترقة',
 aiIntro:'صف مشروعك وسيصمم المساعد الدائرة كاملة — القطع والتوصيلات وكوداً مبدئياً — ثم يفحصها المحاكي. أو اطلب منه فحص الدائرة الموجودة.',
 aiClaude:'يستخدم Claude من داخل الصفحة: لا حاجة لمفتاح API. كل طلب يستهلك من استخدامك في Claude.',aiOffline:'Claude غير متاح هنا، لذلك يُستخدم المصمم المدمج (قواعد بدون ذكاء اصطناعي) للحساسات والإضاءة والمحركات الشائعة.',
 aiPh:'مثال: ري ذكي للنباتات بـ ESP32: حساس تربة، ريليه مضخة، شاشة OLED',modify:'عدّل الدائرة الحالية بدلاً من البدء من جديد',designBtn:'صمم الدائرة',reviewBtn:'افحص دائرتي',stopBtn:'إيقاف',
 thinking:'يفكر… (قد يستغرق حتى دقيقة)',copy:'نسخ',copied:'تم النسخ',skipped:'تم تجاوزه (لم يتطابق)',applied:'تم وضع الدائرة. جارٍ التبديل إلى المحاكاة…',
 askPh:'سؤال عن دائرتك (اختياري)',sketch:'الكود المبدئي',notes:'ملاحظات',aiErr:'تعذر على المساعد الإجابة',denied:'تم رفض وصول Claude لهذه الصفحة، لذلك يُستخدم المصمم المدمج.',rate:'طلبات كثيرة — انتظر دقيقة ثم حاول.',offlineBtn:'استخدم المصمم المدمج',
 ex1:'ري ذكي للنباتات بـ ESP32',ex2:'سيارة روبوت تتجنب العوائق بأردوينو',ex3:'محطة طقس مع شاشة OLED',ex4:'إنذار حركة مع جرس وLED',ex5:'قفل باب بسيرفو وزر',
 loaded:'تم تحميل دائرة CPSAR',priceNote2:'الأسعار بالريال العماني. بدون ≈: من متجر Oasis Tech Oman (ديسمبر 2026). ≈ = تقديري.',from:'من',to:'إلى'});
const $=id=>document.getElementById(id);
const ICON={make:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8" cy="9" r="1.5"/><circle cx="16" cy="15" r="1.5"/><path d="M9.5 9H13l1.5 6H16M8 10.5V15h4"/>',lib:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',insp:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',sim:'<path d="M13 2 3 14h9l-1 8 10-12h-9z"/>',ai:'<path d="M12 3l1.8 4.6L18.5 9l-4.7 1.6L12 15l-1.8-4.4L5.5 9l4.7-1.4z"/>',bom:'<circle cx="12" cy="12" r="9"/><path d="M15 9.5c-.5-1-1.6-1.5-3-1.5-1.7 0-3 .9-3 2s1.3 1.7 3 2 3 .9 3 2-1.3 2-3 2c-1.4 0-2.5-.5-3-1.5M12 6v2M12 16v2"/>',conn:'<path d="M9 7V3M15 7V3M7 7h10v4a5 5 0 0 1-10 0zM12 16v5"/>'};
const TABS=[['lib','library'],['insp','details'],['sim','simTab'],['make','makeTab'],['code','codeTab'],['ai','aiTab'],['bom','bom'],['conn','connections']];
ICON.code='<path d="m8 8-5 4 5 4M16 8l5 4-5 4M14 4l-4 16"/>';

/* ================= state ================= */
window.st={parts:[],wires:[]};window.uidN=1;window.sel=null;window.pending=null;let ptrW=null,curWire='red',probe=null,probe2=null,probeArm=0,marquee=null,clipBuf=null;
window.view={tx:40,ty:40,s:1};const hist=[];
const fut=[];window.snap=()=>{hist.push(JSON.stringify(st));if(hist.length>60)hist.shift();fut.length=0};
function selIds(){if(!sel)return[];if(sel.ps&&sel.ps.length)return sel.ps;return sel.p!=null?[sel.p]:[]}
function redo(){if(!fut.length)return;hist.push(JSON.stringify(st));st=JSON.parse(fut.pop());sel=null;pending=null;uidN=nextUid();changed();toast(LANG=='ar'?'إعادة':'Redo')}
function undo(){if(!hist.length)return;fut.push(JSON.stringify(st));st=JSON.parse(hist.pop());sel=null;pending=null;uidN=nextUid();changed()}
const nextUid=()=>Math.max(1,...st.parts.map(p=>p.uid+1),...st.wires.map(w=>(+String(w.id).replace(/\D/g,'')||0)+1));
function save(){try{localStorage.setItem('cc2_state',JSON.stringify({st,style:TH.id,lang:LANG,wire:curWire,route:ROUTE,env:SIM.env,ctl:SIM.ctl}))}catch(e){}}
function toast(t,ms){const e=$('toast');e.textContent=t;e.style.display='block';clearTimeout(e._t);e._t=setTimeout(()=>e.style.display='none',ms||2200)}

/* ================= rendering ================= */
const svg=$('svg');
let jigU=null,jigT=0;
function updateTools(){const bu=$('bUndo'),br=$('bRedo'),bs=$('bSchem'),zp=$('zPct');
 if(bu)bu.disabled=!hist.length;if(br)br.disabled=!fut.length;
 if(bs)bs.classList.toggle('active',TH.id=='schem');
 if(zp)zp.textContent=Math.round((view.s||1)*100)+'%'}
function updateSelBar(){const sb=$('selbar');if(!sb)return;const ar=LANG=='ar';
 if(PCB.on){sb.classList.remove('on');return}
 if(sel&&sel.w&&!SIM.on){const w=st.wires.find(x=>x.id==sel.w);if(!w){sb.classList.remove('on');return}
  sb.innerHTML=`<span class="sblbl">${t('wire')}</span>${WIRES.map(c=>`<button class="sw ${w.c==c[0]?'on':''}" title="${wName(c[0])}" data-sbwc="${c[0]}" style="background:${c[1]}"></button>`).join('')}<button class="btn sm" data-sba="bend">+ ${ar?'ثنية':'Bend'}</button>${w.pts&&w.pts.length?`<button class="btn sm" data-sba="clrbend">${ar?'مسح الثنيات':'Clear'}</button>`:''}<button class="btn sm" data-sba="del">🗑</button>`;
  sb.classList.add('on');
  sb.querySelectorAll('[data-sbwc]').forEach(b=>b.onclick=()=>{snap();w.c=b.dataset.sbwc;curWire=w.c;syncWire();changed()});
  sb.querySelector('[data-sba=bend]').onclick=()=>addWireBend(w.id);
  const cb=sb.querySelector('[data-sba=clrbend]');if(cb)cb.onclick=()=>{snap();delete w.pts;changed()};
  sb.querySelector('[data-sba=del]').onclick=delSel;return}
 const ids=selIds();if(ids.length&&!SIM.on){const p=st.parts.find(q=>q.uid==ids[0]);const lbl=ids.length>1?`${ids.length} ${ar?'قطع':'parts'}`:(p?p.label:'');
  let extra='';if(ids.length===1&&p){if(p.type=='resistor')extra=`<select class="txt" data-sbr="1" style="width:auto;padding:2px 6px;font-size:12px;min-height:30px">${RVALS.map(v=>`<option value="${v}" ${v==(p.props&&p.props.r)?'selected':''}>${fmtR(v)}</option>`).join('')}</select>`;
   if(p.type=='led')extra=`<select class="txt" data-sbc="1" style="width:auto;padding:2px 6px;font-size:12px;min-height:30px">${Object.keys(LEDC).map(c=>`<option ${c==(p.props&&p.props.color)?'selected':''}>${c}</option>`).join('')}</select>`}
  sb.innerHTML=`<span class="sblbl">${esc(lbl)}</span>${extra}<button class="btn sm" data-sba="rot" title="R">⟳</button><button class="btn sm" data-sba="dup" title="Ctrl+D">⧉</button><button class="btn sm" data-sba="copy" title="Ctrl+C">📋</button><button class="btn sm" data-sba="del" title="Del">🗑</button>`;
  sb.classList.add('on');
  const sbr=sb.querySelector('[data-sbr]');if(sbr)sbr.onchange=()=>{snap();p.props.r=+sbr.value;changed()};
  const sbc=sb.querySelector('[data-sbc]');if(sbc)sbc.onchange=()=>{snap();p.props.color=sbc.value;changed()};
  sb.querySelector('[data-sba=rot]').onclick=rotSel;sb.querySelector('[data-sba=dup]').onclick=dupSel;sb.querySelector('[data-sba=copy]').onclick=copySel;sb.querySelector('[data-sba=del]').onclick=delSel;return}
 sb.classList.remove('on')}
function render(){if(PCB.on){D3ON=false;if(!PCB.res)PCB.res=syncPCB(st);if(PCB.showPaths&&PCB.cfg.method=='cnc'&&!PCB.res.paths)try{gcodeIsolation(PCB.res)}catch(e){}svg.innerHTML=pcbScene(PCB.res,{view});hint();pill();updateTools();updateSelBar();return}document.body.classList.toggle('fidget',!!TH.fidget);const NH=netHi();svg.innerHTML=scene(st,TH,{pid:'m',interactive:1,jig:jigU,hiW:NH.w,hiK:NH.k,view,sel,marquee,pending:SIM.on?null:pending,ptr:ptrW,sim:SIM.on?SIM.res:null,probe:SIM.on?probe:null,probe2:SIM.on?probe2:null});hint();pill();updateTools();updateSelBar()}
let hintT=0,hintLast='';function hint(){const h=$('hint');const txt=PCB.on?(LANG=='ar'?'اسحب القطع لإعادة الترتيب · انقر مساراً لإبراز الشبكة':'Drag footprints to arrange · click a trace to highlight its net'):SIM.on?(probeArm===2?(LANG=='ar'?'اضغط طرفاً لتثبيت مسبار CH2':'Tap a pin to attach probe CH2'):t('hintSim')):pending?t('hintPend'):t('hintIdle');h.classList.toggle('act',(!!pending&&!SIM.on)||probeArm===2);if(txt!==hintLast){hintLast=txt;h.textContent=txt;h.style.opacity='1';clearTimeout(hintT);if(!pending&&!probeArm)hintT=setTimeout(()=>h.style.opacity='0',7000)}}
function pill(){const p=$('simpill');p.style.display=SIM.on?'flex':'none';if(!SIM.on||!SIM.res)return;const ws=SIM.res.warn.filter(w=>w.lvl=='err'||w.lvl=='warn'),bad=Object.keys(SIM.dmg).length+SIM.res.warn.filter(w=>w.lvl=='err').length;
 p.className=bad?'bad':ws.length?'mid':'';$('simtxt').textContent=ws.length||bad?`${t('simulate')} · ${ws.length} ${t('problems').toLowerCase()}`:`${t('simulate')} · OK`}
let actx=null;function pop(f=520){if(!TH.fidget)return;try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();const o=actx.createOscillator(),g=actx.createGain(),t=actx.currentTime;o.type='sine';o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*2.2,t+.08);g.gain.setValueAtTime(.06,t);g.gain.exponentialRampToValueAtTime(.0001,t+.16);o.connect(g).connect(actx.destination);o.start(t);o.stop(t+.17)}catch(e){}}
function jiggle(uid){if(!TH.fidget)return;jigU=uid;clearTimeout(jigT);jigT=setTimeout(()=>{jigU=null},650);render();pop(420+Math.random()*300);if(navigator.vibrate)try{navigator.vibrate(12)}catch(e){}}
function confetti(){const s=$('stage'),cols=['#f472b6','#a78bfa','#38bdf8','#facc15','#34d399','#fb923c'];for(let i=0;i<46;i++){const c=document.createElement('i');c.className='cf';c.style.left=(20+Math.random()*60)+'%';c.style.background=cols[i%cols.length];c.style.setProperty('--dx',(Math.random()*260-130)+'px');c.style.setProperty('--r',(Math.random()*720-360)+'deg');c.style.animationDelay=(Math.random()*.25)+'s';s.appendChild(c);setTimeout(()=>c.remove(),1900)}}
function shake(){const s=$('stage');s.classList.remove('shake');void s.offsetWidth;s.classList.add('shake')}
let fidOk=null,fidDmg=0;function fidgetAfterSim(){if(!TH.fidget||!SIM.res)return;const nd=Object.keys(SIM.dmg).length,ok=nd==0&&!SIM.res.warn.some(w=>w.lvl=='err'||w.lvl=='warn');if(nd>fidDmg){shake();pop(140)}else if(ok&&fidOk===false||ok&&fidOk===null){confetti();pop(660);setTimeout(()=>pop(880),120)}fidOk=ok;fidDmg=nd}
/* ---- pro-tool features: net highlight, ERC v2, dual-channel scope, multimeter, netlist ---- */
function netHi(){const r={w:null,k:null};let key=null;
 if(sel&&sel.w){const w=st.wires.find(x=>x.id==sel.w);if(w)key=w.a.p+':'+w.a.i}else if(probe)key=probe;
 if(!key)return r;try{const N=netlist(st),kk=N.kinds[key]?key+'#V':key,n=N.nodeOf.get(kk);if(n==null)return r;
  r.k=new Set(N.members[n].map(m=>m.replace(/#[VG]$/,'')));r.w=new Set(st.wires.filter(w=>{const a=w.a.p+':'+w.a.i;return N.nodeOf.get(N.kinds[a]?a+'#V':a)==n}).map(w=>w.id))}catch(e){}return r}
const PWR=/^(VCC|VIN|VDD|5V|\+5V|3V3|3\.3V|V\+|\+|VBAT|BAT\+|DC\+|IN\+|VBUS)$/i,GNDN=/^(GND|V-|V−|−|-|BAT-|DC-|IN-)$/i;
const I2C_ADDR={oled:'0x3C',lcd1602:'0x27',sht3x:'0x44',vl53l0x:'0x29',mpu6050:'0x68',ds3231:'0x68',bmp280:'0x76',bme280:'0x76',bno055:'0x28',bh1750:'0x23',max30102:'0x57',ina219:'0x40',pca9685:'0x40',adxl345:'0x53',hmc5883l:'0x1E'};
function checkDesign(){const out=[];if(!st.parts.length)return out;let N;try{N=netlist(st)}catch(e){return out}
 const nm=p=>p.label||PD[p.type].en,ar=LANG=='ar';
 const pByU=new Map(st.parts.map(p=>[p.uid,p]));
 const nodeOfPin=(u,i)=>{const k=u+':'+i;return N.nodeOf.get(N.kinds[k]?k+'#V':k)};
 const nodeInfo=m=>{let has5v=false,has3v=false,hasGnd=false,gpio5=[],gpio3=[],res=0;
  for(const raw of m){const k=raw.replace(/#[VG]$/,''),[u,i]=k.split(':').map(Number),p=pByU.get(u);if(!p)continue;const pn=PD[p.type].pins[i].n,tk=tok(pn);
   if(/^(5V|\+5V|VBUS)$/i.test(tk)||p.type=='usb5v'&&tk=='+5V'||(['esp32','esp8266'].includes(p.type)&&tk=='VIN')||(p.type=='lm7805'&&/OUT/i.test(pn))||(p.type=='bench'&&+(p.props&&p.props.v!=null?p.props.v:12)>=4.5))has5v=true;
   if(/^(3V3|3\.3V|3V3\(OUT\))$/i.test(tk))has3v=true;
   if(GNDN.test(tk)||raw.endsWith('#G'))hasGnd=true;
   if(p.type=='resistor'||p.type=='pca9685')res++;
   const B=BOARDS[p.type];if(B&&B.gpio.test(tk)){if(B.logic>=4.5)gpio5.push(p);else gpio3.push(p)}}
  return{has5v,has3v,hasGnd,gpio5,gpio3,res}};
 for(const p of st.parts){const d=PD[p.type];if(!d||d.shape=='breadboard')continue;const keys=d.pins.map((_,i)=>p.uid+':'+i),wired=keys.filter(k=>N.wired.has(k));
  if(!wired.length){out.push({lvl:'warn',uid:p.uid,txt:ar?`${nm(p)}: غير موصول بأي شيء.`:`${nm(p)} isn't connected to anything.`});continue}
  if(BOARDS[p.type]||['usb5v','bench'].includes(p.type)||['battery','supply','panel'].includes(d.shape))continue;
  const g=d.pins.map((q,i)=>[q,i]).filter(([q])=>GNDN.test(q.n)),v=d.pins.map((q,i)=>[q,i]).filter(([q])=>PWR.test(q.n));
  if(g.length&&!g.some(([q,i])=>N.wired.has(p.uid+':'+i)))out.push({lvl:'err',uid:p.uid,txt:ar?`${nm(p)}: طرف GND غير موصول — لن يعمل.`:`${nm(p)}: its GND pin isn't connected, so it can't work.`});
  if(v.length&&!v.some(([q,i])=>N.wired.has(p.uid+':'+i)))out.push({lvl:'err',uid:p.uid,txt:ar?`${nm(p)}: طرف التغذية (${v[0][0].n}) غير موصول.`:`${nm(p)}: its power pin (${v[0][0].n}) isn't connected.`});
  // LED without series resistor
  if(p.type=='led'||p.type=='rgbled'){const ai=d.pins.findIndex(q=>/^(Anode|R|G|B)/.test(q.n)),ki=d.pins.findIndex(q=>/^(Cathode|GND)/.test(q.n));
   if(ai>=0&&ki>=0){const na=nodeOfPin(p.uid,ai),nk=nodeOfPin(p.uid,ki);
    if(na!=null&&nk!=null){const ma=nodeInfo(N.members[na]),mk=nodeInfo(N.members[nk]);
     if((ma.has5v||ma.has3v||ma.gpio5.length||ma.gpio3.length)&&mk.hasGnd&&!ma.res&&!mk.res)
      out.push({lvl:'err',uid:p.uid,txt:ar?`${nm(p)}: لا توجد مقاومة على التوالي — سيحترق LED (أضف 220–330 Ω).`:`${nm(p)}: no series resistor detected — the LED can burn out. Add a 220–330 Ω resistor.`})}}}
  // Direct motor on GPIO
  if(['dcmotor','pump','fan5v','vibmotor','nema17'].includes(p.type)){
   for(let i=0;i<d.pins.length;i++){const n=nodeOfPin(p.uid,i);if(n==null)continue;const inf=nodeInfo(N.members[n]);
    if(inf.gpio3.length||inf.gpio5.length){out.push({lvl:'err',uid:p.uid,txt:ar?`${nm(p)}: موصول مباشرة بطرف GPIO — استخدم مشغل محرك أو ترانزستور لحماية اللوحة.`:`${nm(p)}: wired directly to a GPIO pin — use a driver (L298N/TB6612/A4988) or transistor.`});break}}}}
 const seen=new Set();for(const w of st.wires){const a=w.a.p+':'+w.a.i,b=w.b.p+':'+w.b.i,k=[a,b].sort().join('|');if(a==b)continue;if(seen.has(k))out.push({lvl:'info',txt:ar?'يوجد سلكان بين نفس الطرفين.':'Two wires join the same two pins — one is enough.'});seen.add(k)}
 // 5V/3.3V short, 5V into 3.3V GPIO, SDA/SCL short, I2C address collisions
 const i2cNets=new Map(),sdaNets=new Set(),sclNets=new Set();
 N.members.forEach((m,nIdx)=>{const inf=nodeInfo(m),names=new Set();
  for(const k of m){const[u,i]=k.replace(/#[VG]$/,'').split(':').map(Number),p=pByU.get(u);if(!p)continue;const pn=PD[p.type].pins[i].n;
   if(BOARDS[p.type]&&/^(5V|3V3|3\.3V)$/.test(pn))names.add(pn.replace('3.3V','3V3'));
   if(/SDA/i.test(pn))sdaNets.add(nIdx);if(/SCL/i.test(pn))sclNets.add(nIdx);
   if(I2C_ADDR[p.type]&&/SDA/i.test(pn)){const lst=i2cNets.get(nIdx)||[];if(!lst.some(x=>x.uid==p.uid))lst.push(p);i2cNets.set(nIdx,lst)}
   if(p.type=='hcsr04'&&tok(pn)=='ECHO'&&inf.gpio3.length)out.push({lvl:'warn',uid:p.uid,txt:ar?`${nm(p)}: إشارة ECHO بجهد 5V متصلة مباشرة بلوحة 3.3V — استخدم مقسم جهد 1k/2.2k.`:`${nm(p)}: 5 V ECHO signal wired straight into a 3.3 V GPIO — add a 1k/2.2k divider.`})}
  if(names.has('5V')&&names.has('3V3'))out.push({lvl:'err',txt:ar?'خط 5V موصول مباشرة بخط 3.3V — هذا قصر بين مصدرين.':'A 5V pin is wired straight to a 3.3V pin — that shorts two supplies together.'});
  if(inf.gpio3.length&&(inf.has5v||inf.gpio5.length))out.push({lvl:'err',uid:inf.gpio3[0].uid,txt:ar?`${nm(inf.gpio3[0])}: إشارة أو جهد 5V متصل مباشرة بطرف GPIO بجهد 3.3V.`:`${nm(inf.gpio3[0])}: 5 V rail or 5 V GPIO wired directly to a 3.3 V GPIO pin.`})});
 for(const nIdx of sdaNets)if(sclNets.has(nIdx))out.push({lvl:'err',txt:ar?'طرفا I2C SDA وSCL موصولان معاً — سيتعطل الناقل.':'I2C SDA and SCL are shorted together — the bus cannot work.'});
 for(const[,list]of i2cNets){const byAddr={};for(const p of list){const a=I2C_ADDR[p.type];(byAddr[a]=byAddr[a]||[]).push(p)}
  for(const[addr,ps]of Object.entries(byAddr))if(ps.length>1)out.push({lvl:'warn',uid:ps[0].uid,txt:ar?`تعارض عنوان I2C (${addr}): ${ps.map(nm).join(' و ')}. غيّر عنوان أحدها.`:`I2C address conflict (${addr}): ${ps.map(nm).join(' & ')} share the default address — change an ADR/AD0 jumper.`})}
 return out}
function checkHTML(){const L=checkDesign(),ar=LANG=='ar';const ic={err:'⛔',warn:'⚠️',info:'ℹ️'};
 return`<div class="box"><h3>${ar?'فحص التصميم (ERC v2)':'Design check (ERC v2)'}</h3>${L.length?L.map(x=>`<div class="warn ${x.lvl}" ${x.uid!=null?`data-sel="${x.uid}" style="cursor:pointer"`:''}>${ic[x.lvl]} ${esc(x.txt)}</div>`).join(''):`<p class="muted">✓ ${ar?'لا توجد مشاكل في التوصيل.':'No wiring or I2C problems found.'}</p>`}</div>`}
const scope={key:null,key2:null,pts:[],pts2:[],paused:false};
function scopeTick(){if(!SIM.on||(!probe&&!probe2)||scope.paused)return;
 if(scope.key!==probe){scope.key=probe;scope.pts=[]}if(scope.key2!==probe2){scope.key2=probe2;scope.pts2=[]}
 if(probe){const v=pinVolt(probe);scope.pts.push(v==null?NaN:v);if(scope.pts.length>160)scope.pts.shift()}
 if(probe2){const v2=pinVolt(probe2);scope.pts2.push(v2==null?NaN:v2);if(scope.pts2.length>160)scope.pts2.shift()}
 drawScope()}
function drawScope(){const c=$('scopeC');if(!c)return;const dpr=window.devicePixelRatio||1,W=c.clientWidth,H=132;if(!W)return;if(c.width!=W*dpr||c.height!=H*dpr){c.width=W*dpr;c.height=H*dpr}const g=c.getContext('2d');g.setTransform(dpr,0,0,dpr,0,0);
 g.fillStyle='#06120c';g.fillRect(0,0,W,H);g.strokeStyle='rgba(56,189,248,.12)';g.lineWidth=1;for(let x=0;x<W;x+=W/10){g.beginPath();g.moveTo(x,0);g.lineTo(x,H);g.stroke()}for(let y=0;y<H;y+=H/4){g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke()}
 const P1=scope.pts.filter(v=>!isNaN(v)),P2=scope.pts2.filter(v=>!isNaN(v)),all=P1.concat(P2);
 const top=Math.max(5.5,...all,0)*1.08,bot=Math.min(0,...all);const Y=v=>H-8-(v-bot)/(Math.max(top-bot,.1))*(H-16);
 const trace=(arr,col)=>{if(!arr.length)return;g.strokeStyle=col;g.lineWidth=2;g.beginPath();let started=false;arr.forEach((v,i)=>{if(isNaN(v)){started=false;return}const x=W-(arr.length-1-i)*(W/159);if(!started){g.moveTo(x,Y(v));started=true}else g.lineTo(x,Y(v))});g.stroke()};
 trace(scope.pts,'#38bdf8');trace(scope.pts2,'#f28c28');
 g.fillStyle='#94a3b8';g.font='10.5px ui-monospace,monospace';g.fillText(top.toFixed(1)+' V',5,12);g.fillText(bot.toFixed(1)+' V',5,H-4);
 const fmt=v=>v==null||isNaN(v)?'—':v.toFixed(2)+' V';
 const stEl=$('scopeStat');if(stEl){const s=[];if(P1.length){const mn=Math.min(...P1),mx=Math.max(...P1);s.push(`<span><b class="c1">CH1</b> ${fmt(P1[P1.length-1])} · min ${mn.toFixed(2)} · max ${mx.toFixed(2)}</span>`)}if(P2.length){const mn=Math.min(...P2),mx=Math.max(...P2);s.push(`<span><b class="c2">CH2</b> ${fmt(P2[P2.length-1])} · min ${mn.toFixed(2)} · max ${mx.toFixed(2)}</span>`)}stEl.innerHTML=s.join('')}}
setInterval(scopeTick,150);
function dmmData(){const r=SIM.res;if(!r||(!probe&&!probe2))return{txt:'—',v1:null,v2:null,ia:0,cont:false,sub:''};
 const v1=probe?pinVolt(probe):null,v2=probe2?pinVolt(probe2):null;
 const dv=(v1!=null&&v2!=null)?(v1-v2):v1!=null?v1:v2;
 const kk=probe&&(r.net.kinds[probe]?probe+'#V':probe),ia=kk?(r.pinOut[kk]||0):0;
 let cont=false;if(probe&&probe2){const k1=r.net.kinds[probe]?probe+'#V':probe,k2=r.net.kinds[probe2]?probe2+'#V':probe2;const n1=r.net.nodeOf.get(k1),n2=r.net.nodeOf.get(k2);cont=n1!=null&&n1===n2}
 const lbl=k=>{if(!k)return'GND';const[u,i]=k.split(':').map(Number),p=st.parts.find(q=>q.uid==u);return p?`${p.label}.${PD[p.type].pins[i].n}`:k};
 return{txt:dv==null?'OPEN':(dv>=0?'':'−')+Math.abs(dv).toFixed(2)+' V',v1,v2,ia,cont,sub:`${lbl(probe)} → ${lbl(probe2)}`}}
function updateDMM(){const m=dmmData(),dv=$('dmmV'),di=$('dmmI'),dc=$('dmmC'),ds=$('dmmS');
 if(dv)dv.textContent=m.txt;if(di)di.textContent=Math.abs(m.ia)>=1?Math.abs(m.ia).toFixed(2)+' A':(Math.abs(m.ia)*1000).toFixed(1)+' mA';
 if(dc)dc.textContent=probe&&probe2?(m.cont?(LANG=='ar'?'متصل':'CONT ✓'):(LANG=='ar'?'مفتوح':'OPEN')):'—';if(ds)ds.textContent=m.sub}
function dmmHTML(){const ar=LANG=='ar',m=dmmData();
 return`<div class="box"><h3>${ar?'المقياس الرقمي (DMM)':'Multimeter (DMM)'}</h3><div class="dmm"><div class="dmm-main"><strong id="dmmV">${m.txt}</strong><div class="row" style="gap:4px"><button class="btn sm ${probeArm===2?'active':''}" id="armCh2">${probeArm===2?(ar?'اختر طرف CH2…':'Pick CH2…'):(ar?'تعيين CH2':'Set CH2')}</button>${probe||probe2?`<button class="btn sm" id="clrPrb">${ar?'مسح':'Clear'}</button>`:''}</div></div><div class="muted" id="dmmS" style="font-size:11.5px">${esc(m.sub||(ar?'اضغط طرفاً لـ CH1 · Shift+ضغط لـ CH2':'Tap a pin for CH1 · Shift+click for CH2'))}</div><div class="dmm-meta"><span>I(CH1): <b id="dmmI">${Math.abs(m.ia)>=1?Math.abs(m.ia).toFixed(2)+' A':(Math.abs(m.ia)*1000).toFixed(1)+' mA'}</b></span><span>${ar?'الاستمرارية':'Continuity'}: <b id="dmmC">${probe&&probe2?(m.cont?(ar?'متصل':'CONT ✓'):(ar?'مفتوح':'OPEN')):'—'}</b></span></div></div></div>`}
function scopeHTML(){const ar=LANG=='ar';
 if(!probe&&!probe2)return`<div class="box"><h3>${ar?'راسم الإشارة (قناتان)':'Scope (2-channel)'}</h3><p class="muted" style="margin:4px 0 0">${ar?'اضغط على أي طرف لرسم CH1، أو Shift+ضغط لإضافة CH2.':'Tap any pin to plot CH1 (cyan), or Shift+click a second pin for CH2 (amber). Try Pulse mode on a GPIO to watch waveforms live.'}</p></div>`;
 return`<div class="box"><div class="scope-head"><h3 style="margin:0">${ar?'راسم الإشارة':'Scope'}</h3><div class="row" style="gap:4px"><button class="btn sm ${scope.paused?'active':''}" id="scPause">${scope.paused?(ar?'تشغيل':'Resume'):(ar?'إيقاف':'Pause')}</button><button class="btn sm" id="scClr">${ar?'مسح':'Clear'}</button></div></div><canvas id="scopeC" style="width:100%;height:132px;border-radius:8px;display:block"></canvas><div class="scope-stat" id="scopeStat"></div></div>`}
function netlistText(){const N=netlist(st),lines=['(export (version "E") (design (source "CircuitCraft") (tool "CircuitCraft"))','  (nets'];let code=0;
 N.members.forEach(m=>{const real=m.filter(k=>{const[u]=k.split(':').map(Number),p=st.parts.find(q=>q.uid==u);return p&&PD[p.type].shape!='breadboard'});if(real.length<2)return;code++;
  const pins=real.map(k=>{const sfx=k.endsWith('#G')?' (GND)':k.endsWith('#V')?' (V+)':'';const[u,i]=k.replace(/#[VG]$/,'').split(':').map(Number),p=st.parts.find(q=>q.uid==u);return{ref:(p.label||PD[p.type].en),pin:PD[p.type].pins[i].n+sfx}});
  const nm=(pins.find(x=>/^GND/.test(x.pin))&&'GND')||(pins.find(x=>/^(5V|3V3|VIN|VCC)$/.test(x.pin))||{}).pin||'Net-'+code;
  lines.push(`    (net (code "${code}") (name "${nm}")`);pins.forEach(x=>lines.push(`      (node (ref "${x.ref.replace(/"/g,"'")}") (pin "${x.pin.replace(/"/g,"'")}"))`));lines.push('    )')});
 lines.push('  )',')');return lines.join('\n')}
let lastStyle=null;function toggleSchem(){if(TH.id=='schem'){setStyle(lastStyle||'photo')}else{lastStyle=TH.id;setStyle('schem')}toast(TH.id=='schem'?(LANG=='ar'?'عرض المخطط':'Schematic view'):(LANG=='ar'?'العرض الواقعي':'Breadboard view'))}
function openHelp(){const ar=LANG=='ar';const K=[['Space',ar?'تشغيل/إيقاف المحاكاة':'Start / stop simulation'],['R',ar?'تدوير القطعة':'Rotate part'],['Del',ar?'حذف':'Delete'],['Ctrl+A',ar?'تحديد الكل':'Select all parts'],['Ctrl+C / Ctrl+V',ar?'نسخ ولصق':'Copy / paste selection'],['Ctrl+D',ar?'نسخ القطعة':'Duplicate part'],['Ctrl+Z / Ctrl+Y',ar?'تراجع / إعادة':'Undo / redo'],['Shift+Click / Drag',ar?'تحديد متعدد أو مسبار CH2':'Multi-select, marquee box, or CH2 probe'],['Double-click wire',ar?'إضافة ثنية للسلك':'Add / move wire bend'],['Alt+Drag',ar?'تعطيل الالتقاط بلوح التجارب':'Bypass breadboard magnetic snap'],['← ↑ → ↓',ar?'تحريك القطعة (Shift = أسرع)':'Nudge part (Shift = bigger steps)'],['/',ar?'البحث عن قطعة':'Search parts'],['F',ar?'ملاءمة الشاشة':'Fit to screen'],['V',ar?'التبديل بين المخطط والعرض الواقعي':'Switch schematic ↔ breadboard view'],['E',ar?'فحص التصميم':'Design check'],['+ / −','Zoom'],['Esc',ar?'إلغاء':'Cancel']];
 const F=[['KiCad · Altium',ar?'إبراز الشبكة، فحص ERC v2 (كشف تعارض I2C وغياب المقاومات وحماية 3.3V)، تصدير Netlist وGerber بنصوص حقيقية.':'Net highlight, ERC v2 (resistors, 3.3V safety, I2C address collisions), netlist & Gerber silkscreen text.'],['Falstad · LTspice',ar?'وضع النبض (Pulse)، راسم إشارة بقناتين (CH1/CH2) ومقياس رقمي DMM.':'Pulse/clock GPIO mode, 2-channel scope (CH1/CH2), and differential multimeter (DMM).'],['Altium · EasyEDA',ar?'عرض ثلاثي الأبعاد للقطع (Blender)، معاينة اللوحة وأسعار المتاجر.':'3D view rendered in Blender, live PCB drag ratsnest, and real shop prices.'],['Fritzing · Tinkercad',ar?'التقاط تلقائي للوح التجارب وسحب مرتبط للقطع، ثنيات الأسلاك وتقارير المختبر.':'Magnetic breadboard snap, linked board drag, wire bends, multi-project save, and printable lab reports.']];
 const X=[ar?'مجاني بالكامل — يعمل في المتصفح دون تثبيت.':'Free — runs in your browser with no install.',ar?'سهل للمبتدئين ومتاح بالعربية والإنجليزية.':'Beginner-friendly in English and Arabic.',ar?'يحذّرك قبل أن تحرق القطعة أو تربك ناقل I2C.':'Warns you before burning parts or colliding I2C addresses.'];
 $('hbody').innerHTML=`<h4>${ar?'اختصارات لوحة المفاتيح':'Keyboard shortcuts'}</h4><table class="tbl">${K.map(([k,v])=>`<tr><td><kbd>${k}</kbd></td><td>${v}</td></tr>`).join('')}</table>
 <h4>${ar?'أفضل ما في البرامج الاحترافية — موجود هنا':'Best ideas from pro tools — built in'}</h4><table class="tbl">${F.map(([k,v])=>`<tr><td><b>${k}</b></td><td>${v}</td></tr>`).join('')}</table>
 <h4>${ar?'…ولماذا هو مناسب للطلاب':'…built for students'}</h4><ul>${X.map(x=>`<li>${x}</li>`).join('')}</ul>`;$('hmodal').classList.add('on')}
/* ---- Make (PCB / CNC) panel ---- */
try{Object.assign(PCB.cfg,JSON.parse(localStorage.getItem('cc2_pcb')||'{}'))}catch(e){}
function savePcbCfg(){try{localStorage.setItem('cc2_pcb',JSON.stringify(PCB.cfg))}catch(e){}}
function renderMake(){const el=$('p-make');if(!el)return;const ar=LANG=='ar',C=PCB.cfg;
 if(!PCB.on){el.innerHTML=`<div class="box"><h3>${ar?'صنّع لوحتك':'Make your board'}</h3><p class="muted">${ar?'حوّل تصميمك تلقائيًا إلى لوحة دوائر مطبوعة (PCB): ملفات G-code لآلة CNC، أو ملفات Gerber لمصنع مثل JLCPCB، أو طباعة للحفر بالحبر.':'Turn your design into a real printed circuit board automatically: G-code for a CNC mill, Gerber files for a factory like JLCPCB, or a print for toner-transfer etching.'}</p><button class="btn go" id="mkGo">🏭 ${ar?'انقل التصميم إلى اللوحة':'Transfer design to a board'}</button></div>`;$('mkGo').onclick=setMake;return}
 const R=PCB.res;if(!R)return;const {W,H}=boardMM(R),routed=R.nets-new Set(R.air.map(a=>a.n)).size;
 const M=[['cnc',ar?'آلة CNC (وجه واحد)':'CNC mill (single-sided)'],['fab',ar?'مصنع PCB (طبقتان)':'PCB factory (2 layers)'],['toner',ar?'حفر بالحبر (وجه واحد)':'Toner transfer etch']];
 const sf=PCB.selFp!=null&&R.fps.find(f=>f.uid==PCB.selFp);
 const num=(k,l,u,st,mn,mx)=>`<label class="mk"><span>${l}</span><input type="number" data-k="${k}" value="${C[k]}" step="${st}" min="${mn}" max="${mx}"><i>${u}</i></label>`;
 el.innerHTML=`<div class="box"><h3>${ar?'اللوحة':'Board'} · ${W.toFixed(1)} × ${H.toFixed(1)} mm</h3>
 <div class="mkstat"><b>${R.fps.length}</b> ${ar?'قطعة':'parts'} · <b>${routed}/${R.nets}</b> ${ar?'شبكة موصّلة':'nets routed'}${R.vias.length?` · <b>${R.vias.length}</b> vias`:''}</div>
 ${R.air.length?`<div class="warn warn">🟨 ${ar?`${R.air.length} وصلة لم تجد مسارًا — ستحتاج سلك قفز (J) أو جرّب طبقتين أو حرّك القطع.`:`${R.air.length} connection${R.air.length>1?'s':''} couldn't be routed — solder a jumper wire (yellow J), switch to 2 layers, or move parts apart.`}</div>`:`<div class="warn info">✅ ${ar?'تم توصيل كل المسارات.':'Every connection is routed.'}</div>`}
 ${R.offboard.length?`<p class="muted" style="margin:8px 0 0">${ar?'تتصل بموصلات على اللوحة:':'Connect with headers on the board:'} ${R.offboard.map(esc).join(' · ')}</p>`:''}
 <div class="row" style="margin-top:10px;gap:6px;flex-wrap:wrap"><button class="btn" id="mkPlace">↻ ${ar?'مثل التصميم':'Like my design'}</button><button class="btn" id="mkPack">▦ ${ar?'ترتيب مضغوط':'Pack tight'}</button><button class="btn" id="mkRot" ${sf?'':'disabled'}>⟳ ${ar?'تدوير':'Rotate'} ${sf?esc(sf.ref):''}</button><button class="btn" id="mkFit">⤢ ${ar?'ملاءمة':'Fit'}</button></div>
 <div class="lchecks"><label><input type="checkbox" data-pl="top" ${PCB.layers.top?'checked':''}> ${ar?'نحاس علوي':'Top Cu'}</label><label><input type="checkbox" data-pl="bot" ${PCB.layers.bot?'checked':''}> ${ar?'نحاس سفلي':'Bottom Cu'}</label><label><input type="checkbox" data-pl="silk" ${PCB.layers.silk?'checked':''}> ${ar?'الطباعة':'Silkscreen'}</label><label><input type="checkbox" data-pl="air" ${PCB.layers.air?'checked':''}> ${ar?'القفزات':'Jumpers'}</label></div>
 ${Object.keys(R.names||{}).length?`<div class="row" style="gap:4px;margin-top:4px">${Object.entries(R.names).map(([n,nm])=>`<button class="netpill ${PCB.hiNet==+n?'on':''}" data-hinet="${n}">${esc(nm)}</button>`).join('')}${PCB.hiNet!=null?`<button class="netpill" data-hinet="-1">✕</button>`:''}</div>`:''}
 <p class="muted" style="margin:8px 0 0;font-size:12.5px">${ar?'اسحب القطع لترتيبها — تُعرض خطوط التوصيل مباشرة ثم يُعاد التوصيل تلقائيًا.':'Drag parts to arrange them — live airwires follow your drag and traces re-route on release.'}</p></div>
 <div class="box"><h3>${ar?'طريقة التصنيع':'How will you make it?'}</h3><div class="segm">${M.map(([k,l])=>`<button data-m="${k}" class="${C.method==k?'on':''}">${l}</button>`).join('')}</div>
 ${num('trace',ar?'عرض المسار':'Trace width','mm',.1,.3,3)}${num('clear',ar?'المسافة الآمنة':'Clearance','mm',.05,.15,2)}${num('pad',ar?'قطر الوسادة':'Pad size','mm',.1,1.2,3.5)}${num('margin',ar?'هامش اللوحة':'Board margin','mm',.5,1,15)}</div>
 ${C.method=='cnc'?`<div class="box"><h3>${ar?'إعدادات CNC':'CNC settings'}</h3>
  ${num('tool',ar?'رأس الحفر V':'V-bit tip','mm',.05,.05,1)}${num('depth',ar?'عمق العزل':'Isolation depth','mm',.01,.03,.5)}${num('passes',ar?'عدد المرات':'Isolation passes','',1,1,4)}${num('feed',ar?'سرعة القطع':'Feed','mm/min',10,20,2000)}${num('plunge',ar?'سرعة النزول':'Plunge','mm/min',10,10,1000)}${num('rpm',ar?'سرعة المحور':'Spindle','RPM',500,1000,30000)}${num('thick',ar?'سماكة اللوحة':'Board thickness','mm',.1,.4,3.2)}${num('drill',ar?'ثقب القطع':'Part hole drill','mm',.05,.4,2)}${num('hdrDrill',ar?'ثقب الموصلات':'Header hole drill','mm',.05,.6,2)}${num('mill',ar?'لقمة القص':'Outline end mill','mm',.1,.5,3.2)}
  <label class="chk"><input type="checkbox" id="mkMir" ${C.mirror?'checked':''}> ${ar?'اعكس للجهة السفلية (النحاس للأسفل)':'Mirror for bottom copper (parts on top)'}</label>
  <label class="chk"><input type="checkbox" id="mkPaths" ${PCB.showPaths?'checked':''}> ${ar?'أظهر مسار الأداة':'Show tool paths'}</label></div>`:''}
 <div class="box"><h3>${ar?'تنزيل ملفات التصنيع':'Download manufacturing files'}</h3>
 ${C.method=='cnc'?`<button class="btn go wide" id="dlG">⬇ G-code (${ar?'عزل + ثقب + قص':'isolation + drill + outline'}) .zip</button><p class="muted" id="mkTime" style="font-size:12.5px;margin:6px 0 0"></p>`:''}
 ${C.method=='toner'?`<button class="btn go wide" id="dlT">⬇ ${ar?'ملف الطباعة المعكوس (SVG)':'Mirrored print file (SVG)'}</button><button class="btn wide" id="dlGD">⬇ ${ar?'ملف الثقب G-code':'Drill G-code'} .zip</button>`:''}
 <button class="btn ${C.method=='fab'?'go':''} wide" id="dlB">⬇ Gerber + ${ar?'ملف الثقوب':'drill'} .zip (JLCPCB / PCBWay)</button>
 <button class="btn wide" id="dlP">⬇ ${ar?'صورة اللوحة':'Board image'} (SVG)</button>
 <details class="muted" style="margin-top:8px;font-size:12.5px"><summary>${ar?'كيف أستخدم هذه الملفات؟':'How do I use these files?'}</summary>${C.method=='cnc'?(ar?'<ol><li>ثبّت لوحة نحاس على الآلة واضبط نقطة الصفر X/Y في الزاوية السفلية اليسرى، وZ على سطح النحاس (يُفضّل استخدام auto-level في Candle أو bCNC).</li><li>شغّل ملف isolation.nc برأس V.</li><li>بدّل اللقمة وشغّل ملفات drill_*.nc.</li><li>شغّل outline.nc بلقمة القص — تبقى 4 نتوءات تمسك اللوحة.</li><li>البس نظارة واقية واستخدم شفط الغبار — غبار FR4 مضر.</li></ol>':'<ol><li>Fix copper-clad board to the bed. Zero X/Y at the lower-left corner and Z on the copper (auto-levelling in Candle or bCNC helps a lot).</li><li>Run <b>isolation.nc</b> with the V-bit.</li><li>Change bit and run the <b>drill_*.nc</b> files.</li><li>Run <b>outline.nc</b> with the end mill — 4 small tabs hold the board; snap it out after.</li><li>Wear eye protection and use dust extraction: FR4 dust is harmful.</li></ol>'):C.method=='fab'?(ar?'ارفع ملف الـ zip كما هو في موقع JLCPCB أو PCBWay — سيعرض معاينة اللوحة والسعر.':'Upload the zip as-is on JLCPCB or PCBWay — they show a preview and price. 5 boards of this size are usually a few dollars plus shipping.'):(ar?'اطبع الملف بالحجم الفعلي (100%) على طابعة ليزر بورق لامع، اكوِه على النحاس، ثم احفره بكلوريد الحديد مع القفازات والنظارة.':'Print at 100% on a laser printer onto glossy paper, iron it onto clean copper, then etch (ferric chloride — gloves and goggles). Drill with the drill G-code or by hand.')}</details></div>`;
 el.querySelectorAll('.segm [data-m]').forEach(b=>b.onclick=()=>{C.method=b.dataset.m;savePcbCfg();PCB.res=syncPCB(st);render();renderMake()});
 el.querySelectorAll('[data-pl]').forEach(cb=>cb.onchange=()=>{PCB.layers[cb.dataset.pl]=cb.checked;render()});
 el.querySelectorAll('[data-hinet]').forEach(b=>b.onclick=()=>{const n=+b.dataset.hinet;PCB.hiNet=(n<0||PCB.hiNet===n)?null:n;render();renderMake()});
 el.querySelectorAll('input[data-k]').forEach(i=>i.onchange=()=>{const v=parseFloat(i.value);if(!isNaN(v)){C[i.dataset.k]=v;savePcbCfg();if(['trace','clear','pad','margin'].includes(i.dataset.k))PCB.res=syncPCB(st);if(PCB.showPaths)gcodeIsolation(PCB.res);render();renderMake()}});
 $('mkPlace').onclick=()=>{snap();PCB.res=syncPCB(st,true);fit();renderMake()};$('mkPack').onclick=()=>{snap();PCB.res=syncPCB(st,true,true);fit();renderMake()};$('mkFit').onclick=fit;$('mkRot').onclick=rotFp;
 if($('mkMir'))$('mkMir').onchange=e=>{C.mirror=e.target.checked;savePcbCfg();if(PCB.showPaths)gcodeIsolation(PCB.res);render()};
 if($('mkPaths'))$('mkPaths').onchange=e=>{PCB.showPaths=e.target.checked;if(PCB.showPaths){const g=gcodeIsolation(PCB.res);showTime(g)}render()};
 const base='circuit-'+new Date().toISOString().slice(0,10);
 if($('dlG'))$('dlG').onclick=()=>{const g=gcodeIsolation(R),files={'isolation.nc':g.text,...gcodeDrill(R),'outline.nc':gcodeOutline(R),'README.txt':'CircuitCraft CNC files\n\n1. isolation.nc  - V-bit '+C.tool+' mm, depth '+C.depth+' mm\n2. drill_*.nc     - one file per drill size\n3. outline.nc    - '+C.mill+' mm end mill, cuts outside the board with 4 tabs\n\nZero X/Y = lower-left corner of the board'+(C.mirror?' (paths are mirrored: copper side up)':'')+'. Zero Z = copper surface.\nBoard: '+W.toFixed(2)+' x '+H.toFixed(2)+' mm\n'};dl(base+'-cnc-gcode.zip',zipFiles(files));showTime(g);toast(ar?'تم تجهيز ملفات G-code':'G-code ready')};
 if($('dlT'))$('dlT').onclick=()=>dl(base+'-toner-print.svg',tonerSVG(R),'image/svg+xml');
 if($('dlGD'))$('dlGD').onclick=()=>dl(base+'-drill-gcode.zip',zipFiles(gcodeDrill(R)));
 $('dlB').onclick=()=>{dl(base+'-gerbers.zip',zipFiles(gerberFiles(R)));toast(ar?'تم تجهيز ملفات Gerber':'Gerbers ready')};
 $('dlP').onclick=()=>{const b=R.board;dl(base+'-board.svg',`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${b.x-30} ${b.y-30} ${b.w+60} ${b.h+70}" width="${(b.w+60)*2}" height="${(b.h+70)*2}">${pcbScene(R,{view:{tx:0,ty:0,s:1}})}</svg>`,'image/svg+xml')};
 if(PCB.lastTime)showTime(PCB.lastTime)}
function showTime(g){PCB.lastTime=g;const el=$('mkTime');if(!el)return;const C=PCB.cfg,holes=allPads(PCB.res).length,min=g.len/C.feed+g.plunges*0.08+holes*0.12;el.textContent=(LANG=='ar'?'الوقت التقريبي: ':'Estimated machining time: ')+Math.ceil(min)+' min · '+(g.len/1000).toFixed(2)+' m '+(LANG=='ar'?'من مسارات العزل':'of isolation cuts')+' · '+holes+(LANG=='ar'?' ثقب':' holes')}
let simQ=0;function resim(){if(!SIM.on)return;cancelAnimationFrame(simQ);simQ=requestAnimationFrame(()=>{try{runSim(st)}catch(e){console.error(e)}render();fidgetAfterSim();renderSim();renderInsp();tabDots()})}
function changed(){if(PCB.on)PCB.res=syncPCB(st);render();if(PCB.on)renderMake();renderInsp();renderBom();renderConn();save();if(SIM.on)resim();if($('p-code').classList.contains('on'))renderCode(true)}
function s2w(cx,cy){const r=svg.getBoundingClientRect(),y=(cy-r.top-view.ty)/view.s;return{x:(cx-r.left-view.tx)/view.s,y:D3ON?y/D3.c:y}}
function fit(){const r=svg.getBoundingClientRect();if(r.width<20)return;if(PCB.on&&PCB.res){const b=PCB.res.board,m=40,s=Math.min((r.width-m*2)/b.w,(r.height-m*2-20)/b.h,3);view={s,tx:(r.width-b.w*s)/2-b.x*s,ty:(r.height-b.h*s)/2-b.y*s-10};render();return}D3ON=!!(TH.d3&&P3D);const c=D3ON?D3.c:1,b=sceneBounds(st);b.y-=30;b.h+=30;const s=Math.min(r.width/b.w,r.height/(b.h*c),1.6);view={s,tx:(r.width-b.w*s)/2-b.x*s,ty:(r.height-b.h*c*s)/2-b.y*c*s};render()}
function zoomAt(f,cx,cy){const r=svg.getBoundingClientRect();if(cx==null){cx=r.left+r.width/2;cy=r.top+r.height/2}const w=s2w(cx,cy);view.s=Math.max(.12,Math.min(5,view.s*f));view.tx=cx-r.left-w.x*view.s;view.ty=cy-r.top-w.y*view.s;render()}

window.addPart=(type,x,y,label,rot)=>{const d=PD[type];if(x==null){const r=svg.getBoundingClientRect(),c=s2w(r.left+r.width/2,r.top+r.height/2);x=Math.round((c.x-d.w/2+(Math.random()*60-30))/10)*10;y=Math.round((c.y-d.h/2+(Math.random()*60-30))/10)*10}
 const p={uid:uidN++,type,x,y,rot:rot||0,label:label||d.en,props:Object.assign({},PROPS[type]||{})};st.parts.push(p);return p};
window.addWire=(a,b,c)=>{const w={id:'w'+(uidN++),a,b,c:c||curWire};st.wires.push(w);return w};
function delSel(){if(PCB.on||!sel)return;snap();const ids=selIds();if(ids.length){const rm=new Set(ids);st.wires=st.wires.filter(w=>!rm.has(w.a.p)&&!rm.has(w.b.p));st.parts=st.parts.filter(p=>!rm.has(p.uid));ids.forEach(u=>delete SIM.dmg[u])}else if(sel.w){st.wires=st.wires.filter(w=>w.id!=sel.w)}sel=null;changed()}
function rotSel(){if(PCB.on)return rotFp();const ids=selIds();if(!ids.length)return;snap();for(const uid of ids){const p=st.parts.find(q=>q.uid==uid);if(p)p.rot=((p.rot||0)+90)%360}changed()}
function dupSel(){const ids=selIds();if(!ids.length)return;copySel();pasteSel()}
function copySel(){const ids=selIds();if(!ids.length)return;const sset=new Set(ids);clipBuf={parts:st.parts.filter(p=>sset.has(p.uid)).map(p=>JSON.parse(JSON.stringify(p))),wires:st.wires.filter(w=>sset.has(w.a.p)&&sset.has(w.b.p)).map(w=>JSON.parse(JSON.stringify(w)))};toast(LANG=='ar'?`تم نسخ ${clipBuf.parts.length} قطع`:`Copied ${clipBuf.parts.length} part${clipBuf.parts.length>1?'s':''}`)}
function pasteSel(){if(!clipBuf||!clipBuf.parts.length)return;snap();const map=new Map(),nids=[];
 for(const p of clipBuf.parts){const np=addPart(p.type,p.x+30,p.y+30,p.label,p.rot);np.props=JSON.parse(JSON.stringify(p.props||{}));map.set(p.uid,np.uid);nids.push(np.uid)}
 for(const w of clipBuf.wires){const na=map.get(w.a.p),nb=map.get(w.b.p);if(na!=null&&nb!=null){const nw=addWire({p:na,i:w.a.i},{p:nb,i:w.b.i},w.c);if(w.pts)nw.pts=w.pts.map(q=>({x:q.x+30,y:q.y+30}))}}
 sel={p:nids[0],ps:nids};changed();toast(LANG=='ar'?`تم لصق ${nids.length} قطع`:`Pasted ${nids.length} part${nids.length>1?'s':''}`)}
function addWireBend(wid,pt){const w=st.wires.find(x=>x.id==wid);if(!w)return;const pa=st.parts.find(p=>p.uid==w.a.p),pb=st.parts.find(p=>p.uid==w.b.p);if(!pa||!pb)return;
 snap();w.pts=w.pts||[];if(!pt){const A=pinW(pa,w.a.i),B=pinW(pb,w.b.i);pt={x:Math.round((A.x+B.x)/2/5)*5,y:Math.round((A.y+B.y)/2/5)*5}}
 else pt={x:Math.round(pt.x/5)*5,y:Math.round(pt.y/5)*5};w.pts.push(pt);changed()}
function snapToBreadboard(part,x,y){const d=PD[part.type];if(!d||d.shape=='breadboard')return[x,y];
 const bbs=st.parts.filter(q=>PD[q.type]&&PD[q.type].shape=='breadboard');if(!bbs.length)return[x,y];
 const holes=[];for(const b of bbs)PD[b.type].pins.forEach((_,i)=>holes.push(pinW(b,i)));
 let best=null,bd=6.5;const tmp={...part,x,y};
 d.pins.forEach((_,i)=>{const P=pinW(tmp,i);for(const h of holes){const dd=Math.hypot(P.x-h.x,P.y-h.y);if(dd<bd){bd=dd;best=[x+(h.x-P.x),y+(h.y-P.y)]}}});
 return best||[x,y]}
function updatePinHud(pinEl){const hud=$('pinhud');if(!hud)return;
 if(!pinEl||PCB.on){hud.classList.remove('on');return}
 const key=pinEl.dataset.pin,[u,i]=key.split(':').map(Number),p=st.parts.find(q=>q.uid==u);if(!p){hud.classList.remove('on');return}
 const d=PD[p.type],pn=d.pins[i].n,B=BOARDS[p.type],M=MODS[p.type];
 let info=B?`${B.logic} V logic`:M?`${M.min}–${M.max} V`:SERVO[p.type]?`${SERVO[p.type].min}–${SERVO[p.type].max} V`:'';
 if(SIM.on&&SIM.res){const v=pinVolt(key),ia=SIM.res.pinOut[SIM.res.net.kinds[key]?key+'#V':key]||0;
  info=(v==null?'NC':v.toFixed(2)+' V')+(Math.abs(ia)>1e-5?` · ${(Math.abs(ia)*1000).toFixed(1)} mA`:'')}
 hud.innerHTML=`<b>${esc(p.label||d.en)}</b><span>${esc(pn)}</span>${info?`<em>${esc(info)}</em>`:''}`;hud.classList.add('on')}

/* ================= pointer ================= */
const ptrs=new Map();let drag=null,pan=null,pinch=null,wptDrag=null,marqStart=null;
svg.addEventListener('pointerdown',e=>{
 svg.setPointerCapture(e.pointerId);ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});closeMenu();if($('wpal'))$('wpal').classList.remove('on');
 if(ptrs.size==2){const[a,b]=[...ptrs.values()];pinch={d:Math.hypot(a.x-b.x,a.y-b.y),s:view.s};drag=null;pan=null;marqStart=null;return}
 const tg=e.target,wptEl=tg.closest&&tg.closest('[data-wpt]'),pinEl=tg.closest&&tg.closest('[data-pin]'),wEl=tg.closest&&tg.closest('[data-wire]'),pEl=tg.closest&&tg.closest('[data-part]');
 if(wptEl&&!SIM.on){const[wid,idx]=wptEl.dataset.wpt.split(':');snap();wptDrag={wid,idx:+idx};return}
 if(pinEl){const key=pinEl.dataset.pin,[pu,pi]=key.split(':').map(Number);
  if(SIM.on){
   if(e.shiftKey||probeArm===2){probe2=probe2===key?null:key;probeArm=0;scope.key2=probe2;scope.pts2=[]}
   else{probe=probe===key?null:key;scope.key=probe;scope.pts=[];sel={p:pu}}
   render();renderInsp();renderSim();return}
  if(!pending){pending={p:pu,i:pi};ptrW=s2w(e.clientX,e.clientY);sel={p:pu};render();renderInsp();return}
  if(pending.p==pu&&pending.i==pi){pending=null;render();return}
  snap();const w=addWire(pending,{p:pu,i:pi});pending=null;sel={w:w.id};changed();return}
 if(wEl&&!SIM.on){sel={w:wEl.dataset.wire};pending=null;render();renderInsp();openTab('insp',1);return}
 if(pEl){const uid=+pEl.dataset.part,p=st.parts.find(q=>q.uid==uid),w=s2w(e.clientX,e.clientY);
  if(e.shiftKey&&!SIM.on){const cur=new Set(selIds());cur.has(uid)?cur.delete(uid):cur.add(uid);const arr=[...cur];sel=arr.length?{p:arr[0],ps:arr}:null;render();renderInsp();return}
  if(!selIds().includes(uid))sel={p:uid};
  probeArm=0;
  let kids=[];
  if(PD[p.type].shape=='breadboard'&&!e.altKey){const pm=plugMap(st);const ku=new Set();for(const[pk,hk]of pm){if(+hk.split(':')[0]===uid)ku.add(+pk.split(':')[0])}kids=st.parts.filter(q=>ku.has(q.uid)).map(q=>({p:q,dx:q.x-p.x,dy:q.y-p.y}))}
  else if(selIds().length>1){kids=st.parts.filter(q=>q.uid!==uid&&selIds().includes(q.uid)).map(q=>({p:q,dx:q.x-p.x,dy:q.y-p.y}))}
  drag={p,ox:w.x-p.x,oy:w.y-p.y,moved:false,sx:e.clientX,sy:e.clientY,kids,noSnap:e.altKey};render();renderInsp();return}
 pending=null;sel=null;probeArm=0;
 if(e.shiftKey&&!SIM.on){marqStart=s2w(e.clientX,e.clientY);marquee={x:marqStart.x,y:marqStart.y,w:0,h:0};render();renderInsp();return}
 pan={x:e.clientX,y:e.clientY,tx:view.tx,ty:view.ty};render();renderInsp();
});
svg.addEventListener('pointermove',e=>{
 if(ptrs.has(e.pointerId))ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});
 if(pinch&&ptrs.size==2){const[a,b]=[...ptrs.values()],d=Math.hypot(a.x-b.x,a.y-b.y);zoomAt(pinch.s*d/pinch.d/view.s,(a.x+b.x)/2,(a.y+b.y)/2);return}
 if(wptDrag){const w=st.wires.find(x=>x.id==wptDrag.wid);if(w&&w.pts&&w.pts[wptDrag.idx]){const pt=s2w(e.clientX,e.clientY);w.pts[wptDrag.idx]={x:Math.round(pt.x/5)*5,y:Math.round(pt.y/5)*5};render()}return}
 if(marqStart){const c=s2w(e.clientX,e.clientY);marquee={x:Math.min(marqStart.x,c.x),y:Math.min(marqStart.y,c.y),w:Math.abs(c.x-marqStart.x),h:Math.abs(c.y-marqStart.y)};render();return}
 if(drag){if(!drag.moved&&Math.hypot(e.clientX-drag.sx,e.clientY-drag.sy)<6)return;const w=s2w(e.clientX,e.clientY);
  let nx=Math.round((w.x-drag.ox)/5)*5,ny=Math.round((w.y-drag.oy)/5)*5;
  if(!drag.kids.length&&!drag.noSnap)[nx,ny]=snapToBreadboard(drag.p,nx,ny);
  if(nx!=drag.p.x||ny!=drag.p.y){if(!drag.moved){snap();drag.moved=true}drag.p.x=nx;drag.p.y=ny;drag.kids.forEach(k=>{k.p.x=nx+k.dx;k.p.y=ny+k.dy});render()}return}
 if(pan){view.tx=pan.tx+e.clientX-pan.x;view.ty=pan.ty+e.clientY-pan.y;render();return}
 if(pending&&!SIM.on){ptrW=s2w(e.clientX,e.clientY);render()}
 updatePinHud(e.target&&e.target.closest&&e.target.closest('[data-pin]'));
});
svg.addEventListener('dblclick',e=>{if(SIM.on||PCB.on)return;
 const wptEl=e.target.closest&&e.target.closest('[data-wpt]');if(wptEl){const[wid,idx]=wptEl.dataset.wpt.split(':');const w=st.wires.find(x=>x.id==wid);if(w&&w.pts){snap();w.pts.splice(+idx,1);if(!w.pts.length)delete w.pts;changed()}return}
 const wEl=e.target.closest&&e.target.closest('[data-wire]');if(wEl){addWireBend(wEl.dataset.wire,s2w(e.clientX,e.clientY));sel={w:wEl.dataset.wire};render()}});
const up=e=>{ptrs.delete(e.pointerId);if(ptrs.size<2)pinch=null;
 if(wptDrag){wptDrag=null;changed();return}
 if(marqStart){const m=marquee;marqStart=null;marquee=null;const hit=st.parts.filter(p=>{const b=bbox(p);return b.x<m.x+m.w&&b.x+b.w>m.x&&b.y<m.y+m.h&&b.y+b.h>m.y}).map(p=>p.uid);sel=hit.length?{p:hit[0],ps:hit}:null;render();renderInsp();return}
 if(drag){if(drag.moved)changed();else if(SIM.on&&['button','ttp223','joystick','slidesw','hall','ky040'].includes(drag.p.type)){drag.p.props.pressed=!drag.p.props.pressed;jiggle(drag.p.uid);resim()}else{jiggle(drag.p.uid);openTab('insp',1)}}
 if(drag&&drag.moved&&TH.fidget){jiggle(drag.p.uid)}
 drag=null;pan=null};
svg.addEventListener('pointerup',up);svg.addEventListener('pointercancel',up);
svg.addEventListener('wheel',e=>{e.preventDefault();zoomAt(Math.exp(-e.deltaY*0.0015),e.clientX,e.clientY)},{passive:false});
document.addEventListener('keydown',e=>{if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;const C=e.ctrlKey||e.metaKey,k=e.key;
 if(document.querySelector('#hmodal.on')&&k=='Escape'){$('hmodal').classList.remove('on');return}
 if(document.querySelector('#projmodal.on')&&k=='Escape'){$('projmodal').classList.remove('on');return}
 if(k=='Delete'||k=='Backspace'){delSel();e.preventDefault()}
 else if(C&&(k=='a'||k=='A')&&!PCB.on){sel=st.parts.length?{p:st.parts[0].uid,ps:st.parts.map(p=>p.uid)}:null;render();renderInsp();e.preventDefault()}
 else if(C&&(k=='c'||k=='C')&&!PCB.on){copySel();e.preventDefault()}
 else if(C&&(k=='v'||k=='V')&&!PCB.on){pasteSel();e.preventDefault()}
 else if(C&&(k=='y'||(e.shiftKey&&(k=='z'||k=='Z')))){redo();e.preventDefault()}
 else if(C&&k=='z'){undo();e.preventDefault()}
 else if(C&&(k=='d'||k=='D')){dupSel();e.preventDefault()}
 else if(C)return;
 else if(k=='r'||k=='R')rotSel();
 else if(k==' '){setMode(!SIM.on);e.preventDefault()}
 else if(k=='/'){openTab('lib',1);setTimeout(()=>{const q=$('q');q&&q.focus()},50);e.preventDefault()}
 else if(k=='f'||k=='F')fit();
 else if(k=='v'||k=='V')toggleSchem();
 else if(k=='e'||k=='E'){openTab('sim',1)}
 else if(k=='?'||k=='h'||k=='H')openHelp();
 else if(k=='+'||k=='=')zoomAt(1.25);else if(k=='-')zoomAt(0.8);
 else if(k.startsWith('Arrow')&&selIds().length&&!SIM.on){snap();const s=e.shiftKey?20:5;for(const uid of selIds()){const p=st.parts.find(q=>q.uid==uid);if(p){if(k=='ArrowLeft')p.x-=s;if(k=='ArrowRight')p.x+=s;if(k=='ArrowUp')p.y-=s;if(k=='ArrowDown')p.y+=s}}changed();e.preventDefault()}
 else if(k=='Escape'){pending=null;sel=null;probe=null;probe2=null;probeArm=0;closeMenu();if($('wpal'))$('wpal').classList.remove('on');render();renderInsp()}});

/* ================= tabs & sheet ================= */
const side=$('side');
function buildTabs(){$('tabs').innerHTML=TABS.map(([id,k])=>`<button data-tab="${id}" class="${$('p-'+id).classList.contains('on')?'on':''}"><svg class="i" viewBox="0 0 24 24">${ICON[id]}</svg><span>${t(k)}</span></button>`).join('');tabDots()}
function tabDots(){const b=document.querySelector('[data-tab=sim]');if(!b)return;const bad=SIM.on&&SIM.res&&SIM.res.warn.some(w=>w.lvl=='err'||w.lvl=='warn');let d=b.querySelector('.dot');if(bad&&!d){d=document.createElement('i');d.className='dot';b.prepend(d)}else if(!bad&&d)d.remove()}
const mobile=()=>window.innerWidth<=860;
function openTab(id,soft){if(soft&&mobile()&&side.classList.contains('min'))return;document.querySelectorAll('[data-tab]').forEach(b=>b.classList.toggle('on',b.dataset.tab==id));document.querySelectorAll('.pane').forEach(p=>p.classList.toggle('on',p.id=='p-'+id));if(mobile()&&side.classList.contains('min'))sheet('half');
 if(id=='sim')renderSim();if(id=='make')renderMake();if(id=='ai')renderAI();if(id=='code')renderCode()}
function sheet(s){side.classList.remove('min','full');if(s!='half')side.classList.add(s);document.body.classList.toggle('sf',s=='full');setTimeout(()=>render(),220)}
$('tabs').addEventListener('click',e=>{const b=e.target.closest('[data-tab]');if(b)openTab(b.dataset.tab)});
$('handle').onclick=()=>sheet(side.classList.contains('min')?'half':side.classList.contains('full')?'min':'full');
$('fab').onclick=()=>{openTab('lib');sheet('half');const q=$('q');if(q&&!mobile())q.focus()};

/* ================= modes ================= */
function setMode(sim){if(PCB.on){PCB.on=false;PCB.dragging=false;$('mMake').classList.remove('on');setTimeout(fit,30)}SIM.on=sim;$('mDesign').classList.toggle('on',!sim);$('mSim').classList.toggle('on',sim);$('mSim').classList.toggle('sim',sim);pending=null;probeArm=0;if(!sim){probe=null;probe2=null}
 $('wdot').style.display=sim?'none':'';if($('wpal'))$('wpal').classList.remove('on');if(sim){runSim(st);openTab('sim',1)}else{openTab('lib',1)}render();renderSim();renderInsp();tabDots()}
$('mDesign').onclick=()=>setMode(false);$('mSim').onclick=()=>setMode(true);$('mMake').onclick=()=>setMake();
function setMake(){if(SIM.on)setMode(false);PCB.on=true;PCB.dragging=false;sel=null;pending=null;probe=null;probe2=null;['mDesign','mSim'].forEach(i=>$(i).classList.remove('on','sim'));$('mMake').classList.add('on');$('wdot').style.display='none';if($('wpal'))$('wpal').classList.remove('on');
 PCB.res=syncPCB(st);openTab('make',1);fit();renderMake();toast(LANG=='ar'?'تم نقل تصميمك إلى لوحة الدوائر':'Your design was transferred to a circuit board')}
/* ---- PCB footprint dragging, net click & empty-space deselect ---- */
let fpDrag=null;
svg.addEventListener('pointerdown',e=>{if(!PCB.on)return;
 const netEl=e.target.closest&&e.target.closest('[data-pnet]');
 const g=e.target.closest&&e.target.closest('[data-fp]');
 if(netEl&&!g){e.stopImmediatePropagation();const n=+netEl.dataset.pnet;PCB.hiNet=(n<0||PCB.hiNet===n)?null:n;render();renderMake();return}
 if(!g){PCB.selFp=null;PCB.hiNet=null;renderMake();return}
 e.stopImmediatePropagation();svg.setPointerCapture(e.pointerId);
 const uid=+g.dataset.fp,P=st.pcb.pos[uid],w=s2w(e.clientX,e.clientY);fpDrag={uid,ox:w.x-P.x,oy:w.y-P.y,sx:e.clientX,sy:e.clientY,moved:false};PCB.selFp=uid;render();renderMake()},true);
svg.addEventListener('pointermove',e=>{if(!fpDrag)return;e.stopImmediatePropagation();if(!fpDrag.moved&&Math.hypot(e.clientX-fpDrag.sx,e.clientY-fpDrag.sy)<5)return;
 if(!fpDrag.moved){snap();fpDrag.moved=true;PCB.dragging=true}const w=s2w(e.clientX,e.clientY),P=st.pcb.pos[fpDrag.uid];P.x=Math.round((w.x-fpDrag.ox)/5)*5;P.y=Math.round((w.y-fpDrag.oy)/5)*5;PCB.res=Object.assign({},PCB.res,{pos:st.pcb.pos});render()},true);
svg.addEventListener('pointerup',e=>{if(!fpDrag)return;e.stopImmediatePropagation();const m=fpDrag.moved;fpDrag=null;PCB.dragging=false;if(m)changed();else render()},true);
function rotFp(){if(!PCB.on||PCB.selFp==null)return;snap();const P=st.pcb.pos[PCB.selFp];P.r=((P.r||0)+90)%360;changed()}
$('simpill').onclick=()=>{openTab('sim');if(mobile())sheet('half')};

/* ================= library pane ================= */
let curCat='all',query='';
function partPreview(d,th,cls,p){if(th.d3&&P3D&&P3D[d.id]){const b=P3D[d.id].r[0];return`<svg class="${cls||''}" viewBox="${b[0]} ${b[1]} ${b[2]} ${b[3]}" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg"><image href="${(window.SPRITE_DATA||{})[d.id+'_0']||''}" x="${b[0]}" y="${b[1]}" width="${b[2]}" height="${b[3]}"/></svg>`}const pad=14,vb={x:-pad,y:-pad,w:d.w+pad*2,h:d.h+pad*2},id='pv'+d.id+(cls||'');return`<svg class="${cls||''}" viewBox="${vb.x} ${vb.y} ${vb.w} ${vb.h}" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">${defs(th,id)}${rect(vb.x,vb.y,vb.w,vb.h,0,th.bg2?`url(#${id}bg)`:th.bg,'none',0)}<g ${th.filter?`filter="url(#${id}f)"`:''}>${drawPart(d,th,p)}${pinMarks(d,th)}</g></svg>`}
function renderLib(){const el=$('p-lib'),q=query.toLowerCase();
 let h=`<input class="search" id="q" placeholder="${t('search')}" value="${esc(query)}"><div class="chips"><button class="chip ${curCat=='all'?'on':''}" data-cat="all">${t('all')}</button>${Object.keys(CATS).map(c=>`<button class="chip ${curCat==c?'on':''}" data-cat="${c}">${catName(c)}</button>`).join('')}</div>`;
 for(const c of ['custom',...Object.keys(CATS).filter(x=>x!='custom')]){if(curCat!='all'&&curCat!=c)continue;const list=PARTS.filter(p=>p.cat==c&&(!q||(p.en+' '+p.ar+' '+p.id).toLowerCase().includes(q)));if(!list.length)continue;
  h+=`<div class="cat">${catName(c)}</div><div class="grid">${list.map(d=>`<button class="card" data-add="${d.id}">${partPreview(d,TH)}<b>${esc(pname(d))}</b><small>${fmtP(d)}</small></button>`).join('')}</div>`}
 h+=`<p class="muted" style="margin-top:14px">${t('priceNote2')}</p>`;el.innerHTML=`<button class="btn pri" id="bPhoto" style="width:100%;justify-content:center;margin-bottom:10px">📷 ${t('photoBtn')}</button>`+h;$('bPhoto').onclick=openPhoto;
 const qi=$('q');qi.oninput=()=>{query=qi.value;const pos=qi.selectionStart;renderLib();const n=$('q');n.focus();n.setSelectionRange(pos,pos)}}
$('p-lib').addEventListener('click',e=>{const c=e.target.closest('[data-cat]');if(c){curCat=c.dataset.cat;renderLib();return}const a=e.target.closest('[data-add]');if(a){snap();const p=addPart(a.dataset.add);sel={p:p.uid};changed();if(mobile())sheet('min');toast('+ '+pname(PD[p.type]))}});

/* ================= details pane ================= */
const stName=s=>t('st_'+(s||'off'));
function connsOf(uid,i){return st.wires.filter(w=>(w.a.p==uid&&w.a.i==i)||(w.b.p==uid&&w.b.i==i)).map(w=>{const o=(w.a.p==uid&&w.a.i==i)?w.b:w.a,p=st.parts.find(q=>q.uid==o.p);return p?`${p.label}: ${PD[p.type].pins[o.i].n}`:''}).join(', ')}
function propsUI(p){const d=PD[p.type],pr=p.props||(p.props={});let h='';
 if(p.type=='resistor')h+=`<label class="muted">${t('value')}</label><select class="txt" data-prop="r" data-num="1">${RVALS.map(v=>`<option value="${v}" ${v==pr.r?'selected':''}>${fmtR(v)}</option>`).join('')}</select>`;
 if(p.type=='led')h+=`<label class="muted">${t('color')}</label><select class="txt" data-prop="color">${Object.keys(LEDC).map(c=>`<option ${c==pr.color?'selected':''}>${c}</option>`).join('')}</select>`;
 if(p.type=='pot')h+=`<label class="muted">${t('knob')}: <b id="kv">${pr.knob??50} %</b></label><input type="range" min="0" max="100" value="${pr.knob??50}" data-prop="knob" data-num="1">`;
 if(p.type=='button')h+=`<button class="btn ${pr.pressed?'pri':''}" data-press="1">${pr.pressed?t('release'):t('press')}</button>`;
 if(p.type=='bench')h+=`<label class="muted">${t('voltage')}: <b>${(pr.v??12).toFixed(1)} V</b></label><input type="range" min="0" max="30" step="0.1" value="${pr.v??12}" data-prop="v" data-num="1"><label class="muted">${t('ilim')}: <b>${(pr.ilim??3).toFixed(1)} A</b></label><input type="range" min="0.1" max="5" step="0.1" value="${pr.ilim??3}" data-prop="ilim" data-num="1">`;
 if(p.type=='lm2596')h+=`<label class="muted">${t('vout')}: <b>${(pr.vout??5).toFixed(1)} V</b></label><input type="range" min="1.3" max="30" step="0.1" value="${pr.vout??5}" data-prop="vout" data-num="1">`;
 if(p.type=='ttp223')h+=`<button class="btn ${pr.pressed?'pri':''}" data-press="1">${pr.pressed?t('release'):t('touch')}</button>`;
 if(p.type=='slidesw')h+=`<button class="btn ${pr.pressed?'pri':''}" data-press="1">${pr.pressed?'Position B (COM–B)':'Position A (COM–A)'}</button>`;
 if(p.type=='hall')h+=`<button class="btn ${pr.pressed?'pri':''}" data-press="1">${pr.pressed?'Magnet near (LOW)':'No magnet'}</button>`;
 if(p.type=='ky040')h+=`<button class="btn ${pr.pressed?'pri':''}" data-press="1">${pr.pressed?t('release'):t('press')}</button>`;
 if(p.type=='joystick')h+=`<label class="muted">X ${pr.x??50} %</label><input type="range" min="0" max="100" value="${pr.x??50}" data-prop="x" data-num="1"><label class="muted">Y ${pr.y??50} %</label><input type="range" min="0" max="100" value="${pr.y??50}" data-prop="y" data-num="1"><button class="btn ${pr.pressed?'pri':''}" data-press="1">${pr.pressed?t('release'):t('press')}</button>`;
 if(BATT[p.type])h+=`<label class="muted">${t('cap')} (mAh)</label><input class="txt" type="number" min="50" step="50" value="${pr.cap??PROPS[p.type].cap}" data-prop="cap" data-num="1">`;
 return h?`<h4>${t('props')}</h4><div class="box" style="display:grid;gap:8px">${h}</div>`:''}
function renderInsp(){const el=$('p-insp');
 if(sel&&sel.p!=null){const p=st.parts.find(q=>q.uid==sel.p);if(!p){el.innerHTML='';return}const d=PD[p.type];const r=SIM.on&&SIM.res?SIM.res.rep[p.uid]:null;
  let elec='';if(r){const c={ok:'var(--ok)',off:'var(--mut)',warn:'var(--warn)',err:'var(--err)',burnt:'var(--err)'}[r.state]||'var(--mut)';
   elec=`<h4>${t('elec')}</h4><div class="box"><div class="row" style="justify-content:space-between"><b style="color:${c}">● ${stName(r.state)}</b><span class="muted">${esc(r.read||'')}</span></div>
   <div class="stat">${r.vin!=null?`<div><b>${r.vin.toFixed(2)} V</b><small>${t('supply')}</small></div>`:''}${r.i!=null?`<div><b>${r.i>=1?r.i.toFixed(2)+' A':(r.i*1000).toFixed(1)+' mA'}</b><small>${t('current')}</small></div>`:''}${r.vin!=null&&r.i!=null?`<div><b>${(r.vin*r.i).toFixed(2)} W</b><small>${t('power')}</small></div>`:''}${r.life?`<div><b>${r.life>=1?r.life.toFixed(1)+' h':(r.life*60).toFixed(0)+' min'}</b><small>≈ runtime</small></div>`:''}</div>
   ${(r.msgs||[]).map(m=>`<div class="msg ${m.lvl}">${esc(m.txt)}</div>`).join('')}</div>`}
  el.innerHTML=`${partPreview(d,TH,'prev',p)}<h3>${esc(pname(d))}</h3><div class="muted">${catName(d.cat)} · <b>${fmtP(d)}</b></div>${elec}
  ${SIM.on?'':`<div class="row" style="margin:10px 0"><button class="btn sm" id="iRot">⟳ ${t('rotate')}</button><button class="btn sm" id="iDup">⧉ ${t('dup')}</button><button class="btn sm" id="iDel">🗑 ${t('del')}</button></div>`}
  ${propsUI(p)}
  <label class="muted">${t('label')}</label><input class="txt" id="iLab" value="${esc(p.label)}">
  <h4>${t('desc')}</h4><div>${esc(d.d[LANG=='ar'?1:0])}</div>
  <h4>${t('specs')}</h4><table>${d.sp.map(([k,v])=>`<tr><td class="k">${esc(LANG=='ar'?(SPK[k]||k):k)}</td><td>${esc(v)}</td></tr>`).join('')}</table>
  <h4>${t('where')}</h4>${buyHTML(d)}${d.custom?`<button class="btn sm" id="iRm" style="margin-top:8px">🗑 ${t('removeMine')}</button>`:''}
  <h4>${t('datasheet')}</h4><a href="${d.ds}" target="_blank" rel="noopener">${esc(d.ds.replace(/^https?:\/\//,'').slice(0,60))}</a>
  <h4>${t('pinout')} (${d.pins.length})</h4><table><tr><th>#</th><th>Pin</th>${SIM.on?'<th>V</th>':''}<th>${t('connected')}</th></tr>${d.pins.map((pin,i)=>{const v=SIM.on?pinVolt(p.uid+':'+i):null;return`<tr><td>${i+1}</td><td>${esc(pin.n)}</td>${SIM.on?`<td>${v==null?'—':v.toFixed(2)}</td>`:''}<td>${esc(connsOf(p.uid,i)||t('none'))}</td></tr>`}).join('')}</table>`;
  if(!SIM.on){$('iRot').onclick=rotSel;$('iDup').onclick=dupSel;$('iDel').onclick=delSel}
  if($('iRm'))$('iRm').onclick=()=>removeCustom(d.id);
  const li=$('iLab');li.onfocus=()=>snap();li.oninput=()=>{p.label=li.value;render();renderBom();renderConn();save()};
  el.querySelectorAll('[data-prop]').forEach(inp=>{const k=inp.dataset.prop;inp.onchange=inp.oninput=e=>{p.props[k]=inp.dataset.num?+inp.value:inp.value;if(e.type=='change'){save();renderInsp()}render();if(SIM.on)resim()}});
  const pb=el.querySelector('[data-press]');if(pb)pb.onclick=()=>{p.props.pressed=!p.props.pressed;save();renderInsp();if(SIM.on)resim()};return}
 if(sel&&sel.w){const w=st.wires.find(x=>x.id==sel.w);if(!w){el.innerHTML='';return}const ep=e=>{const p=st.parts.find(q=>q.uid==e.p);return p?`${p.label}: ${PD[p.type].pins[e.i].n}`:''};
  el.innerHTML=`<h3>${t('wire')}</h3><table><tr><td class="k">${t('from')}</td><td>${esc(ep(w.a))}</td></tr><tr><td class="k">${t('to')}</td><td>${esc(ep(w.b))}</td></tr></table><h4>${t('wireColor')}</h4><div class="swatches">${WIRES.map(c=>`<button title="${wName(c[0])}" data-wc="${c[0]}" class="${w.c==c[0]?'on':''}" style="background:${c[1]}"></button>`).join('')}</div><div class="row" style="margin-top:12px"><button class="btn sm" id="wDel">🗑 ${t('del')}</button></div>`;
  el.querySelectorAll('[data-wc]').forEach(b=>b.onclick=()=>{snap();w.c=b.dataset.wc;curWire=w.c;syncWire();changed()});$('wDel').onclick=delSel;return}
 el.innerHTML=`<p class="muted">${t('noSel')}</p><div class="box"><b>${t('tips')}</b><ul class="muted" style="padding-inline-start:18px;margin:6px 0 0"><li>${t('tip1')}</li><li>${t('tip2')}</li><li>${t('tip3')}</li></ul></div>`}

/* ================= simulate pane ================= */
const ENVK=[['temp',-10,60,1,'°C',['sht3x','dht11','dht22','bme280','ds18b20','ntc']],['hum',0,100,1,'%',['sht3x','dht11','dht22','bme280']],['dist',2,300,1,'cm',['hcsr04','vl53l0x','irobs']],['light',0,100,1,'%',['ldr','bh1750']],['gas',0,100,1,'%',['mq2','mq135']],['soil',0,100,1,'%',['soil']],['sun',0,100,1,'%',['solar']],['batt',0,100,1,'%',['lipo','b18650','b9v']],['sound',0,100,1,'%',['ky038']],['water',0,100,1,'%',['waterlvl']]];
function ctlLabel(k){const[u,i]=k.split(':').map(Number);const p=st.parts.find(q=>q.uid==u);if(!p)return k;const r=SIM.res,n=r&&r.net.nodeOf.get(k);const others=n==null?[]:r.net.members[n].filter(x=>x!=k).map(x=>{const[u2,i2]=x.split('#')[0].split(':').map(Number);const q=st.parts.find(z=>z.uid==u2);return q?`${q.label} ${PD[q.type].pins[i2].n}`:''}).filter(Boolean);
 return`<b>${esc(p.label)} · ${esc(PD[p.type].pins[i].n)}</b>${others.length?` <small>→ ${esc(others.slice(0,2).join(', '))}</small>`:''}`}
function pwmKind(k){const r=SIM.res;const n=r&&r.net.nodeOf.get(k);if(n==null)return'';for(const x of r.net.members[n]){const[u]=x.split(':').map(Number);const q=st.parts.find(z=>z.uid==u);if(!q)continue;if(SERVO[q.type])return'servo';if(q.type=='esc45')return'esc';if(q.type=='bldcesc')return'bldc'}return''}
function renderSim(){renderSim0();const el=$('p-sim');if(SIM.on&&el.innerHTML){el.insertAdjacentHTML('beforeend',dmmHTML()+scopeHTML());
 const ac=$('armCh2');if(ac)ac.onclick=()=>{probeArm=probeArm===2?0:2;hint();renderSim()};
 const cp=$('clrPrb');if(cp)cp.onclick=()=>{probe=null;probe2=null;probeArm=0;scope.pts=[];scope.pts2=[];render();renderSim()};
 const sp=$('scPause');if(sp)sp.onclick=()=>{scope.paused=!scope.paused;renderSim()};
 const sc=$('scClr');if(sc)sc.onclick=()=>{scope.pts=[];scope.pts2=[];drawScope()};
 drawScope();updateDMM()}}
function renderSim0(){const el=$('p-sim');if(!el.classList.contains('on')&&!mobile())return;
 if(!SIM.on){el.innerHTML=`<div class="box"><h3>${t('simulate')}</h3><p class="muted">${LANG=='ar'?'شغّل المحاكاة لترى الجهد والتيار الحقيقيين، والقطع التي تعمل أو تحترق.':'Run the simulation to see real voltages and currents, which parts work, and which would burn.'}</p><button class="btn go" id="sRun">▶ ${t('simulate')}</button></div>`;el.insertAdjacentHTML('beforeend',checkHTML());el.querySelectorAll('[data-sel]').forEach(b=>b.onclick=()=>{sel={p:+b.dataset.sel};render();renderInsp();openTab('insp',1)});$('sRun').onclick=()=>setMode(true);return}
 const r=SIM.res;if(!r){el.innerHTML='';return}
 const errs=r.warn.filter(w=>w.lvl=='err'),wns=r.warn.filter(w=>w.lvl=='warn'),infos=r.warn.filter(w=>w.lvl=='info');
 const pn=u=>{const p=st.parts.find(q=>q.uid==u);return p?p.label:''};
 let h=`<div class="big"><div><b style="color:var(--ok)">● ${t('run')}</b> <span class="muted">· ${t('solved')} ${r.net.n} ${t('nodes')} · ${r.ms.toFixed(0)} ms</span></div><button class="btn sm" id="sStop">■ ${t('design')}</button></div>
 <div class="row" style="margin-bottom:10px">${Object.keys(SIM.dmg).length?`<button class="btn sm" id="sFix">🔧 ${t('reset')} (${Object.keys(SIM.dmg).length})</button>`:''}<label class="chk" style="margin:0"><input type="checkbox" id="sV" ${SIM.showV?'checked':''}><span>${t('showV')}</span></label></div>
 <h4>${t('problems')} (${errs.length+wns.length})</h4>${errs.length+wns.length?'':`<div class="msg info">✓ ${t('noProblems')}</div>`}
 ${errs.concat(wns).map(w=>`<div class="msg ${w.lvl}" data-goto="${w.uid??''}"><b>${esc(pn(w.uid))}</b>${esc(w.txt)}</div>`).join('')}
 ${infos.length?`<details><summary class="muted" style="cursor:pointer;margin:6px 0">${infos.length} ${LANG=='ar'?'ملاحظات':'notes'}</summary>${infos.map(w=>`<div class="msg info"><b>${esc(pn(w.uid))}</b>${esc(w.txt)}</div>`).join('')}</details>`:''}`;
 const srcs=st.parts.filter(p=>r.rep[p.uid]&&r.rep[p.uid].src);
 if(srcs.length)h+=`<h4>${t('power')}</h4>${srcs.map(p=>`<div class="ctl"><div class="lbl"><b>${esc(p.label)}</b></div><div class="muted">${esc(r.rep[p.uid].read||'')}</div></div>`).join('')}`;
 const keys=Object.keys(SIM.ctl);
 if(keys.length)h+=`<h4>${t('controls')}</h4>`+keys.map(k=>{const c=SIM.ctl[k],kind=pwmKind(k),d=c.duty??.5,hz=c.hz||1;const lab=kind=='servo'?`${t('angle')} ${Math.round(d*180)}°`:kind=='esc'?`${t('throttle')} ${Math.abs(d-.5)<.03?0:Math.round((d-.5)*200)} %`:kind=='bldc'?`${t('throttle')} ${Math.round(d*100)} %`:`${t('duty')} ${Math.round(d*100)} %`;
  return`<div class="ctl"><div class="lbl">${ctlLabel(k)}</div><div class="mini" data-k="${k}">${[['in','mIn'],['low','mLow'],['high','mHigh'],['pwm','mPwm'],['pulse','mPulse']].map(([m,l])=>`<button data-m="${m}" class="${c.mode==m?'on':''}">${t(l)}</button>`).join('')}</div>${c.mode=='pwm'?`<div class="muted" style="margin-top:6px">${lab}</div><input type="range" min="0" max="100" value="${Math.round(d*100)}" data-duty="${k}">`:''}${c.mode=='pulse'?`<div class="row" style="margin-top:6px;gap:4px"><span class="muted">${t('freq')}:</span>${[0.5,1,2,5].map(f=>`<button class="btn sm ${hz==f?'active':''}" data-hz="${k}|${f}" style="min-height:26px;padding:2px 7px;font-size:12px">${f} Hz</button>`).join('')}</div>`:''}</div>`}).join('');
 const btns=st.parts.filter(p=>['button','ttp223','slidesw','hall','ky040','pot','bench'].includes(p.type));
 if(btns.length)h+=`<h4>${t('inputs')}</h4>`+btns.map(p=>['button','ttp223','slidesw','hall','ky040'].includes(p.type)?`<div class="ctl row" style="justify-content:space-between"><b>${esc(p.label)}</b><button class="btn sm ${p.props.pressed?'pri':''}" data-btn="${p.uid}">${p.type=='slidesw'?(p.props.pressed?'Pos B':'Pos A'):p.type=='hall'?(p.props.pressed?'Magnet':'None'):(p.props.pressed?t('release'):t('press'))}</button></div>`:p.type=='pot'?`<div class="ctl"><div class="lbl"><b>${esc(p.label)}</b> <small>${p.props.knob??50} %</small></div><input type="range" min="0" max="100" value="${p.props.knob??50}" data-pot="${p.uid}"></div>`:`<div class="ctl"><div class="lbl"><b>${esc(p.label)}</b> <small>${(p.props.v??12).toFixed(1)} V</small></div><input type="range" min="0" max="30" step="0.1" value="${p.props.v??12}" data-bench="${p.uid}"></div>`).join('');
 const types=new Set(st.parts.map(p=>p.type));const env=ENVK.filter(e=>e[5].some(x=>types.has(x)));
 const tg=[];if(types.has('pir'))tg.push('motion');if(types.has('rain'))tg.push('rain');if(types.has('flame'))tg.push('flame');
 if(env.length||tg.length)h+=`<h4>${t('environment')}</h4>`+env.map(([k,mn,mx,stp,u])=>`<div class="env"><span>${t(k)}</span><input type="range" min="${mn}" max="${mx}" step="${stp}" value="${SIM.env[k]}" data-env="${k}"><output>${SIM.env[k]} ${u}</output></div>`).join('')+tg.map(k=>`<label class="chk"><input type="checkbox" data-envb="${k}" ${SIM.env[k]?'checked':''}><span>${t(k)}</span></label>`).join('');
 el.innerHTML=h;
 $('sStop').onclick=()=>setMode(false);const fx=$('sFix');if(fx)fx.onclick=()=>{SIM.dmg={};resim()};$('sV').onchange=e=>{SIM.showV=e.target.checked;render()};
 el.querySelectorAll('[data-goto]').forEach(m=>m.onclick=()=>{const u=+m.dataset.goto;if(!u)return;sel={p:u};render();openTab('insp')});
 el.querySelectorAll('.mini[data-k]').forEach(g=>g.onclick=e=>{const b=e.target.closest('[data-m]');if(!b)return;const k=g.dataset.k;SIM.ctl[k]=Object.assign(SIM.ctl[k]||{},{mode:b.dataset.m,hz:(SIM.ctl[k]&&SIM.ctl[k].hz)||1,phase:1,lastT:performance.now()});save();resim()});
 el.querySelectorAll('[data-hz]').forEach(b=>b.onclick=()=>{const[k,f]=b.dataset.hz.split('|');if(SIM.ctl[k]){SIM.ctl[k].hz=+f;save();renderSim()}});
 el.querySelectorAll('[data-duty]').forEach(s=>{s.oninput=()=>{SIM.ctl[s.dataset.duty].duty=s.value/100;s.previousElementSibling.textContent='…';liveSim()};s.onchange=()=>{save();resim()}});
 el.querySelectorAll('[data-btn]').forEach(b=>b.onclick=()=>{const p=st.parts.find(q=>q.uid==+b.dataset.btn);p.props.pressed=!p.props.pressed;save();resim()});
 el.querySelectorAll('[data-pot]').forEach(s=>{s.oninput=()=>{st.parts.find(q=>q.uid==+s.dataset.pot).props.knob=+s.value;liveSim()};s.onchange=()=>{save();resim()}});
 el.querySelectorAll('[data-bench]').forEach(s=>{s.oninput=()=>{st.parts.find(q=>q.uid==+s.dataset.bench).props.v=+s.value;liveSim()};s.onchange=()=>{save();resim()}});
 el.querySelectorAll('[data-env]').forEach(s=>{s.oninput=()=>{SIM.env[s.dataset.env]=+s.value;s.nextElementSibling.textContent=s.value+' '+ENVK.find(x=>x[0]==s.dataset.env)[4];liveSim()};s.onchange=()=>{save();resim()}});
 el.querySelectorAll('[data-envb]').forEach(s=>s.onchange=()=>{SIM.env[s.dataset.envb]=s.checked;save();resim()});
}
let liveQ=0;function liveSim(){cancelAnimationFrame(liveQ);liveQ=requestAnimationFrame(()=>{try{runSim(st)}catch(e){console.error(e)}render();renderInsp();pill();updateDMM()})}
function pulseTickSim(){if(!SIM.on)return;const now=performance.now();let ch=false;
 for(const k in SIM.ctl){const c=SIM.ctl[k];if(c&&c.mode=='pulse'){const half=500/(c.hz||1);if(!c.lastT)c.lastT=now;if(now-c.lastT>=half){c.phase=c.phase?0:1;c.lastT=now;ch=true}}}
 if(!ch)return;try{runSim(st)}catch(e){console.error(e)}render();pill();updateDMM();
 if(!($('p-insp').contains(document.activeElement)&&/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)))renderInsp()}
setInterval(pulseTickSim,100);

/* ================= assistant pane ================= */
let aiState={out:'',plan:null,skipped:[],mode:'',err:''};
window.onAIReady=()=>{if($('p-ai').classList.contains('on'))renderAI()};
const EXS=['ex1','ex2','ex3','ex4','ex5'];
function renderAI(){const el=$('p-ai');const can=!!AI.sample;const draft=($('aiQ')||{}).value??aiState.q??'';const mod=($('aiMod')||{}).checked??false;
 const md=aiMode();let h=`<p class="muted" style="margin-top:0">${t('aiIntro')}</p><div class="pill" style="margin-bottom:10px">${AI.checked||!IN_CLAUDE?(md=='claude'?'✨ '+t('modeClaude'):md=='gemini'?'✨ '+t('modeGemini'):md=='openrouter'?'✨ '+t('modeOR'):'⚙ '+t('modeRules')):'…'}</div>
 <textarea id="aiQ" placeholder="${t('aiPh')}">${esc(draft)}</textarea>
 <div class="chips" style="margin-top:8px">${EXS.map(k=>`<button class="chip" data-ex="${k}">${t(k)}</button>`).join('')}</div>
 <label class="chk"><input type="checkbox" id="aiMod" ${mod?'checked':''}><span>${t('modify')}</span></label>
 <div class="row"><button class="btn pri" id="aiGo" ${AI.busy?'disabled':''}>✨ ${t('designBtn')}</button><button class="btn" id="aiRev">${t('reviewBtn')}</button>${AI.busy?`<button class="btn" id="aiStop">■ ${t('stopBtn')}</button>`:''}${md!='rules'&&!AI.busy?`<button class="btn sm" id="aiOff" style="margin-inline-start:auto">${t('offlineBtn')}</button>`:''}</div>`;
 if(aiState.err)h+=`<div class="msg warn">${esc(aiState.err)}</div>`;
 if(AI.busy||aiState.out)h+=`<div class="out" id="aiOut"></div>`;
 const P=aiState.plan;if(P){h+=`<div class="box" style="margin-top:10px"><h3>${esc(P.title||'')}</h3><p>${esc(P.summary||'')}</p>${(P.notes||[]).length?`<h4>${t('notes')}</h4><ul style="padding-inline-start:18px;margin:0">${P.notes.map(n=>`<li>${esc(n)}</li>`).join('')}</ul>`:''}${aiState.skipped.length?`<h4>${t('skipped')}</h4><div class="muted">${aiState.skipped.map(esc).join('<br>')}</div>`:''}${P.code?`<h4>${t('sketch')}</h4><div class="row" style="justify-content:flex-end;margin-bottom:6px"><button class="btn sm" id="aiCopy">${t('copy')}</button></div><pre class="code" id="aiCode"></pre>`:''}</div>`}
 h+=settingsHTML();el.innerHTML=h;bindSettings();
 if($('aiOut'))$('aiOut').textContent=AI.busy&&!aiState.out?t('thinking'):aiState.out;if($('aiCode'))$('aiCode').textContent=P.code;
 el.querySelectorAll('[data-ex]').forEach(b=>b.onclick=()=>{$('aiQ').value=t(b.dataset.ex)});
 $('aiGo').onclick=()=>design($('aiQ').value.trim(),$('aiMod').checked,false);$('aiRev').onclick=()=>review($('aiQ').value.trim());$('aiRev').disabled=AI.busy||!st.parts.length;
 if($('aiStop'))$('aiStop').onclick=()=>{AI.ctl&&AI.ctl.abort()};if($('aiOff'))$('aiOff').onclick=()=>design($('aiQ').value.trim(),false,true);
 if($('aiCopy'))$('aiCopy').onclick=async()=>{try{await navigator.clipboard.writeText(P.code);toast(t('copied'))}catch(e){toast('—')}}}
function aiErrText(e){if(!e)return t('aiErr');if(e.code=='provider')return t('aiErr')+': '+e.message;if(e.name=='TypeError')return t('aiErr')+': network / blocked';if(e.code=='rate_limited')return t('rate');if(e.code=='not_granted'||e.code=='sampling_disabled')return t('denied');if(e.code=='invalid_json')return t('aiErr')+' (format). '+(LANG=='ar'?'حاول مرة أخرى.':'Try again.');return t('aiErr')+(e.code?` (${e.code})`:'')}
function finishPlan(plan,modify){try{aiState.skipped=applyPlan(plan,modify);if(!plan.code){try{plan.code=genCode(st).code}catch(e){}}aiState.plan=plan;aiState.out='';uidN=nextUid();setMode(true);setTimeout(fit,60);openTab('ai');toast(t('applied'),2600)}catch(e){aiState.err=String(e.message||e)}renderAI()}
async function design(desc,modify,offline){if(!desc){$('aiQ').focus();return}aiState={out:'',plan:null,skipped:[],err:'',q:desc};
 if(offline||aiMode()=='rules'){finishPlan(offlineDesign(desc),false);return}
 AI.busy=true;AI.ctl=new AbortController();renderAI();
 try{const plan=await aiJSON(designPrompt(desc,modify),{signal:AI.ctl.signal,onText:({text})=>{aiState.out=text.length>600?'…'+text.slice(-600):text;const o=$('aiOut');if(o)o.textContent=aiState.out}});
  AI.busy=false;finishPlan(plan,modify)}
 catch(e){AI.busy=false;if(e&&e.code=='cancelled'){aiState.out='';renderAI();return}
  if(e&&(e.code=='not_granted'||e.code=='sampling_disabled'||e.code=='capability_disabled'||e.code=='not_declared')){AI.sample=null;aiState.err=t('denied');finishPlan(offlineDesign(desc),false);return}
  if(e&&(e.code=='provider'||e.name=='TypeError')){aiState.err=t('aiErr')+': '+(e.message||'network')+' — '+(LANG=='ar'?'تم استخدام المصمم المدمج.':'the built-in designer was used instead.');finishPlan(offlineDesign(desc),false);return}
  aiState.err=aiErrText(e);aiState.out='';renderAI()}}
async function review(q){aiState={out:'',plan:null,skipped:[],err:'',q};
 if(aiMode()=='rules'){runSim(st);aiState.out=offlineReview();renderAI();return}
 if(!SIM.res||!SIM.on)runSim(st);AI.busy=true;AI.ctl=new AbortController();renderAI();
 try{aiState.out=await aiText(reviewPrompt(q),{signal:AI.ctl.signal,onText:({text})=>{aiState.out=text;const o=$('aiOut');if(o)o.textContent=text}})}
 catch(e){if(e&&e.text)aiState.out=e.text;if(!e||e.code!='cancelled')aiState.err=aiErrText(e)}AI.busy=false;renderAI()}
$('bAI').onclick=()=>{openTab('ai');if(mobile())sheet('full')};

/* ================= cost & wiring ================= */
function bomRows(){const m=new Map();st.parts.forEach(p=>m.set(p.type,(m.get(p.type)||0)+1));return[...m].map(([id,q])=>({d:PD[id],q}))}
let bomShop='best';
function unitFor(d){if(bomShop=='est')return{p:d.p,src:d.ps=='o'?SHOPS.oasis.n:'≈ estimate',est:d.ps!='o',u:null};
 const b=bomShop=='best'?bestPrice(d):bestPrice(d,bomShop);if(b)return{p:b.p,src:b.shop.n,est:false,u:b.u};
 const L=buyList(d).find(x=>x.k==(bomShop=='best'?'oasis':bomShop));return{p:d.p,src:'≈ estimate',est:true,u:L?L.u:null}}
function renderBom(){const el=$('p-bom'),rows=bomRows();if(!rows.length){el.innerHTML=`<p class="muted">${t('emptyBom')}</p>`;return}
 let tot=0,est=false;const R2=rows.map(r=>{const u=unitFor(r.d);tot+=u.p*r.q;if(u.est)est=true;return Object.assign({},r,u)});
 const opts=[['best',t('shopBest')],['robo',SHOPS.robo.n],['oasis',SHOPS.oasis.n],['amazon',SHOPS.amazon.n],['ali',SHOPS.ali.n],['est',t('shopEst')]];
 el.innerHTML=`<label class="muted">${t('pickShop')}</label><select class="txt" id="bomShop" style="margin:4px 0 10px">${opts.map(([v,l])=>`<option value="${v}" ${v==bomShop?'selected':''}>${esc(l)}</option>`).join('')}</select>
 <table><tr><th>${t('part')}</th><th>${t('qty')}</th><th>${t('unit')}</th><th>${t('sub')}</th></tr>${R2.map(r=>`<tr><td>${esc(pname(r.d))}<br><small class="muted">${r.u?`<a href="${r.u}" target="_blank" rel="noopener">${esc(r.src)}</a>`:esc(r.src)}</small></td><td>${r.q}</td><td>${(r.est?'≈':'')+r.p.toFixed(3)}</td><td>${(r.p*r.q).toFixed(3)}</td></tr>`).join('')}</table>
 <div class="total"><span>${t('total')}</span><span>${est?'≈ ':''}${tot.toFixed(3)} OMR</span></div><div class="row" style="gap:6px"><button class="btn sm" id="bomCsv">⬇ ${t('csv')}</button><button class="btn sm pri" id="bomRep">🖨 ${t('menuReport')}</button></div><p class="muted">${t('priceNote2')} ${LANG=='ar'?'أسعار أمازون وعلي إكسبرس مُحوّلة إلى الريال (1 درهم = 0.1047 ر.ع، 1 دولار = 0.3845 ر.ع) ولا تشمل الشحن.':'Amazon.ae and AliExpress prices are converted to OMR (1 AED = 0.1047, 1 USD = 0.3845) and exclude shipping.'}</p>`;
 $('bomShop').onchange=e=>{bomShop=e.target.value;renderBom()};
 $('bomCsv').onclick=()=>dl('bill-of-materials.csv','Part,Qty,Unit OMR,Subtotal OMR,Shop,Link,Datasheet\n'+R2.map(r=>`"${r.d.en}",${r.q},${r.p.toFixed(3)},${(r.p*r.q).toFixed(3)},"${r.src}",${r.u||''},${r.d.ds}`).join('\n')+`\nTOTAL,,,${tot.toFixed(3)},,,`,'text/csv');
 $('bomRep').onclick=exportReport}
function buyHTML(d){return`<table>${buyList(d).map(x=>`<tr><td><a href="${x.u}" target="_blank" rel="noopener">${esc(LANG=='ar'?x.shop.ar:x.shop.n)}</a><br><small class="muted">${esc(x.shop.where[LANG=='ar'?1:0])}${x.n?' · '+esc(x.n):''}</small></td><td style="text-align:end;white-space:nowrap">${x.p!=null?`<b>${x.p.toFixed(3)} OMR</b>`:`<span class="muted">${t('noPrice')} ↗</span>`}</td></tr>`).join('')}</table>`}
function connRows(){return st.wires.map(w=>{const pa=st.parts.find(q=>q.uid==w.a.p),pb=st.parts.find(q=>q.uid==w.b.p);return pa&&pb?{a:`${pa.label}: ${PD[pa.type].pins[w.a.i].n}`,b:`${pb.label}: ${PD[pb.type].pins[w.b.i].n}`,c:w.c,id:w.id}:null}).filter(Boolean)}
let stepI=0;
const isPow=n=>/GND|VCC|VIN|VBUS|5V|3V3|3\.3V|^\+|^−|BAT|\+ \(|− \(|USB|IN \+|IN −|OUT \+|OUT −|^top|^bottom/i.test(n);
function connSteps(){const rows=connRows();const pw=[],sg=[];rows.forEach(r=>{const w=st.wires.find(x=>x.id==r.id);const pa=st.parts.find(q=>q.uid==w.a.p),pb=st.parts.find(q=>q.uid==w.b.p);(isPow(PD[pa.type].pins[w.a.i].n)||isPow(PD[pb.type].pins[w.b.i].n)?pw:sg).push(r)});return pw.concat(sg)}
function renderConn(){const el=$('p-conn'),rows=connSteps();if(!rows.length){el.innerHTML=`<p class="muted">${t('emptyConn')}</p>`;return}
 stepI=Math.min(stepI,rows.length-1);const r=rows[stepI];
 el.innerHTML=`<h3>${t('steps')}</h3><p class="muted">${t('stepTip')}</p>
 <div class="box"><div class="muted">${t('step')} ${stepI+1} ${t('of')} ${rows.length}</div><div style="font-size:16px;margin:6px 0"><span class="sw" style="background:${WC[r.c]};width:14px;height:14px;border-radius:4px;display:inline-block"></span> <b>${t('connectTo')}</b> ${esc(r.a)} <b>→</b> ${esc(r.b)}</div><div class="muted">${t('wire')}: ${wName(r.c)}</div>
 <div class="row" style="margin-top:10px"><button class="btn sm" id="stPrev" ${stepI?'':'disabled'}>◀ ${t('prev')}</button><button class="btn sm pri" id="stNext" ${stepI<rows.length-1?'':'disabled'}>${t('next')} ▶</button></div></div>
 <h4>${t('allConn')}</h4><table><tr><th>#</th><th>${t('from')}</th><th>${t('to')}</th><th>${t('wire')}</th></tr>${rows.map((x,i)=>`<tr data-st="${i}" style="cursor:pointer;${i==stepI?'background:var(--ui3)':''}"><td>${i+1}</td><td>${esc(x.a)}</td><td>${esc(x.b)}</td><td><span class="sw" style="background:${WC[x.c]};width:12px;height:12px;border-radius:3px;display:inline-block"></span> ${wName(x.c)}</td></tr>`).join('')}</table>
 <div style="margin-top:10px"><button class="btn sm" id="connCsv">⬇ ${t('csv')}</button></div>`;
 const go=i=>{stepI=i;const w=rows[i];sel={w:w.id};render();renderConn()};
 $('stPrev').onclick=()=>go(stepI-1);$('stNext').onclick=()=>go(stepI+1);el.querySelectorAll('[data-st]').forEach(tr=>tr.onclick=()=>go(+tr.dataset.st));
 $('connCsv').onclick=()=>dl('wiring-steps.csv','Step,From,To,Wire colour\n'+rows.map((x,i)=>`${i+1},"${x.a}","${x.b}",${x.c}`).join('\n'),'text/csv')}

/* ================= menu ================= */
const menu=$('menu');function closeMenu(){menu.classList.remove('on')}
function renderMenu(){menu.innerHTML=`<button data-a="projs">🗂 ${t('menuProjects')}</button><button data-a="exs">📚 ${t('menuExamples')}</button><button data-a="share">🔗 ${t('menuShare')}</button><button data-a="ex">📂 ${t('menuExample')}</button><button data-a="new">＋ ${t('menuNew')}</button><hr>
 <button data-a="help">⌨ ${LANG=='ar'?'الاختصارات وميزات احترافية':'Shortcuts & pro features'}</button><button data-a="rep">🖨 ${t('menuReport')}</button><button data-a="net">🔌 ${LANG=='ar'?'تصدير قائمة الشبكات (KiCad)':'Export netlist (KiCad style)'}</button><button data-a="redo">↷ ${LANG=='ar'?'إعادة':'Redo'}</button><hr><button data-a="svg">🖼 ${t('menuSvg')}</button><button data-a="png">🖼 ${t('menuPng')}</button><button data-a="save">💾 ${t('menuSave')}</button><button data-a="open">📁 ${t('menuOpen')}</button><hr>
 <label>${t('wireShape')}</label><select class="txt" id="mRoute">${[['','rDef'],['curve','rCurve'],['ortho','rOrtho'],['straight','rStraight']].map(([v,k])=>`<option value="${v}" ${v==ROUTE?'selected':''}>${t(k)}</option>`).join('')}</select>
 <hr><button data-a="lang">🌐 ${t('menuLang')}</button>`;
 $('mRoute').onchange=e=>{ROUTE=e.target.value;render();save()}}
$('bMenu').onclick=e=>{e.stopPropagation();if(menu.classList.contains('on'))return closeMenu();renderMenu();menu.classList.add('on')};
document.addEventListener('click',e=>{if(!menu.contains(e.target)&&e.target.closest('#bMenu')==null)closeMenu();const wp=$('wpal');if(wp&&!wp.contains(e.target)&&e.target.closest('#wdot')==null)wp.classList.remove('on')});
menu.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a;closeMenu();
 if(a=='projs')openProjects();if(a=='rep')exportReport();if(a=='help')openHelp();if(a=='redo')redo();if(a=='net')dl('circuit.net',netlistText(),'text/plain');if(a=='ex')loadCPSAR();if(a=='exs')openExamples();if(a=='share')shareLink();if(a=='new'){snap();st={parts:[],wires:[]};sel=null;pending=null;SIM.dmg={};changed()}
 if(a=='svg')inlineSprites().then(()=>dl('circuit-'+TH.id+'.svg',exportSVGString(),'image/svg+xml'));if(a=='png')exportPNG();
 if(a=='save')dl('circuit.json',JSON.stringify({app:'CircuitCraft',v:3,style:TH.id,st,custom:PARTS.filter(d=>d.custom&&st.parts.some(p=>p.type==d.id))},null,1),'application/json');if(a=='open')$('file').click();
 if(a=='lang'){LANG=LANG=='ar'?'en':'ar';applyLang();save()}});
let DLS=null;try{window.claude&&window.claude.use&&window.claude.use('downloads').then(d=>{DLS=d}).catch(()=>{})}catch(e){}
async function dl(name,data,type){const b=data instanceof Blob?data:new Blob([data],{type});if(DLS){try{await DLS.save({filename:name,data:b})}catch(e){}return}
 const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500)}
function exportSVGString(){const vb=sceneBounds(st);vb.y-=24;vb.h+=24;return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb.x} ${vb.y} ${vb.w} ${vb.h}" width="${vb.w}" height="${vb.h}">${scene(st,TH,{pid:'x',vb,sim:SIM.on?SIM.res:null})}</svg>`}
async function inlineSprites(){if(!(TH.d3&&P3D))return;window.SPRITE_DATA=window.SPRITE_DATA||{};const need=new Set(st.parts.map(p=>{const r=(((p.rot||0)%360)+360)%360;return p.type+'_'+([0,90,180,270].includes(r)?r:0)}));for(const k of need){if(SPRITE_DATA[k]||!P3D[k.split('_')[0]])continue;try{const b=await (await fetch('p3d/'+k+'.webp')).blob();SPRITE_DATA[k]=await new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result);f.readAsDataURL(b)})}catch(e){}}}
async function exportPNG(){await inlineSprites();const vb=sceneBounds(st),k=2,img=new Image();img.onload=()=>{const c=document.createElement('canvas');c.width=vb.w*k;c.height=(vb.h+24)*k;c.getContext('2d').drawImage(img,0,0,c.width,c.height);c.toBlob(b=>dl('circuit-'+TH.id+'.png',b),'image/png')};img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(exportSVGString())}
$('file').onchange=e=>{const f=e.target.files[0];if(!f)return;f.text().then(s=>{try{const j=JSON.parse(s);(j.custom||[]).forEach(d=>{registerCustom(d)});saveCustom();snap();st=j.st;st.parts=st.parts.filter(p=>PD[p.type]);st.parts.forEach(p=>p.props=p.props||Object.assign({},PROPS[p.type]||{}));uidN=nextUid();if(j.style)setStyle(j.style);sel=null;SIM.dmg={};changed();fit()}catch(err){toast('Invalid file')}});e.target.value=''};
$('bUndo').onclick=undo;$('bRedo').onclick=redo;$('bSchem').onclick=toggleSchem;$('zPct').onclick=fit;
$('hClose').onclick=()=>$('hmodal').classList.remove('on');$('hmodal').onclick=e=>{if(e.target.id=='hmodal')e.currentTarget.classList.remove('on')};
$('prClose').onclick=()=>$('projmodal').classList.remove('on');$('projmodal').onclick=e=>{if(e.target.id=='projmodal')e.currentTarget.classList.remove('on')};
$('zIn').onclick=()=>zoomAt(1.25);$('zOut').onclick=()=>zoomAt(0.8);$('zFit').onclick=fit;
function syncWire(){$('wsw').style.background=WC[curWire];$('wname').textContent=wName(curWire)}
function renderWpal(){const wp=$('wpal');if(!wp)return;
 wp.innerHTML=`<div class="muted" style="font-size:11.5px;margin-bottom:6px">${t('wireColor')}</div><div class="swatches">${WIRES.map(c=>`<button title="${wName(c[0])}" data-wpwc="${c[0]}" class="${curWire==c[0]?'on':''}" style="background:${c[1]}"></button>`).join('')}</div><div class="muted" style="font-size:11.5px;margin:8px 0 4px">${t('wireShape')}</div><div class="rtrow">${[['','rDef'],['curve','rCurve'],['ortho','rOrtho'],['straight','rStraight']].map(([v,k])=>`<button class="btn sm ${ROUTE==v?'active':''}" data-wprt="${v}" style="justify-content:center;font-size:12px">${t(k)}</button>`).join('')}</div>`;
 wp.querySelectorAll('[data-wpwc]').forEach(b=>b.onclick=()=>{curWire=b.dataset.wpwc;syncWire();save();if(sel&&sel.w){const w=st.wires.find(x=>x.id==sel.w);if(w){snap();w.c=curWire;changed()}}renderWpal()});
 wp.querySelectorAll('[data-wprt]').forEach(b=>b.onclick=()=>{ROUTE=b.dataset.wprt;save();render();renderWpal()})}
$('wdot').onclick=e=>{e.stopPropagation();const wp=$('wpal');if(!wp)return;if(wp.classList.contains('on')){wp.classList.remove('on');return}renderWpal();wp.classList.add('on')};

/* ================= styles ================= */
let SAMPLE=null;
function sampleScene(){const s={parts:[],wires:[]};const mk=(type,x,y)=>{const p={uid:s.parts.length+1,type,x,y,rot:0,label:'',props:Object.assign({},PROPS[type]||{})};s.parts.push(p);return p},pi=(id,n)=>PD[id].pins.findIndex(p=>p.n==n);
 const a=mk('nanoesp32',0,60),sv=mk('sg90',260,0),l=mk('led',280,110),r=mk('resistor',200,200),b=mk('buzzer',70,190);
 const W=(p1,n1,p2,n2,c)=>s.wires.push({id:'s'+s.wires.length,a:{p:p1.uid,i:pi(p1.type,n1)},b:{p:p2.uid,i:pi(p2.type,n2)},c});
 W(a,'D2',sv,'PWM (orange)','yellow');W(a,'GND',sv,'GND (brown)','black');W(a,'VBUS',sv,'VCC 5V (red)','red');W(a,'D5',r,'1','green');W(r,'2',l,'Anode +','orange');W(a,'D13',b,'+','purple');return s}
function renderGallery(){SAMPLE=SAMPLE||sampleScene();const vb=sceneBounds(SAMPLE);
 $('sgrid').innerHTML=STYLES.map((th,i)=>`<button class="scard ${th.id==TH.id?'on':''}" data-st="${th.id}"><svg viewBox="${vb.x} ${vb.y} ${vb.w} ${vb.h}" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">${scene(SAMPLE,th,{pid:'g'+i,vb})}</svg><div><span>${esc(sName(th))}</span><span class="muted">${i+1}</span></div></button>`).join('')}
$('bStyle').onclick=()=>{renderGallery();$('modal').classList.add('on')};$('mClose').onclick=()=>$('modal').classList.remove('on');
$('modal').onclick=e=>{if(e.target.id=='modal')e.currentTarget.classList.remove('on')};
$('sgrid').onclick=e=>{const c=e.target.closest('[data-st]');if(!c)return;setStyle(c.dataset.st);$('modal').classList.remove('on')};
function setStyle(id){TH=STYLES.find(s=>s.id==id)||STYLES[0];if(TH.d3&&!P3D){load3D();toast(LANG=='ar'?'جارٍ تحميل القطع ثلاثية الأبعاد…':'Loading 3D parts…')}document.body.classList.toggle('fidget',!!TH.fidget);fidOk=null;fidDmg=0;if(TH.fidget)setTimeout(confetti,200);$('styleName').textContent=sName(TH);$('stage').style.background=TH.bg;render();renderLib();renderInsp();save()}

/* ================= CPSAR example ================= */
function loadCPSAR(){snap();st={parts:[],wires:[]};sel=null;pending=null;SIM.dmg={};SIM.ctl={};
 const P=(type,x,y,label,rot)=>addPart(type,x,y,label,rot),pi=(p,n)=>{const i=PD[p.type].pins.findIndex(q=>q.n==n||q.n.startsWith(n));return i};
 const W=(p1,n1,p2,n2,c)=>addWire({p:p1.uid,i:pi(p1,n1)},{p:p2.uid,i:pi(p2,n2)},c);
 const pi5=P('rpi5',260,140,'Raspberry Pi 5'),steer=P('mg996r',760,20,'Steering servo'),esc=P('esc45',740,180,'ESC 45A'),mot=P('dcmotor',960,190,'DC motor'),dbat=P('lipo',740,350,'Drive LiPo'),
  ubec=P('ubec',60,330,'8A UBEC 5.2V'),plipo=P('lipo',40,430,'Pi LiPo'),cam=P('imx219',300,460,'Camera IMX219'),nano=P('nanoesp32',480,480,'Arduino Nano ESP32'),
  vl=P('vl53l0x',820,500,'VL53L0X'),sht=P('sht3x',920,500,'SHT3x'),pan=P('sg90',300,660,'Pan servo'),tilt=P('sg90',440,660,'Tilt servo'),bz=P('buzzer',600,650,'Buzzer (horn)'),hs=P('hotspot',500,0,'D-Link 4G hotspot');
 W(pi5,'32 ·',steer,'PWM','yellow');W(pi5,'30 ·',steer,'GND','brown');W(esc,'BEC',steer,'VCC','red');
 W(pi5,'33 ·',esc,'SIG','white');W(pi5,'34 ·',esc,'GND','black');
 W(esc,'Motor +',mot,'M+','blue');W(esc,'Motor −',mot,'M−','blue');
 W(dbat,'+',esc,'BAT +','red');W(dbat,'−',esc,'BAT −','black');
 W(plipo,'+',ubec,'IN +','red');W(plipo,'−',ubec,'IN −','black');W(ubec,'OUT +',pi5,'USB-C VBUS','red');W(ubec,'OUT −',pi5,'USB-C GND','black');
 W(cam,'CSI',pi5,'CSI/DSI CAM0','white');W(pi5,'USB-A 1',nano,'USB-C','grey');
 W(nano,'D2',pan,'PWM','yellow');W(nano,'D3',tilt,'PWM','yellow');W(nano,'D6',bz,'+','purple');W(nano,'GND',bz,'−','black');
 W(nano,'A4',vl,'SDA','green');W(vl,'SDA',sht,'SDA','green');W(nano,'A5',vl,'SCL','orange');W(vl,'SCL',sht,'SCL','orange');
 W(nano,'3V3',vl,'VIN','red');W(vl,'VIN',sht,'VIN','red');W(nano,'GND',vl,'GND','black');W(vl,'GND',sht,'GND','black');
 W(esc,'BEC',pan,'VCC','red');W(esc,'BEC',tilt,'VCC','red');W(pan,'GND',nano,'GND','brown');W(tilt,'GND',pan,'GND','brown');
 // hotspot powered from the Pi's second USB port (as on the rover)
 const usb2=PD.rpi5.pins.findIndex(q=>q.n=='USB-A 2');addWire({p:pi5.uid,i:usb2},{p:hs.uid,i:0},'grey');
 changed();setTimeout(fit,30);toast(t('loaded'))}

/* ================= language ================= */
function applyLang(){document.documentElement.lang=LANG;document.documentElement.dir=LANG=='ar'?'rtl':'ltr';side.dir=LANG=='ar'?'rtl':'ltr';document.querySelectorAll('.mwrap').forEach(el=>el.dir=LANG=='ar'?'rtl':'ltr');menu.dir=LANG=='ar'?'rtl':'ltr';
 document.querySelectorAll('[data-i]').forEach(e=>e.textContent=t(e.dataset.i));document.title=t('appName');$('styleName').textContent=sName(TH);syncWire();buildTabs();renderLib();renderInsp();renderBom();renderConn();renderSim();if($('p-ai').classList.contains('on'))renderAI();hint();pill();updateSelBar()}
Object.assign(T.en,{photoBtn:'Add a part from a photo',photoTitle:'Add your own part from a photo',photoStep:'Take or choose a clear photo where the pin labels can be read.',photoHint:'What is it? (optional, helps the AI)',identify:'Identify with AI',manual:'Enter the pins myself',analyzing:'Looking at the photo…',pinsLbl:'Pins — one per line as "side: name" (side = left, right, top or bottom)',powerLbl:'Power (for the simulator)',vccPin:'Supply pin',gndPin:'Ground pin',minV:'Min V',maxV:'Max V',mA:'Current mA',priceLbl:'Price (OMR, optional)',addMine:'Add to my parts',removeMine:'Remove from my parts',noImg:'Image analysis is not available in this view — enter the pins yourself.',
 where:'Where to buy',shopBest:'Best known price',shopEst:'Estimates',search:'search',noPrice:'check price',pickShop:'Price list',
 aiSet:'AI settings',provAuto:'Automatic (best available)',provClaude:'Claude (built in)',provGemini:'Google Gemini — your free key',provOR:'OpenRouter — your free key',provRules:'Built-in rules (no AI, works offline)',keyLbl:'API key (stays only in this browser)',modelLbl:'Model',
 keyNote:'Inside Claude, outside AI services are blocked, so keys only work when CircuitCraft runs on its own website (for example GitHub Pages). Inside Claude the built-in Claude is used.',
 modeClaude:'Using Claude (built in): no key needed — each request uses the viewer\'s own Claude usage.',modeGemini:'Using Google Gemini with your own key.',modeOR:'Using OpenRouter with your own key.',modeRules:'Using the built-in designer (rules, no AI). Add a free key in AI settings for smarter designs.',
 sound:'Sound',water:'Water level',flame:'Flame',touch:'Touch',mPulse:'Pulse',freq:'Rate',
 menuProjects:'My projects',projTitle:'My Projects',menuReport:'Lab report (print)',projSave:'Save current project',projNamePh:'Project name…',projEmpty:'No saved projects yet — save your current circuit above.',projLoad:'Load',projUpd:'Update',projDup:'Duplicate'});
Object.assign(T.ar,{photoBtn:'أضف قطعة من صورة',photoTitle:'أضف قطعتك الخاصة من صورة',photoStep:'التقط أو اختر صورة واضحة تظهر فيها أسماء الأطراف.',photoHint:'ما هذه القطعة؟ (اختياري، يساعد الذكاء الاصطناعي)',identify:'تعرّف عليها بالذكاء الاصطناعي',manual:'سأدخل الأطراف بنفسي',analyzing:'جارٍ فحص الصورة…',pinsLbl:'الأطراف — سطر لكل طرف بصيغة "الجهة: الاسم" (left / right / top / bottom)',powerLbl:'التغذية (للمحاكي)',vccPin:'طرف التغذية',gndPin:'طرف الأرضي',minV:'أدنى جهد',maxV:'أعلى جهد',mA:'التيار mA',priceLbl:'السعر (ر.ع، اختياري)',addMine:'أضف إلى قطعي',removeMine:'احذف من قطعي',noImg:'تحليل الصور غير متاح هنا — أدخل الأطراف بنفسك.',
 where:'أين تشتريها',shopBest:'أفضل سعر معروف',shopEst:'تقديري',search:'بحث',noPrice:'تحقق من السعر',pickShop:'قائمة الأسعار',
 aiSet:'إعدادات الذكاء الاصطناعي',provAuto:'تلقائي (الأفضل المتاح)',provClaude:'Claude (مدمج)',provGemini:'Google Gemini — مفتاحك المجاني',provOR:'OpenRouter — مفتاحك المجاني',provRules:'قواعد مدمجة (بدون ذكاء اصطناعي)',keyLbl:'مفتاح API (يبقى في هذا المتصفح فقط)',modelLbl:'النموذج',
 keyNote:'داخل Claude تُحظر خدمات الذكاء الاصطناعي الخارجية، لذلك تعمل المفاتيح فقط عند تشغيل CircuitCraft على موقعه الخاص (مثل GitHub Pages). داخل Claude يُستخدم Claude المدمج.',
 modeClaude:'يستخدم Claude المدمج: لا حاجة لمفتاح — كل طلب يستهلك من استخدام المشاهد في Claude.',modeGemini:'يستخدم Google Gemini بمفتاحك.',modeOR:'يستخدم OpenRouter بمفتاحك.',modeRules:'يستخدم المصمم المدمج (قواعد). أضف مفتاحاً مجانياً في الإعدادات لتصاميم أذكى.',
 sound:'الصوت',water:'مستوى الماء',flame:'لهب',touch:'لمس',mPulse:'نبض',freq:'التردد',
 menuProjects:'مشاريعي',projTitle:'مشاريعي',menuReport:'تقرير المختبر (طباعة)',projSave:'حفظ المشروع الحالي',projNamePh:'اسم المشروع…',projEmpty:'لا توجد مشاريع محفوظة بعد — احفظ دائرتك بالأعلى.',projLoad:'فتح',projUpd:'تحديث',projDup:'نسخ'});
Object.assign(T.en,{codeTab:'Code',genNote:'Starter code written from your wiring. Edit it here, copy it, or let the assistant write the full program.',aiCodePh:'What should the program do? e.g. open the door servo when the button is pressed',aiCode:'Write full program with AI',dlCode:'Download',regen:'Rebuild from wiring',
 steps:'Step-by-step wiring',step:'Step',of:'of',prev:'Previous',next:'Next',connectTo:'Connect',allConn:'All connections',stepTip:'Do the power and ground wires first, then the signals. Tap a step to see the wire.',
 menuExamples:'Examples',menuShare:'Copy share link',shareOk:'Share link copied — anyone who opens it gets this circuit',shareClaude:'Share links work on the GitHub version. Here, use "Save circuit file" or the Share button of this page.',exTitle:'Start from an example',
 ex_cpsar:'CPSAR rover (Raspberry Pi 5 + ESP32)',ex_bb:'Blink an LED on a breadboard (Uno)',ex_servo:'Servo sweep with a knob (Uno)',ex_weather:'Weather station: DHT22 + OLED (ESP32)',ex_car:'Robot car with L298N (Uno)',ex_plant:'Plant watering: soil + relay (ESP32)',ex_alarm:'Motion alarm: PIR + buzzer (ESP32)',ex_parking:'Parking sensor: HC-SR04 + LED (Uno)',ex_stepper:'NEMA 17 stepper: A4988 (ESP32-C3)',ex_picosens:'Light & laser bench: BH1750 (Pico W)',ex_power:'Power monitor: INA219 + OLED (ESP32)'});
Object.assign(T.ar,{codeTab:'الكود',genNote:'كود مبدئي مكتوب من توصيلاتك. عدّله هنا أو انسخه أو دع المساعد يكتب البرنامج كاملاً.',aiCodePh:'ماذا يفعل البرنامج؟ مثال: افتح سيرفو الباب عند الضغط على الزر',aiCode:'اكتب البرنامج كاملاً بالذكاء الاصطناعي',dlCode:'تنزيل',regen:'أعد البناء من التوصيلات',
 steps:'التوصيل خطوة بخطوة',step:'خطوة',of:'من',prev:'السابق',next:'التالي',connectTo:'وصّل',allConn:'كل التوصيلات',stepTip:'ابدأ بأسلاك الطاقة والأرضي ثم الإشارات. اضغط خطوة لرؤية السلك.',
 menuExamples:'أمثلة',menuShare:'نسخ رابط المشاركة',shareOk:'تم نسخ الرابط — من يفتحه يحصل على هذه الدائرة',shareClaude:'روابط المشاركة تعمل في نسخة GitHub. هنا استخدم "حفظ ملف الدائرة" أو زر المشاركة لهذه الصفحة.',exTitle:'ابدأ من مثال',
 ex_cpsar:'مركبة CPSAR (راسبيري باي 5 + ESP32)',ex_bb:'وميض LED على لوحة تجارب (أونو)',ex_servo:'تحريك سيرفو بمقبض (أونو)',ex_weather:'محطة طقس: DHT22 + OLED (ESP32)',ex_car:'سيارة روبوت مع L298N (أونو)',ex_plant:'ري النباتات: تربة + ريليه (ESP32)',ex_alarm:'إنذار حركة: PIR + جرس (ESP32)',ex_parking:'حساس ركن: HC-SR04 + LED (أونو)',ex_stepper:'محرك خطوي NEMA 17 مع A4988 (ESP32-C3)',ex_picosens:'ضوء وليزر: BH1750 (Pico W)',ex_power:'مراقبة الطاقة: INA219 + OLED (ESP32)'});
Object.assign(T.en,{rDef:'Style default',rCurve:'Curved',rOrtho:'Square corners',rStraight:'Straight'});Object.assign(T.ar,{rDef:'حسب النمط',rCurve:'منحنية',rOrtho:'زوايا قائمة',rStraight:'مستقيمة'});

/* ================= boot ================= */
try{(JSON.parse(localStorage.getItem('cc2_custom')||'[]')).forEach(d=>registerCustom(d))}catch(e){}
let saved=null;try{saved=JSON.parse(localStorage.getItem('cc2_state')||'null')}catch(e){}
if(saved&&saved.st&&saved.st.parts){st=saved.st;st.parts=st.parts.filter(p=>PD[p.type]);st.parts.forEach(p=>p.props=p.props||Object.assign({},PROPS[p.type]||{}));uidN=nextUid();LANG=saved.lang||'en';curWire=saved.wire||'red';ROUTE=saved.route||'';TH=STYLES.find(s=>s.id==saved.style)||STYLES[0];if(saved.env)Object.assign(SIM.env,saved.env);if(saved.ctl)SIM.ctl=saved.ctl}
$('stage').style.background=TH.bg;if(mobile())side.classList.add('min');applyLang();
Object.assign(window,{setMake,PCBget:()=>PCB,netHi,checkDesign,netlistText,scopeState:scope,dmmData,setProbe:k=>{probe=k;scope.key=k;scope.pts=[];render();renderSim()},setProbe2:k=>{probe2=k;scope.key2=k;scope.pts2=[];render();renderSim()},addPart,addWire,changed,resim,renderSim,render,openProjects,exportReport});
let l3=null;function load3D(){if(l3)return l3;l3=Promise.all([fetch('p3d/meta.json').then(r=>r.json()),fetch('p3d/sprites.json').then(r=>r.json())]).then(([m,s])=>{window.SPRITE_DATA=s;P3D=m;if(TH.d3){fit();renderLib()}}).catch(()=>{l3=null;if(TH.d3)toast(LANG=='ar'?'تعذّر تحميل القطع ثلاثية الأبعاد':'Could not load the 3D parts')});return l3}
window.load3D=load3D;if(TH.d3)load3D();
if(!st.parts.length){loadCPSAR();hist.length=0}else{changed();setTimeout(fit,30)}
window.addEventListener('resize',()=>render());
window.CC={openPhoto,openExamples,openProjects,exportReport,buildReportHTML,packState,unpackState,loadBreadboardBlink,genCode:()=>genCode(st),registerCustom,setMode,loadCPSAR,runSim:()=>runSim(st),design,openTab,setStyle,fit,sheet};

/* ================= AI settings ================= */
function settingsHTML(){const P=PROV;const opt=(v,l,dis)=>`<label class="chk" style="margin:4px 0"><input type="radio" name="prov" value="${v}" ${P.kind==v?'checked':''} ${dis?'disabled':''}><span>${l}</span></label>`;
 return`<details class="box" style="margin-top:14px" ${P.kind!='auto'&&P.kind!='claude'?'open':''}><summary style="cursor:pointer;font-weight:650">⚙ ${t('aiSet')}</summary><div style="margin-top:8px">
 ${opt('auto',t('provAuto'))}${IN_CLAUDE?opt('claude',t('provClaude')):''}${opt('gemini',t('provGemini'))}${opt('openrouter',t('provOR'))}${opt('rules',t('provRules'))}
 ${IN_CLAUDE?`<div class="msg info" style="cursor:default">${t('keyNote')}</div>`:''}
 <div id="gBox" style="display:${P.kind=='gemini'||(P.kind=='auto'&&!IN_CLAUDE)?'grid':'none'};gap:6px;margin-top:8px"><b>Google Gemini</b><label class="muted">${t('keyLbl')}</label><input class="txt" id="gKey" type="password" autocomplete="off" value="${esc(P.gemini.key)}" placeholder="AIza…"><label class="muted">${t('modelLbl')}</label><input class="txt" id="gModel" value="${esc(P.gemini.model)}"><a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noopener">${LANG=='ar'?'احصل على مفتاح Gemini مجاني ↗':'Get a free Gemini key ↗'}</a></div>
 <div id="oBox" style="display:${P.kind=='openrouter'?'grid':'none'};gap:6px;margin-top:8px"><b>OpenRouter</b><label class="muted">${t('keyLbl')}</label><input class="txt" id="oKey" type="password" autocomplete="off" value="${esc(P.openrouter.key)}" placeholder="sk-or-…"><label class="muted">${t('modelLbl')} (…:free)</label><input class="txt" id="oModel" value="${esc(P.openrouter.model)}" placeholder="vendor/model-name:free"><a href="https://openrouter.ai/models?max_price=0" target="_blank" rel="noopener">${LANG=='ar'?'قائمة النماذج المجانية ↗':'List of free models ↗'}</a></div>
 </div></details>`}
function bindSettings(){document.querySelectorAll('input[name=prov]').forEach(r=>r.onchange=()=>{PROV.kind=r.value;saveProv();renderAI()});
 const bind=(id,obj,k)=>{const e=$(id);if(e)e.onchange=()=>{PROV[obj][k]=e.value.trim();saveProv();renderAI()}};bind('gKey','gemini','key');bind('gModel','gemini','model');bind('oKey','openrouter','key');bind('oModel','openrouter','model')}
function offlineReview(){const r=SIM.res;const ws=r?r.warn.filter(w=>w.lvl!='info'):[];const pn=u=>{const p=st.parts.find(q=>q.uid==u);return p?p.label:''};
 return(LANG=='ar'?'فحص المحاكي (بدون ذكاء اصطناعي):\n':'Simulator check (no AI):\n')+(ws.length?ws.map(w=>`- ${pn(w.uid)}: ${w.txt}`).join('\n'):(LANG=='ar'?'- لا توجد مشاكل: كل القطع ضمن حدودها.':'- No problems: every part is within its ratings.'))}

/* ================= part from a photo ================= */
let ph={file:null,blob:null,img:null,aspect:1,def:null,busy:false};
function loadImage(file){return new Promise((res,rej)=>{const u=URL.createObjectURL(file),im=new Image();im.onload=()=>{const mk=(max,q)=>{const k=Math.min(1,max/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);return c};
  const small=mk(360),big=mk(1024);big.toBlob(b=>{res({img:small.toDataURL('image/jpeg',.82),blob:b,aspect:im.width/im.height});URL.revokeObjectURL(u)},'image/jpeg',.85)};im.onerror=()=>{URL.revokeObjectURL(u);rej(new Error('Could not read that image'))};im.src=u})}
function openPhoto(){ph={file:null,blob:null,img:null,aspect:1,def:null,busy:false,err:''};renderPhoto();$('pmodal').classList.add('on')}
function defToForm(d){return{name:d.en,cat:d.realCat||'sensor',pins:d.pins.map(p=>`${{l:'left',r:'right',t:'top',b:'bottom'}[p.s]}: ${p.n}`).join('\n'),vcc:d.pwr?d.pwr.vcc:'',gnd:d.pwr?d.pwr.gnd:'',min:d.pwr?d.pwr.min:3.3,max:d.pwr?d.pwr.max:5.5,mA:d.pwr?d.pwr.mA:20,price:d.p||'',desc:d.d[0],specs:d.sp,q:d.q}}
function formToInfo(){const g=id=>($(id)||{}).value||'';return{name:g('fName')||'My part',category:g('fCat'),description:ph.form&&ph.form.desc,specs:ph.form&&ph.form.specs,search:ph.form&&ph.form.q,price_omr:+g('fPrice')||0,
 pins:g('fPins').split('\n').map(l=>l.trim()).filter(Boolean).map(l=>{const m=l.match(/^(left|right|top|bottom)\s*[:\-]\s*(.+)$/i);return m?{side:m[1].toLowerCase(),name:m[2].trim()}:{side:'bottom',name:l}}),
 power:{vcc:g('fVcc'),gnd:g('fGnd'),min:+g('fMin')||3.3,max:+g('fMax')||5.5,abs:(+g('fMax')||5.5)+0.5,mA:+g('fmA')||20}}}
function renderPhoto(){const el=$('pbody');const md=aiMode();const f=ph.form;
 let h=`<p class="muted" style="margin-top:0">${t('photoStep')}</p><div class="row" style="align-items:flex-start;gap:12px"><label class="btn" style="cursor:pointer">📷 ${LANG=='ar'?'اختر صورة':'Choose photo'}<input type="file" id="pFile" accept="image/*" capture="environment" hidden></label>${ph.img?`<img src="${ph.img}" alt="" style="max-height:110px;border-radius:10px;border:1px solid var(--bd)">`:''}</div>`;
 if(ph.img&&!f){h+=`<label class="muted" style="display:block;margin-top:10px">${t('photoHint')}</label><input class="txt" id="pHint" placeholder="HC-SR501, relay module…">
  <div class="row" style="margin-top:10px">${md!='rules'?`<button class="btn pri" id="pAI" ${ph.busy?'disabled':''}>✨ ${t('identify')}</button>`:''}<button class="btn" id="pMan">${t('manual')}</button></div>${md=='rules'?`<p class="muted">${t('modeRules')}</p>`:''}${ph.busy?`<div class="out">${t('analyzing')}</div>`:''}`}
 if(ph.err)h+=`<div class="msg warn">${esc(ph.err)}</div>`;
 if(f){h+=`<div style="display:grid;grid-template-columns:minmax(0,1fr);gap:8px;margin-top:12px">
  <div id="pPrev" style="background:${TH.bg};border-radius:12px;padding:6px"></div>
  <label class="muted">${t('label')}</label><input class="txt" id="fName" value="${esc(f.name)}">
  <label class="muted">${t('cat')}</label><select class="txt" id="fCat">${Object.keys(CATS).filter(c=>c!='custom').map(c=>`<option value="${c}" ${c==f.cat?'selected':''}>${catName(c)}</option>`).join('')}</select>
  <label class="muted">${t('pinsLbl')}</label><textarea id="fPins" style="min-height:130px;font-family:Consolas,monospace;font-size:14px">${esc(f.pins)}</textarea>
  <b style="margin-top:6px">${t('powerLbl')}</b><div class="row"><div style="flex:1 1 120px"><label class="muted">${t('vccPin')}</label><input class="txt" id="fVcc" value="${esc(f.vcc)}"></div><div style="flex:1 1 120px"><label class="muted">${t('gndPin')}</label><input class="txt" id="fGnd" value="${esc(f.gnd)}"></div></div>
  <div class="row"><div style="flex:1 1 70px"><label class="muted">${t('minV')}</label><input class="txt" id="fMin" type="number" step="0.1" value="${f.min}"></div><div style="flex:1 1 70px"><label class="muted">${t('maxV')}</label><input class="txt" id="fMax" type="number" step="0.1" value="${f.max}"></div><div style="flex:1 1 70px"><label class="muted">${t('mA')}</label><input class="txt" id="fmA" type="number" step="1" value="${f.mA}"></div></div>
  <label class="muted">${t('priceLbl')}</label><input class="txt" id="fPrice" type="number" step="0.001" value="${f.price}">
  <button class="btn pri" id="pAdd" style="justify-content:center">＋ ${t('addMine')}</button></div>`}
 el.innerHTML=h;
 $('pFile').onchange=async e=>{const file=e.target.files[0];if(!file)return;try{const r=await loadImage(file);Object.assign(ph,{blob:r.blob,img:r.img,aspect:r.aspect,form:null,err:''})}catch(err){ph.err=err.message}renderPhoto()};
 if($('pMan'))$('pMan').onclick=()=>{ph.form={name:($('pHint')||{}).value||'My part',cat:'sensor',pins:'bottom: VCC\nbottom: GND\nbottom: OUT',vcc:'VCC',gnd:'GND',min:3.3,max:5.5,mA:20,price:''};renderPhoto()};
 if($('pAI'))$('pAI').onclick=identifyPhoto;
 if(f){const upd=()=>{const d=buildCustomDef(formToInfo(),ph.img,ph.aspect);ph.def=d;$('pPrev').innerHTML=partPreview(d,TH,'prev')};['fName','fPins','fVcc','fGnd'].forEach(id=>$(id).oninput=upd);upd();
  $('pAdd').onclick=()=>{const d=buildCustomDef(formToInfo(),ph.img,ph.aspect);if(!d.pins.length){ph.err=LANG=='ar'?'أضف طرفاً واحداً على الأقل':'Add at least one pin';renderPhoto();return}registerCustom(d);saveCustom();snap();const p=addPart(d.id);sel={p:p.uid};curCat='all';changed();renderLib();$('pmodal').classList.remove('on');toast('+ '+d.en);if(SIM.on)resim()}}}
async function identifyPhoto(){const hint=($('pHint')||{}).value||'';ph.busy=true;ph.err='';renderPhoto();
 try{if(aiMode()=='claude'){const lim=await AI.sample.limits().catch(()=>null);if(!lim||!lim.images)throw{code:'images_unavailable'}}
  const info=await aiJSON(photoPrompt(hint),{images:[ph.blob]});if(info&&info.error)throw{code:'not_part',message:String(info.error)};
  const d=buildCustomDef(info,ph.img,ph.aspect);ph.form=Object.assign(defToForm(d),{desc:d.d[0],specs:d.sp,q:d.q})}
 catch(e){ph.err=e&&e.code=='images_unavailable'?t('noImg'):e&&e.code=='not_part'?e.message:aiErrText(e);
  if(!ph.form)ph.form={name:hint||'My part',cat:'sensor',pins:'bottom: VCC\nbottom: GND\nbottom: OUT',vcc:'VCC',gnd:'GND',min:3.3,max:5.5,mA:20,price:''}}
 ph.busy=false;renderPhoto()}
function saveCustom(){try{localStorage.setItem('cc2_custom',JSON.stringify(PARTS.filter(d=>d.custom)))}catch(e){toast(LANG=='ar'?'المتصفح ممتلئ — احفظ ملف الدائرة':'Browser storage is full — save the circuit file')}}
function removeCustom(id){snap();st.wires=st.wires.filter(w=>{const a=st.parts.find(p=>p.uid==w.a.p),b=st.parts.find(p=>p.uid==w.b.p);return a&&b&&a.type!=id&&b.type!=id});st.parts=st.parts.filter(p=>p.type!=id);
 const i=PARTS.findIndex(d=>d.id==id);if(i>=0)PARTS.splice(i,1);delete PD[id];delete MODELS[id];delete MODS[id];saveCustom();sel=null;changed();renderLib()}
$('pClose').onclick=()=>$('pmodal').classList.remove('on');$('pmodal').onclick=e=>{if(e.target.id=='pmodal')e.currentTarget.classList.remove('on')};

/* ================= code tab ================= */
let codeState={code:'',file:'',lang:'',edited:false,busy:false,err:'',goal:''};
function renderCode(fromChange){const el=$('p-code');if(fromChange&&codeState.edited)return;
 if(!codeState.edited){const g=genCode(st);codeState.code=g.code;codeState.file=g.file;codeState.lang=g.lang}
 const md=aiMode();
 el.innerHTML=`<p class="muted" style="margin-top:0">${t('genNote')}</p>
 <div class="row" style="margin-bottom:8px"><span class="pill">${codeState.lang=='arduino'?'Arduino C++':codeState.lang=='micropython'?'MicroPython':codeState.lang=='python'?'Python (gpiozero)':'—'} · ${esc(codeState.file)}</span><button class="btn sm" id="cCopy">${t('copy')}</button><button class="btn sm" id="cDl">⬇ ${t('dlCode')}</button>${codeState.edited?`<button class="btn sm" id="cRegen">↺ ${t('regen')}</button>`:''}</div>
 <textarea id="cBox" spellcheck="false" style="min-height:300px;font-family:Consolas,Menlo,monospace;font-size:13px;line-height:1.45;white-space:pre;background:#0b0d12"></textarea>
 <div class="box" style="margin-top:10px"><textarea id="cGoal" style="min-height:60px" placeholder="${t('aiCodePh')}">${esc(codeState.goal)}</textarea>
 <div class="row" style="margin-top:8px"><button class="btn pri" id="cAI" ${codeState.busy||md=='rules'?'disabled':''}>✨ ${t('aiCode')}</button>${codeState.busy?`<button class="btn" id="cStop">■ ${t('stopBtn')}</button>`:''}</div>${md=='rules'?`<p class="muted">${t('modeRules')}</p>`:''}${codeState.err?`<div class="msg warn">${esc(codeState.err)}</div>`:''}</div>`;
 const box=$('cBox');box.value=codeState.code;box.oninput=()=>{codeState.code=box.value;codeState.edited=true};
 $('cCopy').onclick=async()=>{try{await navigator.clipboard.writeText(box.value);toast(t('copied'))}catch(e){box.select()}};
 $('cDl').onclick=()=>dl(codeState.file,box.value,'text/plain');if($('cRegen'))$('cRegen').onclick=()=>{codeState.edited=false;renderCode()};
 $('cGoal').oninput=e=>codeState.goal=e.target.value;
 $('cAI').onclick=async()=>{codeState.busy=true;codeState.err='';AI.ctl=new AbortController();renderCode();$('cBox').value=t('thinking');
  try{const txt=await aiText(codePrompt(codeState.goal,codeState.code),{signal:AI.ctl.signal,onText:({text})=>{const b=$('cBox');if(b)b.value=text}});
   codeState.code=String(txt).replace(/^```[a-zA-Z+]*\n?/,'').replace(/\n?```\s*$/,'');codeState.edited=true}
  catch(e){if(!e||e.code!='cancelled')codeState.err=aiErrText(e)}codeState.busy=false;renderCode()};
 if($('cStop'))$('cStop').onclick=()=>AI.ctl&&AI.ctl.abort()}

/* ================= examples (visual SVG previews) ================= */
const EXAMPLES=[
 ['cpsar',()=>loadCPSAR()],
 ['bb',()=>loadBreadboardBlink()],
 ['stepper','NEMA 17 stepper with A4988 on ESP32-C3'],
 ['picosens','BH1750 light sensor and laser on Pico W'],
 ['power','INA219 power monitor and OLED on ESP32'],
 ['parking','Parking sensor with HC-SR04 ultrasonic and LED on Arduino Uno'],
 ['servo','servo door with button on Arduino Uno'],
 ['weather','weather station with temperature humidity and oled on ESP32'],
 ['car','robot car with arduino uno'],
 ['plant','plant watering with soil sensor and pump relay on ESP32'],
 ['alarm','motion alarm with buzzer and led on ESP32']
];
function buildExamplePreview(key,spec){
 const savedSt=st,savedCtl=SIM.ctl,savedDmg=SIM.dmg,savedUid=uidN,prevSnap=window.snap;
 try{
  st={parts:[],wires:[]};SIM.ctl={};SIM.dmg={};window.snap=()=>{};
  const th=STYLES.find(s=>s.id=='schem')||TH;
  let s;
  if(typeof spec=='function'){
   // Build lightweight preview without mutating history/DOM
   if(key=='cpsar'){s={parts:[{uid:1,type:'rpi5',x:0,y:0,rot:0,label:'Pi 5',props:{}},{uid:2,type:'nanoesp32',x:190,y:250,rot:0,label:'ESP32',props:{}},{uid:3,type:'esc45',x:400,y:20,rot:0,label:'ESC',props:{}},{uid:4,type:'vl53l0x',x:420,y:240,rot:0,label:'VL53',props:{}}],wires:[{id:'p1',a:{p:1,i:0},b:{p:2,i:0},c:'grey'},{id:'p2',a:{p:1,i:31},b:{p:3,i:0},c:'yellow'},{id:'p3',a:{p:2,i:22},b:{p:4,i:3},c:'green'}]}}
   else{s={parts:[{uid:1,type:'uno',x:0,y:0,rot:0,label:'Uno',props:{}},{uid:2,type:'breadboard',x:320,y:0,rot:0,label:'BB',props:{}},{uid:3,type:'led',x:440,y:40,rot:0,label:'LED',props:{}},{uid:4,type:'resistor',x:370,y:60,rot:0,label:'220Ω',props:{r:220}}],wires:[{id:'p1',a:{p:1,i:4},b:{p:2,i:1},c:'yellow'},{id:'p2',a:{p:1,i:3},b:{p:2,i:8},c:'black'}]}}
  } else {
   const plan=offlineDesign(spec),pMap={},ns={parts:[],wires:[]};let u=1;
   for(const x of plan.parts){if(!PD[x.type])continue;const p={uid:u++,type:x.type,x:0,y:0,rot:0,label:x.label||'',props:Object.assign({},PROPS[x.type]||{},x.props||{})};pMap[x.ref]=p;ns.parts.push(p)}
   layout(ns.parts);
   const used={};const pr=q=>{const k=q.indexOf('.');if(k<0)return null;const p=pMap[q.slice(0,k)];if(!p)return null;const i=resolvePin(p.type,q.slice(k+1),used);if(i<0)return null;used[p.type+i]=(used[p.type+i]||0)+1;return{p:p.uid,i}};
   for(const w of plan.wires){const a=pr(w.from),b=pr(w.to);if(a&&b)ns.wires.push({id:'pw'+(u++),a,b,c:WC[w.color]?w.color:'green'})}
   s=ns;
  }
  const vb=sceneBounds(s);
  return`<svg viewBox="${vb.x} ${vb.y} ${vb.w} ${vb.h}" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">${scene(s,th,{pid:'ex'+key,vb})}</svg>`;
 }catch(e){return''}finally{window.snap=prevSnap;st=savedSt;SIM.ctl=savedCtl;SIM.dmg=savedDmg;uidN=savedUid}}
function openExamples(){const g=$('sgrid');$('modal').querySelector('h3').textContent=t('exTitle');
 g.innerHTML=EXAMPLES.map(([k,spec])=>`<button class="scard" data-ex="${k}">${buildExamplePreview(k,spec)}<div><b>${esc(t('ex_'+k))}</b></div></button>`).join('');
 g.onclick=e=>{const b=e.target.closest('[data-ex]');if(!b)return;const ex=EXAMPLES.find(x=>x[0]==b.dataset.ex);$('modal').classList.remove('on');g.onclick=styleClick;$('modal').querySelector('h3').textContent=t('pickStyle');
  if(typeof ex[1]=='function')ex[1]();else{applyPlan(offlineDesign(ex[1]),false);uidN=nextUid();changed();setTimeout(fit,40)}codeState.edited=false;toast(t('ex_'+ex[0]))};
 $('modal').classList.add('on')}

/* ================= multi-project manager ================= */
function loadProjs(){try{return JSON.parse(localStorage.getItem('cc2_projects')||'[]')}catch(e){return[]}}
function saveProjs(list){try{localStorage.setItem('cc2_projects',JSON.stringify(list))}catch(e){toast('Storage full')}}
function renderProjects(){const el=$('prbody');if(!el)return;const list=loadProjs(),ar=LANG=='ar';
 const defName=(st.parts.find(p=>BOARDS[p.type])||st.parts[0]||{label:'Circuit'}).label;
 el.innerHTML=`<div class="row" style="margin-bottom:10px"><input class="txt" id="prName" style="flex:1 1 200px" placeholder="${t('projNamePh')}" value="${esc(defName)}"><button class="btn pri" id="prSave">💾 ${t('projSave')}</button></div>
 ${list.length?`<div class="plist">${list.map((p,i)=>`<div class="pitem"><div><b>${esc(p.name)}</b><small>${p.st.parts.length} ${ar?'قطع':'parts'} · ${p.st.wires.length} ${ar?'أسلاك':'wires'} · ${esc(new Date(p.ts).toLocaleString())}</small></div><div class="row" style="gap:4px"><button class="btn sm go" data-pr="load" data-i="${i}">${t('projLoad')}</button><button class="btn sm" data-pr="upd" data-i="${i}">${t('projUpd')}</button><button class="btn sm" data-pr="dup" data-i="${i}">${t('projDup')}</button><button class="btn sm" data-pr="del" data-i="${i}">🗑</button></div></div>`).join('')}</div>`:`<p class="muted">${t('projEmpty')}</p>`}`;
 $('prSave').onclick=()=>{const nm=($('prName').value||'Untitled').trim();const L=loadProjs();L.unshift({id:'p'+Date.now(),name:nm,ts:Date.now(),style:TH.id,st:JSON.parse(JSON.stringify(st)),ctl:JSON.parse(JSON.stringify(SIM.ctl)),env:JSON.parse(JSON.stringify(SIM.env))});saveProjs(L);renderProjects();toast(ar?'تم الحفظ':'Project saved')};
 el.querySelectorAll('[data-pr]').forEach(b=>b.onclick=()=>{const i=+b.dataset.i,a=b.dataset.pr,L=loadProjs(),p=L[i];if(!p)return;
  if(a=='load'){snap();st=JSON.parse(JSON.stringify(p.st));st.parts=st.parts.filter(q=>PD[q.type]);if(p.ctl)SIM.ctl=JSON.parse(JSON.stringify(p.ctl));if(p.env)Object.assign(SIM.env,p.env);SIM.dmg={};uidN=nextUid();if(p.style)setStyle(p.style);sel=null;changed();fit();$('projmodal').classList.remove('on');toast(p.name)}
  else if(a=='upd'){p.st=JSON.parse(JSON.stringify(st));p.style=TH.id;p.ctl=JSON.parse(JSON.stringify(SIM.ctl));p.env=JSON.parse(JSON.stringify(SIM.env));p.ts=Date.now();saveProjs(L);renderProjects();toast(ar?'تم التحديث':'Updated')}
  else if(a=='dup'){L.splice(i+1,0,{...JSON.parse(JSON.stringify(p)),id:'p'+Date.now(),name:p.name+' (copy)',ts:Date.now()});saveProjs(L);renderProjects()}
  else if(a=='del'){L.splice(i,1);saveProjs(L);renderProjects()}})}
function openProjects(){renderProjects();$('projmodal').classList.add('on')}

/* ================= printable lab report ================= */
function buildReportHTML(){
 runSim(st);const vb=sceneBounds(st);vb.y-=20;vb.h+=24;
 const schemTh=STYLES.find(s=>s.id=='schem')||TH;
 const svgMain=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb.x} ${vb.y} ${vb.w} ${vb.h}" style="width:100%;max-height:420px;border:1px solid #cbd5e1;border-radius:8px">${scene(st,TH,{pid:'rp1',vb,sim:SIM.res})}</svg>`;
 const svgSch=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb.x} ${vb.y} ${vb.w} ${vb.h}" style="width:100%;max-height:380px;border:1px solid #cbd5e1;border-radius:8px">${scene(st,schemTh,{pid:'rp2',vb})}</svg>`;
 const erc=checkDesign(),simW=(SIM.res?SIM.res.warn:[]).filter(w=>w.lvl!='info');
 const rows=bomRows();let tot=0;const bomTr=rows.map(r=>{const u=unitFor(r.d);tot+=u.p*r.q;return`<tr><td>${esc(r.d.en)}</td><td>${r.q}</td><td>${u.p.toFixed(3)}</td><td>${(u.p*r.q).toFixed(3)}</td><td>${esc(u.src)}</td></tr>`}).join('');
 const wrTr=connSteps().map((x,i)=>`<tr><td>${i+1}</td><td>${esc(x.a)}</td><td>${esc(x.b)}</td><td>${esc(x.c)}</td></tr>`).join('');
 const cd=genCode(st);const title=(st.parts.find(p=>BOARDS[p.type])||{label:'CircuitCraft Project'}).label+' — Lab Report';
 return`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>${esc(title)}</title>
<style>body{font:13.5px/1.5 system-ui,-apple-system,sans-serif;color:#0f172a;max-width:960px;margin:24px auto;padding:0 20px}h1{margin:0 0 4px}h2{border-bottom:1px solid #cbd5e1;padding-bottom:4px;margin-top:26px}table{width:100%;border-collapse:collapse;margin:10px 0}th,td{border:1px solid #cbd5e1;padding:6px 8px;text-align:left}th{background:#f1f5f9}pre{background:#f8fafc;border:1px solid #cbd5e1;border-radius:6px;padding:12px;overflow:auto;font:12px ui-monospace,monospace}.meta{color:#475569;margin-bottom:16px}.ok{color:#15803d;font-weight:600}.bad{color:#b91c1c}@media print{.noprint{display:none}body{margin:0}}</style></head><body>
<div class="noprint" style="margin-bottom:12px"><button onclick="window.print()" style="padding:8px 16px;font:inherit;cursor:pointer">Print / Save as PDF</button></div>
<h1>${esc(title)}</h1><div class="meta">Generated by CircuitCraft · ${new Date().toLocaleString()} · ${st.parts.length} parts · ${st.wires.length} wires</div>
<h2>1. Circuit Diagram</h2>${svgMain}<h2>2. Schematic View</h2>${svgSch}
<h2>3. Design Check (ERC v2) &amp; Simulation</h2>${erc.length||simW.length?`<ul>${erc.concat(simW).map(x=>`<li class="${x.lvl=='err'?'bad':''}">[${esc(x.lvl)}] ${esc(x.txt)}</li>`).join('')}</ul>`:`<p class="ok">✓ No wiring or electrical violations detected.</p>`}
<h2>4. Bill of Materials (OMR)</h2><table><tr><th>Part</th><th>Qty</th><th>Unit (OMR)</th><th>Subtotal</th><th>Source</th></tr>${bomTr}<tr><th colspan="3">Estimated Total</th><th colspan="2">${tot.toFixed(3)} OMR</th></tr></table>
<h2>5. Step-by-Step Wiring</h2><table><tr><th>#</th><th>From</th><th>To</th><th>Wire</th></tr>${wrTr}</table>
<h2>6. Generated Starter Code (${esc(cd.file)})</h2><pre>${esc(cd.code)}</pre></body></html>`}
function exportReport(){inlineSprites().then(()=>dl('circuitcraft-lab-report-'+new Date().toISOString().slice(0,10)+'.html',buildReportHTML(),'text/html'))}
const styleClick=$('sgrid').onclick;
$('bStyle').onclick=()=>{$('sgrid').onclick=styleClick;$('modal').querySelector('h3').textContent=t('pickStyle');renderGallery();$('modal').classList.add('on')};
function loadBreadboardBlink(){snap();st={parts:[],wires:[]};sel=null;SIM.dmg={};SIM.ctl={};
 const usb=addPart('usb5v',-150,60,'USB 5V (laptop)'),uno=addPart('uno',0,0,'Arduino Uno'),bb=addPart('breadboard',340,0,'Breadboard');
 const c=15;const led=addPart('led',bb.x+20+(c-1)*10-10,bb.y+40,'LED');const r=addPart('resistor',bb.x+20+(c-1)*10-80,bb.y+60,'R1');r.props.r=220;
 const pi=(p,n)=>PD[p.type].pins.findIndex(q=>q.n==n);
 addWire({p:usb.uid,i:pi(usb,'USB plug')},{p:uno.uid,i:pi(uno,'USB-B')},'grey');
 addWire({p:uno.uid,i:pi(uno,'D13')},{p:bb.uid,i:pi(bb,'a'+(c-8))},'yellow');addWire({p:uno.uid,i:pi(uno,'GND')},{p:bb.uid,i:pi(bb,'a'+(c+1))},'black');
 changed();setTimeout(fit,40)}

/* ================= share link (GitHub version) ================= */
async function packState(){const json=JSON.stringify({v:3,style:TH.id,st,custom:PARTS.filter(d=>d.custom&&st.parts.some(p=>p.type==d.id))});
 const cs=new CompressionStream('deflate-raw');const w=cs.writable.getWriter();w.write(new TextEncoder().encode(json));w.close();const buf=new Uint8Array(await new Response(cs.readable).arrayBuffer());
 let b='';for(let i=0;i<buf.length;i+=8192)b+=String.fromCharCode.apply(null,buf.subarray(i,i+8192));return btoa(b).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
async function unpackState(s){const bin=atob(s.replace(/-/g,'+').replace(/_/g,'/'));const u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);
 const ds=new DecompressionStream('deflate-raw');const w=ds.writable.getWriter();w.write(u);w.close();return JSON.parse(await new Response(ds.readable).text())}
async function shareLink(){if(IN_CLAUDE){toast(t('shareClaude'),4200);return}
 try{const url=location.origin+location.pathname+'#c='+await packState();try{await navigator.clipboard.writeText(url);toast(t('shareOk'),3000)}catch(e){prompt('Copy this link',url)}history.replaceState(null,'','#c='+url.split('#c=')[1])}catch(e){toast('Share failed: '+e.message,3000)}}
(async()=>{if(!location.hash.startsWith('#c='))return;try{const j=await unpackState(location.hash.slice(3));(j.custom||[]).forEach(d=>registerCustom(d));st=j.st;st.parts=st.parts.filter(p=>PD[p.type]);uidN=nextUid();if(j.style)setStyle(j.style);SIM.dmg={};changed();setTimeout(fit,40)}catch(e){toast('Could not open the shared circuit',3000)}})();

/* ================= installable app (GitHub Pages) ================= */
if(!IN_CLAUDE&&'serviceWorker' in navigator&&location.protocol=='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
}
