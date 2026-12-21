"use strict";
/* ================= i18n ================= */
const T={
en:{appName:'CircuitCraft',rDef:'Wires: style default',rCurve:'Wires: curved',rOrtho:'Wires: square',rStraight:'Wires: straight',styles:'Style',example:'CPSAR example',new:'New',undo:'Undo',exportSvg:'Export SVG',exportPng:'Export PNG',save:'Save',open:'Open',library:'Parts',inspector:'Inspector',bom:'Cost',connections:'Wiring',pickStyle:'Choose a drawing style (26)',search:'Search 86 parts…',all:'All',specs:'Specifications',pinout:'Pinout',datasheet:'Datasheet / docs',price:'Price',approx:'estimate',total:'Total',qty:'Qty',unit:'Unit',sub:'Subtotal',part:'Part',from:'From',to:'To',wire:'Wire',rotate:'Rotate',dup:'Duplicate',del:'Delete',label:'Label',csv:'Download CSV',connected:'Connected to',none:'—',hintIdle:'Tap a part in Parts to add it · drag to move · tap a pin, then another pin to wire',hintPend:'Now tap the second pin (tap empty space to cancel)',noSel:'Nothing selected. Tap a part or wire on the canvas.',newWire:'Colour for new wires',tips:'Tips',tip1:'Tap a pin, then a second pin, to draw a wire.',tip2:'Drag empty space to pan · pinch or scroll to zoom.',tip3:'Keys: Space simulate · R rotate · Del delete · Ctrl+Z/Y undo/redo · ? all shortcuts.',emptyBom:'Add parts to see the bill of materials.',emptyConn:'No wires yet.',priceNote:'Prices in Omani rials (OMR). Prices without ≈ are from Oasis Tech Oman (checked Dec 2026); ≈ marks estimates — check before buying.',confirmNew:'Clear the canvas?',pins:'pins',wireColor:'Wire colour',cat:'Category',desc:'About',loaded:'CPSAR circuit loaded',styleN:'Style'},
ar:{appName:'سيركت كرافت',rDef:'الأسلاك: حسب النمط',rCurve:'الأسلاك: منحنية',rOrtho:'الأسلاك: زوايا قائمة',rStraight:'الأسلاك: مستقيمة',styles:'النمط',example:'مثال CPSAR',new:'جديد',undo:'تراجع',exportSvg:'تصدير SVG',exportPng:'تصدير PNG',save:'حفظ',open:'فتح',library:'القطع',inspector:'الخصائص',bom:'التكلفة',connections:'التوصيلات',pickStyle:'اختر نمط الرسم (26)',search:'ابحث في أكثر من 60 قطعة…',all:'الكل',specs:'المواصفات',pinout:'الأطراف',datasheet:'ورقة البيانات',price:'السعر',approx:'تقديري',total:'المجموع',qty:'الكمية',unit:'السعر',sub:'المجموع الفرعي',part:'القطعة',from:'من',to:'إلى',wire:'السلك',rotate:'تدوير',dup:'تكرار',del:'حذف',label:'الاسم',csv:'تنزيل CSV',connected:'متصل بـ',none:'—',hintIdle:'اضغط على قطعة لإضافتها · اسحب للتحريك · اضغط طرفاً ثم طرفاً آخر للتوصيل',hintPend:'الآن اضغط الطرف الثاني (اضغط مكاناً فارغاً للإلغاء)',noSel:'لا يوجد تحديد. اضغط على قطعة أو سلك.',newWire:'لون الأسلاك الجديدة',tips:'نصائح',tip1:'اضغط طرفاً ثم طرفاً ثانياً لرسم سلك.',tip2:'اسحب المساحة الفارغة للتنقل · قرّب بإصبعين أو بعجلة الفأرة.',tip3:'المفاتيح: R تدوير · Del حذف · Ctrl+Z تراجع.',emptyBom:'أضف قطعاً لعرض قائمة المواد.',emptyConn:'لا توجد أسلاك بعد.',priceNote:'الأسعار بالريال العماني. الأسعار بدون ≈ من متجر Oasis Tech Oman (ديسمبر 2026)، و≈ تعني سعراً تقديرياً — تحقق قبل الشراء.',confirmNew:'مسح لوحة الرسم؟',pins:'طرف',wireColor:'لون السلك',cat:'الفئة',desc:'نبذة',loaded:'تم تحميل دائرة CPSAR',styleN:'النمط'}};
const SPK={Voltage:'الجهد',Logic:'المنطق',Interface:'الواجهة',Range:'المدى',Accuracy:'الدقة',CPU:'المعالج',RAM:'الذاكرة',Flash:'الذاكرة الوميضية',Wireless:'اللاسلكي',GPIO:'المنافذ',Current:'التيار',Torque:'العزم',Speed:'السرعة',Capacity:'السعة',Output:'الخرج',Resolution:'الدقة',Note:'ملاحظة',Frequency:'التردد',Angle:'الزاوية',Power:'القدرة','I2C address':'عنوان I2C',Sensor:'الحساس',Type:'النوع',Input:'الدخل',Size:'الحجم',Camera:'الكاميرا',Weight:'الوزن'};
let LANG='en';
const t=k=>(T[LANG]&&T[LANG][k])||T.en[k]||k;

/* ================= colour utils ================= */
const hx=c=>{c=String(c).replace('#','');if(c.length==3)c=c.split('').map(x=>x+x).join('');return[0,2,4].map(i=>parseInt(c.substr(i,2),16))};
const toHex=a=>'#'+a.map(v=>Math.round(Math.max(0,Math.min(255,v))).toString(16).padStart(2,'0')).join('');
const mix=(a,b,k)=>{const A=hx(a),B=hx(b);return toHex(A.map((v,i)=>v+(B[i]-v)*k))};
const lum=c=>{const[r,g,b]=hx(c);return(.299*r+.587*g+.114*b)/255};
const esc=s=>String(s).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));

/* ================= wire colours ================= */
const WIRES=[['red','#e53935','أحمر'],['black','#222222','أسود'],['yellow','#f4c20d','أصفر'],['orange','#fb8c00','برتقالي'],['green','#2e9e48','أخضر'],['blue','#1e6fe0','أزرق'],['purple','#8e44ad','بنفسجي'],['white','#f2f2f2','أبيض'],['brown','#7b4a2a','بني'],['grey','#8a8f98','رمادي']];
const WC=Object.fromEntries(WIRES.map(w=>[w[0],w[1]]));
const wName=k=>{const w=WIRES.find(x=>x[0]==k);return w?(LANG=='ar'?w[2]:w[0]):k};

/* ================= categories ================= */
const CATS={mcu:['Boards & microcontrollers','اللوحات والمتحكمات'],sensor:['Sensors','الحساسات'],act:['Motors & actuators','المحركات والمشغلات'],power:['Power','الطاقة'],display:['Displays','الشاشات'],comm:['Communication','الاتصالات'],space:['Space & drones','الفضاء والدرون'],passive:['Basic components','المكونات الأساسية'],custom:['My parts (from photos)','قطعي (من الصور)']};
const catName=c=>CATS[c][LANG=='ar'?1:0];

/* ================= pin helpers ================= */
const R_=(names,x0,y,dx,s,lo)=>names.map((n,i)=>({n,x:x0+i*dx,y,s,lo:!!lo}));
const C_=(names,x,y0,dy,s,lo)=>names.map((n,i)=>({n,x,y:y0+i*dy,s,lo:!!lo}));
function BB_PINS(){const o=[];const X=c=>20+(c-1)*10;
 for(let c=1;c<=30;c++){['a','b','c','d','e'].forEach((r,k)=>o.push({n:r+c,x:X(c),y:60+k*10,s:'t'}));['f','g','h','i','j'].forEach((r,k)=>o.push({n:r+c,x:X(c),y:120+k*10,s:'b'}))}
 for(let c=1;c<=30;c++){o.push({n:'top + '+c,x:X(c),y:20,s:'t'},{n:'top − '+c,x:X(c),y:30,s:'t'},{n:'bottom + '+c,x:X(c),y:180,s:'b'},{n:'bottom − '+c,x:X(c),y:190,s:'b'})}
 return o}
function BB_GROUPS(d){const g={};d.pins.forEach((p,i)=>{let k;const m=p.n.match(/^([a-j])(\d+)$/);if(m)k=('abcde'.includes(m[1])?'L':'H')+m[2];else k=p.n.replace(/ \d+$/,'');(g[k]||(g[k]=[])).push(i)});return Object.values(g)}
const PI40=['3V3','5V','GPIO2 SDA','5V','GPIO3 SCL','GND','GPIO4','GPIO14 TXD','GND','GPIO15 RXD','GPIO17','GPIO18','GPIO27','GND','GPIO22','GPIO23','3V3','GPIO24','GPIO10 MOSI','GND','GPIO9 MISO','GPIO25','GPIO11 SCLK','GPIO8 CE0','GND','GPIO7 CE1','ID_SD','ID_SC','GPIO5','GND','GPIO6','GPIO12 PWM0','GPIO13 PWM1','GND','GPIO19','GPIO16','GPIO26','GPIO20','GND','GPIO21'];
function piHeader(x0,dx,yo,yi){const o=[];for(let k=1;k<=40;k++){const col=Math.floor((k-1)/2);o.push({n:k+' · '+PI40[k-1],x:x0+col*dx,y:k%2?yi:yo,s:'t',lo:k%2==0})}return o}
const PICO=['GP0','GP1','GND','GP2','GP3','GP4','GP5','GND','GP6','GP7','GP8','GP9','GND','GP10','GP11','GP12','GP13','GND','GP14','GP15','GP16','GP17','GND','GP18','GP19','GP20','GP21','GND','GP22','RUN','GP26 ADC0','GP27 ADC1','GND','GP28 ADC2','ADC_VREF','3V3(OUT)','3V3_EN','GND','VSYS','VBUS'];
const nanoTop=['D12','D11','D10','D9','D8','D7','D6','D5','D4','D3','D2','GND','RST','RX0','TX1'];

/* ================= parts library =================
 p = price OMR, ps:'o' = Oasis Tech Oman listing, else estimate */
const PARTS=[
/* ---- boards ---- */
{id:'rpi5',cat:'mcu',en:'Raspberry Pi 5',ar:'راسبيري باي 5',w:340,h:230,shape:'board',c:'#2f8f46',
 pins:[...piHeader(56,12,10,22),{n:'USB-C VBUS',x:0,y:168,s:'l'},{n:'USB-C GND',x:0,y:184,s:'l'},{n:'CSI/DSI CAM0',x:150,y:230,s:'b'},{n:'CSI/DSI CAM1',x:192,y:230,s:'b'},{n:'USB-A 1',x:340,y:62,s:'r'},{n:'USB-A 2',x:340,y:104,s:'r'},{n:'Ethernet',x:340,y:172,s:'r'}],
 sp:[['CPU','Broadcom BCM2712, 4× Cortex-A76 @ 2.4 GHz'],['RAM','2 / 4 / 8 / 16 GB'],['Wireless','Wi-Fi 5 dual-band, Bluetooth 5.0'],['GPIO','40-pin header, 3.3 V logic, 4 hardware PWM'],['Power','5 V / 5 A USB-C (27 W)'],['Note','No hardware H.264 encoder']],
 d:['Single-board Linux computer; the main controller in CPSAR.','حاسوب لوحي يعمل بنظام لينكس؛ المتحكم الرئيسي في مشروع CPSAR.'],ds:'https://datasheets.raspberrypi.com/rpi5/raspberry-pi-5-product-brief.pdf',p:38,ps:'o'},
{id:'rpizero2w',cat:'mcu',en:'Raspberry Pi Zero 2 W',ar:'راسبيري باي زيرو 2 W',w:230,h:110,shape:'board',c:'#2f8f46',
 pins:[...piHeader(20,10,8,18),{n:'mini-HDMI',x:40,y:110,s:'b'},{n:'USB OTG',x:150,y:110,s:'b'},{n:'USB PWR',x:185,y:110,s:'b'},{n:'CSI camera',x:230,y:64,s:'r'}],
 sp:[['CPU','RP3A0, 4× Cortex-A53 @ 1 GHz'],['RAM','512 MB'],['Wireless','2.4 GHz Wi-Fi, Bluetooth 4.2'],['Power','5 V / 2.5 A micro-USB']],
 d:['Tiny Linux board for compact IoT builds.','لوحة لينكس صغيرة جداً لمشاريع إنترنت الأشياء المدمجة.'],ds:'https://datasheets.raspberrypi.com/rpizero2/raspberry-pi-zero-2-w-product-brief.pdf',p:8.5},
{id:'pico',cat:'mcu',en:'Raspberry Pi Pico',ar:'راسبيري باي بيكو',w:220,h:90,shape:'board',c:'#2f8f46',
 pins:[...R_(PICO.slice(0,20).map((n,i)=>(i+1)+' · '+n),15,90,10,'b'),...R_(PICO.slice(20).map((n,i)=>(21+i)+' · '+n).reverse(),15,0,10,'t'),{n:'micro-USB',x:0,y:45,s:'l'}],
 sp:[['CPU','RP2040, 2× Cortex-M0+ @ 133 MHz'],['RAM','264 KB SRAM'],['Flash','2 MB'],['Logic','3.3 V'],['GPIO','26 GPIO, 3 ADC, PIO']],
 d:['Low-cost microcontroller board programmed in MicroPython or C.','لوحة متحكم منخفضة التكلفة تُبرمج بـ MicroPython أو C.'],ds:'https://datasheets.raspberrypi.com/pico/pico-datasheet.pdf',p:2.5},
{id:'uno',cat:'mcu',en:'Arduino Uno R3',ar:'أردوينو أونو R3',w:290,h:210,shape:'board',c:'#00878f',
 pins:[...R_(['SCL','SDA','AREF','GND','D13','D12','D11 ~','D10 ~','D9 ~','D8'],80,8,10,'t'),...R_(['D7','D6 ~','D5 ~','D4','D3 ~','D2','D1 TX','D0 RX'],190,8,10,'t'),...R_(['IOREF','RESET','3V3','5V','GND','GND','VIN'],100,202,10,'b'),...R_(['A0','A1','A2','A3','A4 SDA','A5 SCL'],190,202,10,'b'),{n:'USB-B',x:0,y:52,s:'l'},{n:'DC jack 7-12V',x:0,y:168,s:'l'}],
 sp:[['CPU','ATmega328P @ 16 MHz'],['Flash','32 KB'],['Logic','5 V'],['GPIO','14 digital (6 PWM), 6 analog'],['Input','7–12 V jack or USB']],
 d:['The classic beginner board for electronics projects.','اللوحة الكلاسيكية للمبتدئين في مشاريع الإلكترونيات.'],ds:'https://docs.arduino.cc/hardware/uno-rev3/',p:5,ps:'o'},
{id:'nano',cat:'mcu',en:'Arduino Nano',ar:'أردوينو نانو',w:200,h:76,shape:'board',c:'#0f5ea8',
 pins:[...R_(nanoTop,30,8,10,'t'),...R_(['D13','3V3','AREF','A0','A1','A2','A3','A4 SDA','A5 SCL','A6','A7','5V','RST','GND','VIN'],30,68,10,'b'),{n:'mini-USB',x:0,y:38,s:'l'}],
 sp:[['CPU','ATmega328P @ 16 MHz'],['Logic','5 V'],['GPIO','22 I/O (6 PWM, 8 analog)'],['Size','18 × 45 mm']],
 d:['Breadboard-friendly Uno in a small footprint.','نسخة صغيرة من أونو مناسبة للوحة التجارب.'],ds:'https://docs.arduino.cc/hardware/nano/',p:5.5,ps:'o'},
{id:'nanoesp32',cat:'mcu',en:'Arduino Nano ESP32',ar:'أردوينو نانو ESP32',w:200,h:76,shape:'board',sub:'wroomS',c:'#0d7f8c',
 pins:[...R_(nanoTop,30,8,10,'t'),...R_(['D13','3V3','B0','A0','A1','A2','A3','A4 SDA','A5 SCL','A6','A7','VBUS','B1','GND','VIN'],30,68,10,'b'),{n:'USB-C',x:0,y:38,s:'l'}],
 sp:[['CPU','ESP32-S3 dual-core @ 240 MHz'],['Wireless','Wi-Fi 4 2.4 GHz, Bluetooth LE'],['Logic','3.3 V'],['Note','Used in CPSAR for sensors, gimbal, horn and passive Wi-Fi audit']],
 d:['Nano form factor with an ESP32-S3; used in CPSAR.','بحجم النانو مع معالج ESP32-S3؛ مستخدم في CPSAR.'],ds:'https://docs.arduino.cc/hardware/nano-esp32/',p:9.5},
{id:'mega',cat:'mcu',en:'Arduino Mega 2560',ar:'أردوينو ميغا 2560',w:400,h:210,shape:'board',c:'#00878f',
 pins:[...R_(['SCL','SDA','AREF','GND','D13','D12','D11','D10','D9','D8'],60,8,10,'t'),...R_(['D7','D6','D5','D4','D3','D2','D1','D0'],170,8,10,'t'),...R_(['D14 TX3','D15 RX3','D16 TX2','D17 RX2','D18 TX1','D19 RX1','D20 SDA','D21 SCL'],260,8,10,'t'),
  ...C_(Array.from({length:16},(_,i)=>'D'+(22+2*i)),378,30,10,'r'),...C_(Array.from({length:16},(_,i)=>'D'+(23+2*i)),390,30,10,'r',1),
  ...R_(['IOREF','RESET','3V3','5V','GND','GND','VIN'],70,202,10,'b'),...R_(Array.from({length:16},(_,i)=>'A'+i),160,202,10,'b'),{n:'USB-B',x:0,y:52,s:'l'},{n:'DC jack',x:0,y:168,s:'l'}],
 sp:[['CPU','ATmega2560 @ 16 MHz'],['Flash','256 KB'],['GPIO','54 digital (15 PWM), 16 analog'],['Logic','5 V']],
 d:['Big Arduino for projects needing many pins (3D printers, robots).','أردوينو كبير للمشاريع التي تحتاج أطرافاً كثيرة.'],ds:'https://docs.arduino.cc/hardware/mega-2560/',p:9.5},
{id:'esp32',cat:'mcu',en:'ESP32 DevKit V1',ar:'لوحة ESP32 DevKit',w:230,h:90,shape:'board',sub:'wroom',c:'#1e1e1e',
 pins:[...R_(['EN','VP 36','VN 39','D34','D35','D32','D33','D25','D26','D27','D14','D12','D13','GND','VIN'],28,8,12,'t'),...R_(['D23','D22','TX0','RX0','D21 SDA','D19','D18','D5','TX2','RX2','D4','D2','D15','GND','3V3'],28,82,12,'b'),{n:'micro-USB',x:230,y:45,s:'r'}],
 sp:[['CPU','ESP32 dual-core @ 240 MHz'],['Wireless','Wi-Fi 2.4 GHz + Bluetooth'],['Logic','3.3 V'],['GPIO','25 GPIO, 18 ADC, touch']],
 d:['The go-to Wi-Fi/Bluetooth board for IoT.','اللوحة الأشهر لإنترنت الأشياء مع واي فاي وبلوتوث.'],ds:'https://www.espressif.com/sites/default/files/documentation/esp32_datasheet_en.pdf',p:3.5},
{id:'esp8266',cat:'mcu',en:'NodeMCU ESP8266',ar:'NodeMCU ESP8266',w:230,h:90,shape:'board',sub:'wroom',c:'#1e1e1e',
 pins:[...R_(['A0','RSV','RSV','SD3','SD2','SD1','CMD','SD0','CLK','GND','3V3','EN','RST','GND','VIN'],28,8,12,'t'),...R_(['D0','D1 SCL','D2 SDA','D3','D4','3V3','GND','D5','D6','D7','D8','RX','TX','GND','3V3'],28,82,12,'b'),{n:'micro-USB',x:230,y:45,s:'r'}],
 sp:[['CPU','ESP8266 @ 80/160 MHz'],['Wireless','Wi-Fi 2.4 GHz'],['Logic','3.3 V'],['GPIO','11 GPIO, 1 ADC']],
 d:['Cheap Wi-Fi board for simple IoT sensors.','لوحة واي فاي رخيصة لحساسات إنترنت الأشياء البسيطة.'],ds:'https://www.espressif.com/sites/default/files/documentation/0a-esp8266ex_datasheet_en.pdf',p:2.5},
{id:'esp32cam',cat:'mcu',en:'ESP32-CAM',ar:'ESP32-CAM كاميرا',w:110,h:150,shape:'board',sub:'lens',c:'#1e1e1e',
 pins:[...C_(['5V','GND','IO12','IO13','IO15','IO14','IO2','IO4'],0,34,14,'l'),...C_(['3V3','IO16','IO0','GND','VCC','U0R','U0T','GND'],110,34,14,'r')],
 sp:[['CPU','ESP32 @ 240 MHz + 4 MB PSRAM'],['Camera','OV2640 2 MP'],['Wireless','Wi-Fi + Bluetooth'],['Note','microSD slot, flash LED']],
 d:['ESP32 with a camera for video streaming and photos.','ESP32 مع كاميرا للبث المباشر والتصوير.'],ds:'https://www.alldatasheet.com/view.jsp?Searchword=ESP32-CAM',p:4.5},
{id:'bluepill',cat:'mcu',en:'STM32 Blue Pill',ar:'STM32 بلو بيل',w:260,h:80,shape:'board',c:'#1f4fb0',
 pins:[...R_(['B12','B13','B14','B15','A8','A9','A10','A11','A12','A15','B3','B4','B5','B6','B7','B8','B9','5V','GND','3V3'],25,8,11,'t'),...R_(['VB','C13','C14','C15','A0','A1','A2','A3','A4','A5','A6','A7','B0','B1','B10','B11','RST','3V3','GND','GND'],25,72,11,'b'),{n:'micro-USB',x:0,y:40,s:'l'}],
 sp:[['CPU','STM32F103C8, Cortex-M3 @ 72 MHz'],['Flash','64 KB'],['Logic','3.3 V (many pins 5 V tolerant)']],
 d:['Fast 32-bit ARM board for robotics and control.','لوحة ARM سريعة 32 بت للروبوتات والتحكم.'],ds:'https://www.st.com/en/microcontrollers-microprocessors/stm32f103c8.html',p:2.5},
/* ---- sensors ---- */
{id:'sht3x',cat:'sensor',en:'SHT3x temp/humidity',ar:'حساس الحرارة والرطوبة SHT3x',w:70,h:70,shape:'module',sub:'chipS',c:'#5b3c88',
 pins:R_(['VIN','GND','SCL','SDA','ADR','ALR'],10,70,10,'b'),
 sp:[['Voltage','2.4–5.5 V'],['Interface','I2C'],['I2C address','0x44 (0x45)'],['Accuracy','±0.3 °C, ±2 %RH']],
 d:['Precise digital temperature and humidity sensor (used in CPSAR).','حساس رقمي دقيق للحرارة والرطوبة (مستخدم في CPSAR).'],ds:'https://sensirion.com/products/catalog/SHT31-DIS-B',p:3},
{id:'vl53l0x',cat:'sensor',en:'VL53L0X laser distance',ar:'حساس المسافة بالليزر VL53L0X',w:70,h:60,shape:'module',sub:'tof',c:'#6a2c91',
 pins:R_(['VIN','GND','SCL','SDA','GPIO1','XSHUT'],10,60,10,'b'),
 sp:[['Range','up to ~2 m'],['Interface','I2C'],['I2C address','0x29'],['Type','940 nm time-of-flight laser']],
 d:['Measures distance with a tiny laser (CPSAR front sensor).','يقيس المسافة بليزر صغير (الحساس الأمامي في CPSAR).'],ds:'https://www.st.com/en/imaging-and-photonics-solutions/vl53l0x.html',p:2},
{id:'dht11',cat:'sensor',en:'DHT11 temp/humidity',ar:'حساس DHT11 للحرارة والرطوبة',w:50,h:80,shape:'module',sub:'grid',c:'#1f6fd1',
 pins:R_(['VCC','DATA','GND'],15,80,10,'b'),sp:[['Voltage','3.3–5 V'],['Range','0–50 °C, 20–90 %RH'],['Accuracy','±2 °C, ±5 %RH'],['Interface','1-wire digital']],
 d:['Basic low-cost climate sensor.','حساس مناخ بسيط ورخيص.'],ds:'https://www.alldatasheet.com/view.jsp?Searchword=DHT11',p:3,ps:'o'},
{id:'dht22',cat:'sensor',en:'DHT22 (AM2302)',ar:'حساس DHT22',w:50,h:80,shape:'module',sub:'grid',c:'#eeeeee',
 pins:R_(['VCC','DATA','GND'],15,80,10,'b'),sp:[['Voltage','3.3–6 V'],['Range','−40–80 °C, 0–100 %RH'],['Accuracy','±0.5 °C, ±2 %RH'],['Interface','1-wire digital']],
 d:['More accurate version of the DHT11.','نسخة أدق من DHT11.'],ds:'https://www.alldatasheet.com/view.jsp?Searchword=AM2302',p:3.6,ps:'o'},
{id:'hcsr04',cat:'sensor',en:'HC-SR04 ultrasonic',ar:'حساس الموجات فوق الصوتية HC-SR04',w:130,h:62,shape:'module',sub:'sonar',c:'#1f5fbf',
 pins:R_(['VCC','TRIG','ECHO','GND'],50,62,10,'b'),sp:[['Voltage','5 V'],['Range','2–400 cm'],['Frequency','40 kHz'],['Accuracy','~3 mm']],
 d:['Measures distance with sound echoes.','يقيس المسافة باستخدام صدى الصوت.'],ds:'https://www.alldatasheet.com/view.jsp?Searchword=HC-SR04',p:1.1,ps:'o'},
{id:'mpu6050',cat:'sensor',en:'MPU-6050 accel/gyro',ar:'حساس التسارع والجيروسكوب MPU-6050',w:70,h:60,shape:'module',sub:'chipS',c:'#1f5fbf',
 pins:R_(['VCC','GND','SCL','SDA','XDA','XCL','AD0','INT'],7,60,8,'b'),sp:[['Voltage','3.3–5 V'],['Interface','I2C'],['I2C address','0x68 / 0x69'],['Sensor','3-axis accel + 3-axis gyro']],
 d:['Motion sensor for balancing robots and drones.','حساس حركة للروبوتات المتوازنة والدرون.'],ds:'https://invensense.tdk.com/products/motion-tracking/6-axis/mpu-6050/',p:1.7,ps:'o'},
{id:'bmp280',cat:'sensor',en:'BMP280 pressure',ar:'حساس الضغط الجوي BMP280',w:60,h:50,shape:'module',sub:'chipS',c:'#6a2c91',
 pins:R_(['VCC','GND','SCL','SDA','CSB','SDO'],10,50,8,'b'),sp:[['Voltage','1.8–3.6 V'],['Interface','I2C / SPI'],['Range','300–1100 hPa'],['I2C address','0x76 / 0x77']],
 d:['Barometric pressure and altitude sensor.','حساس الضغط الجوي والارتفاع.'],ds:'https://www.bosch-sensortec.com/products/environmental-sensors/pressure-sensors/bmp280/',p:1.2},
{id:'bme280',cat:'sensor',en:'BME280 environment',ar:'حساس البيئة BME280',w:60,h:50,shape:'module',sub:'chipS',c:'#6a2c91',
 pins:R_(['VIN','GND','SCL','SDA'],15,50,10,'b'),sp:[['Voltage','3.3–5 V'],['Interface','I2C'],['Sensor','Temperature, humidity, pressure']],
 d:['Weather station in one chip.','محطة طقس في شريحة واحدة.'],ds:'https://www.bosch-sensortec.com/products/environmental-sensors/humidity-sensors-bme280/',p:3.5},
{id:'pir',cat:'sensor',en:'PIR motion (HC-SR501)',ar:'حساس الحركة PIR',w:80,h:80,shape:'module',sub:'dome',c:'#2e7d32',
 pins:R_(['VCC','OUT','GND'],30,80,10,'b'),sp:[['Voltage','5–20 V'],['Output','3.3 V digital'],['Range','up to 7 m, 120°']],
 d:['Detects people moving (body heat).','يكتشف حركة الأشخاص عبر حرارة الجسم.'],ds:'https://www.alldatasheet.com/view.jsp?Searchword=HC-SR501',p:0.9,ps:'o'},
{id:'ldr',cat:'sensor',en:'LDR light sensor',ar:'مقاومة ضوئية LDR',w:40,h:60,shape:'ldr',c:'#e8d7a8',
 pins:R_(['Leg 1','Leg 2'],15,60,10,'b'),sp:[['Type','Light-dependent resistor'],['Note','Use with a 10 kΩ resistor as a divider']],
 d:['Resistance drops as light increases.','تقل مقاومتها كلما زاد الضوء.'],ds:'https://www.alldatasheet.com/view.jsp?Searchword=GL5528',p:0.05,ps:'o'},
{id:'soil',cat:'sensor',en:'Soil moisture sensor',ar:'حساس رطوبة التربة',w:70,h:50,shape:'module',sub:'pot',c:'#1f5fbf',
 pins:R_(['VCC','GND','DO','AO'],20,50,10,'b'),sp:[['Voltage','3.3–5 V'],['Output','Analog + digital threshold']],
 d:['For smart irrigation projects.','لمشاريع الري الذكي.'],ds:'https://www.alldatasheet.com/view.jsp?Searchword=LM393',p:1,ps:'o'},
{id:'mq2',cat:'sensor',en:'MQ-2 gas/smoke',ar:'حساس الغاز والدخان MQ-2',w:70,h:70,shape:'module',sub:'gas',c:'#1f5fbf',
 pins:R_(['VCC','GND','DO','AO'],20,70,10,'b'),sp:[['Voltage','5 V (heater)'],['Sensor','LPG, propane, H2, smoke'],['Output','Analog + digital']],
 d:['Detects flammable gas and smoke.','يكتشف الغازات القابلة للاشتعال والدخان.'],ds:'https://www.alldatasheet.com/view.jsp?Searchword=MQ-2',p:1.5},
{id:'mq135',cat:'sensor',en:'MQ-135 air quality',ar:'حساس جودة الهواء MQ-135',w:70,h:70,shape:'module',sub:'gas',c:'#1f5fbf',
 pins:R_(['VCC','GND','DO','AO'],20,70,10,'b'),sp:[['Voltage','5 V (heater)'],['Sensor','NH3, NOx, CO2, benzene, smoke'],['Output','Analog + digital']],
 d:['Indoor air-quality sensor.','حساس جودة الهواء الداخلي.'],ds:'https://www.alldatasheet.com/view.jsp?Searchword=MQ-135',p:2.3,ps:'o'},
{id:'irobs',cat:'sensor',en:'IR obstacle sensor',ar:'حساس العوائق بالأشعة تحت الحمراء',w:50,h:70,shape:'module',sub:'ir',c:'#1f5fbf',
 pins:R_(['VCC','GND','OUT'],15,70,10,'b'),sp:[['Voltage','3.3–5 V'],['Range','2–30 cm (adjustable)'],['Output','Digital']],
 d:['Line-following and obstacle detection.','لتتبع الخطوط واكتشاف العوائق.'],ds:'https://www.alldatasheet.com/view.jsp?Searchword=LM393',p:0.7,ps:'o'},
{id:'ds18b20',cat:'sensor',en:'DS18B20 temperature',ar:'حساس الحرارة DS18B20',w:40,h:56,shape:'to92',c:'#1b1b1b',
 pins:R_(['GND','DQ','VDD'],10,56,10,'b'),sp:[['Voltage','3–5.5 V'],['Range','−55–125 °C'],['Accuracy','±0.5 °C'],['Interface','1-Wire (needs 4.7 kΩ pull-up)']],
 d:['Waterproof-capable digital thermometer.','مقياس حرارة رقمي يمكن أن يكون مقاوماً للماء.'],ds:'https://www.analog.com/en/products/ds18b20.html',p:1},
{id:'hx711',cat:'sensor',en:'HX711 load-cell amp',ar:'مضخم خلية الحمل HX711',w:90,h:70,shape:'module',sub:'chipS',c:'#2e7d32',
 pins:[...C_(['E+','E−','A−','A+','B−','B+'],0,10,10,'l'),...C_(['GND','DT','SCK','VCC'],90,20,10,'r')],sp:[['Voltage','2.6–5.5 V'],['Resolution','24-bit ADC'],['Note','For weighing scales']],
 d:['Reads load cells to build digital scales.','يقرأ خلايا الحمل لصنع موازين رقمية.'],ds:'https://www.alldatasheet.com/view.jsp?Searchword=HX711',p:1,ps:'o'},
{id:'rain',cat:'sensor',en:'Rain sensor',ar:'حساس المطر',w:60,h:44,shape:'module',sub:'pot',c:'#1f5fbf',
 pins:R_(['VCC','GND','DO','AO'],15,44,10,'b'),sp:[['Voltage','3.3–5 V'],['Output','Analog + digital']],
 d:['Detects water drops on a sensing plate.','يكتشف قطرات الماء على لوح الاستشعار.'],ds:'https://www.alldatasheet.com/view.jsp?Searchword=LM393',p:1,ps:'o'},
{id:'imx219',cat:'sensor',en:'Camera module (IMX219)',ar:'وحدة الكاميرا IMX219',w:70,h:70,shape:'module',sub:'lens',c:'#2e7d32',
 pins:[{n:'CSI ribbon',x:35,y:0,s:'t'}],sp:[['Sensor','Sony IMX219, 8 MP'],['Interface','MIPI CSI-2 ribbon'],['Resolution','3280 × 2464, 1080p30']],
 d:['Pi camera used for CPSAR live video.','كاميرا باي المستخدمة للبث المباشر في CPSAR.'],ds:'https://www.raspberrypi.com/documentation/accessories/camera.html',p:8},
/* ---- actuators ---- */
{id:'sg90',cat:'act',en:'SG90 micro servo',ar:'محرك سيرفو SG90',w:90,h:50,shape:'servo',c:'#1f5fbf',
 pins:C_(['GND (brown)','VCC 5V (red)','PWM (orange)'],0,15,10,'l'),sp:[['Voltage','4.8–6 V'],['Torque','1.8 kg·cm'],['Angle','180°'],['Weight','9 g']],
 d:['Small hobby servo for pan/tilt and small arms.','سيرفو صغير لتحريك الكاميرا والأذرع الصغيرة.'],ds:'https://www.alldatasheet.com/view.jsp?Searchword=SG90',p:1.2},
{id:'mg996r',cat:'act',en:'MG996R servo',ar:'محرك سيرفو MG996R',w:100,h:56,shape:'servo',c:'#262626',
 pins:C_(['GND (brown)','VCC (red)','PWM (orange)'],0,18,10,'l'),sp:[['Voltage','4.8–7.2 V'],['Torque','up to 11 kg·cm'],['Angle','180°'],['Note','Metal gears; RC steering']],
 d:['Strong metal-gear servo (e.g. RC car steering).','سيرفو قوي بتروس معدنية (مثل توجيه السيارة).'],ds:'https://www.alldatasheet.com/view.jsp?Searchword=MG996R',p:3},
{id:'dcmotor',cat:'act',en:'DC motor (brushed)',ar:'محرك تيار مستمر',w:110,h:50,shape:'motor',c:'#c3c8cf',
 pins:C_(['M+','M−'],0,18,14,'l'),sp:[['Voltage','3–12 V typical (6 V rated)'],['Current','≈0.75 A at 6 V, more at stall'],['Type','Brushed DC'],,['Note','Needs a driver or ESC — never wire to a GPIO']],
 d:['Drives wheels; speed set by a driver/ESC.','يحرك العجلات؛ يُتحكم بسرعته عبر مشغل أو ESC.'],ds:'https://www.alldatasheet.com/view.jsp?Searchword=RS-540',p:0.8},
{id:'esc45',cat:'act',en:'ESC 45A brushed (DX10 WP)',ar:'منظم سرعة ESC ‏45A',w:110,h:70,shape:'module',sub:'esc',c:'#2a2a2a',
 pins:[...C_(['SIG (white)','BEC +5–6V (red)','GND (black)'],0,15,10,'l'),...C_(['Motor +','Motor −'],110,20,20,'r'),...R_(['BAT +','BAT −'],40,70,30,'b')],
 sp:[['Current','45 A'],['Input','2–3S LiPo'],['Output','BEC 6 V / 7.4 V'],['Note','Neutral ≈1500 µs; CPSAR car moves at ≈1590 µs']],
 d:['Controls motor speed/direction from a 50 Hz PWM signal.','يتحكم بسرعة واتجاه المحرك من إشارة PWM بتردد 50 هرتز.'],ds:'https://www.alldatasheet.com/view.jsp?Searchword=ESC',p:8},
{id:'l298n',cat:'act',en:'L298N motor driver',ar:'مشغل المحركات L298N',w:110,h:110,shape:'module',sub:'heatsink',c:'#c62828',
 pins:[...C_(['OUT1','OUT2'],0,40,14,'l'),...C_(['OUT3','OUT4'],110,40,14,'r'),...R_(['12V','GND','5V','ENA','IN1','IN2','IN3','IN4','ENB'],15,110,10,'b')],
 sp:[['Voltage','5–35 V motors'],['Current','2 A per channel'],['Output','2 DC motors or 1 stepper']],
 d:['Dual H-bridge for two DC motors.','جسر H مزدوج لمحركين.'],ds:'https://www.st.com/en/motor-drivers/l298.html',p:2},
{id:'uln2003',cat:'act',en:'ULN2003 stepper driver',ar:'مشغل المحرك الخطوي ULN2003',w:80,h:70,shape:'module',sub:'chipS',c:'#2e7d32',
 pins:[...C_(['IN1','IN2','IN3','IN4'],0,15,10,'l'),...R_(['+5V','GND'],30,70,16,'b'),{n:'Motor socket',x:80,y:35,s:'r'}],
 sp:[['Voltage','5–12 V'],['Note','Pairs with the 28BYJ-48 stepper']],d:['Driver board for small stepper motors.','لوحة تشغيل للمحركات الخطوية الصغيرة.'],ds:'https://www.alldatasheet.com/view.jsp?Searchword=ULN2003',p:1},
{id:'stepper',cat:'act',en:'28BYJ-48 stepper',ar:'محرك خطوي 28BYJ-48',w:70,h:70,shape:'bldc',c:'#c3c8cf',
 pins:[{n:'5-wire plug',x:0,y:35,s:'l'}],sp:[['Voltage','5 V'],['Angle','5.625°/64 gear'],['Torque','~0.3 kg·cm']],
 d:['Cheap geared stepper for precise positioning.','محرك خطوي رخيص للتموضع الدقيق.'],ds:'https://www.alldatasheet.com/view.jsp?Searchword=28BYJ-48',p:1.5},
{id:'relay',cat:'act',en:'Relay module (1-ch)',ar:'وحدة ريليه قناة واحدة',w:90,h:60,shape:'module',sub:'relay',c:'#1f5fbf',
 pins:[...C_(['VCC','GND','IN'],0,20,10,'l'),...C_(['NO','COM','NC'],90,20,10,'r')],sp:[['Voltage','5 V coil'],['Output','10 A 250 VAC contacts'],['Note','Mains voltage is dangerous — insulate fully']],
 d:['Lets a microcontroller switch big loads.','يسمح للمتحكم بتشغيل أحمال كبيرة.'],ds:'https://www.alldatasheet.com/view.jsp?Searchword=SRD-05VDC',p:0.8},
{id:'buzzer',cat:'act',en:'Active buzzer (horn)',ar:'جرس نشط (بوق)',w:50,h:56,shape:'buzzer',c:'#1a1a1a',
 pins:R_(['+','−'],20,56,10,'b'),sp:[['Voltage','3.3–5 V'],['Frequency','~2.3 kHz'],['Note','CPSAR horn on ESP32 D6']],
 d:['Beeps when powered — no tone code needed.','يصدر صوتاً عند تزويده بالطاقة.'],ds:'https://www.alldatasheet.com/view.jsp?Searchword=buzzer',p:0.3},
{id:'led',cat:'act',en:'LED (5 mm)',ar:'ثنائي باعث للضوء LED',w:30,h:60,shape:'led',c:'#e53935',
 pins:R_(['Anode +','Cathode −'],10,60,10,'b'),sp:[['Voltage','~2 V forward (red)'],['Current','20 mA max'],['Note','Always use a series resistor (220–330 Ω)']],
 d:['Light indicator.','مؤشر ضوئي.'],ds:'https://www.alldatasheet.com/view.jsp?Searchword=5mm+LED',p:0.05},
{id:'rgbled',cat:'act',en:'RGB LED (common cathode)',ar:'LED ملون RGB',w:44,h:60,shape:'led',c:'#ffffff',
 pins:R_(['R','GND','G','B'],7,60,10,'b'),sp:[['Voltage','2–3.2 V'],['Current','20 mA per colour']],
 d:['Mixes red, green and blue light.','يمزج الأحمر والأخضر والأزرق.'],ds:'https://www.alldatasheet.com/view.jsp?Searchword=RGB+LED',p:0.15},
{id:'ws2812',cat:'act',en:'WS2812B LED strip',ar:'شريط LED ‏WS2812B',w:180,h:36,shape:'strip',c:'#f5f5f5',
 pins:C_(['5V','DIN','GND'],0,8,10,'l'),sp:[['Voltage','5 V'],['Current','up to 60 mA per LED'],['Interface','Single-wire data']],
 d:['Addressable RGB LEDs controlled with one pin.','مصابيح RGB قابلة للعنونة يُتحكم بها بطرف واحد.'],ds:'https://www.alldatasheet.com/view.jsp?Searchword=WS2812B',p:4},
/* ---- power ---- */
{id:'lipo',cat:'power',en:'LiPo battery 2S 7.4V',ar:'بطارية ليبو 2S ‏7.4V',w:120,h:55,shape:'battery',c:'#1d4ed8',tag:'2S 7.4V',
 pins:C_(['+ (red)','− (black)'],120,20,15,'r'),sp:[['Voltage','7.4 V nominal (8.4 V full)'],['Capacity','2200–5000 mAh'],['Note','Never discharge below 3.0 V per cell']],
 d:['High-current battery for motors.','بطارية عالية التيار للمحركات.'],ds:'https://www.alldatasheet.com/view.jsp?Searchword=LiPo',p:8},
{id:'ubec',cat:'power',en:'UBEC 8A (5.2 V)',ar:'منظم جهد UBEC ‏8A',w:80,h:40,shape:'module',sub:'tag',tag:'UBEC 5.2V',c:'#c62828',
 pins:[...C_(['IN +','IN −'],0,13,14,'l'),...C_(['OUT +','OUT −'],80,13,14,'r')],sp:[['Input','6–23 V'],['Output','5.2 V / 8 A'],['Note','Powers the CPSAR Pi via cut USB-C cable']],
 d:['Switch-mode regulator that powers the Pi from a LiPo.','منظم جهد لتشغيل الباي من بطارية ليبو.'],ds:'https://www.alldatasheet.com/view.jsp?Searchword=UBEC',p:4},
{id:'lm2596',cat:'power',en:'LM2596 buck converter',ar:'محول خافض LM2596',w:90,h:50,shape:'module',sub:'buck',c:'#1f5fbf',
 pins:[...C_(['IN +','IN −'],0,18,14,'l'),...C_(['OUT +','OUT −'],90,18,14,'r')],sp:[['Input','4–40 V'],['Output','1.25–37 V adjustable, 3 A']],
 d:['Adjustable step-down power supply.','مزود طاقة خافض قابل للضبط.'],ds:'https://www.ti.com/product/LM2596',p:1},
{id:'b18650',cat:'power',en:'18650 cell + holder',ar:'بطارية 18650 مع حامل',w:130,h:40,shape:'battery',c:'#2e7d32',tag:'18650 3.7V',
 pins:C_(['+','−'],130,13,14,'r'),sp:[['Voltage','3.7 V nominal'],['Capacity','2000–3500 mAh']],
 d:['Rechargeable lithium cell.','خلية ليثيوم قابلة للشحن.'],ds:'https://www.alldatasheet.com/view.jsp?Searchword=18650',p:1.5},
{id:'b9v',cat:'power',en:'9V battery',ar:'بطارية 9 فولت',w:80,h:50,shape:'battery',c:'#333333',tag:'9V',
 pins:C_(['+','−'],80,18,14,'r'),sp:[['Voltage','9 V'],['Capacity','~500 mAh']],d:['Simple battery for small circuits.','بطارية بسيطة للدوائر الصغيرة.'],ds:'https://www.alldatasheet.com/view.jsp?Searchword=6LR61',p:0.8},
{id:'ams1117',cat:'power',en:'AMS1117 3.3V regulator',ar:'منظم 3.3V ‏AMS1117',w:60,h:40,shape:'module',sub:'chipS',c:'#1f5fbf',
 pins:R_(['VIN','GND','VOUT'],20,40,10,'b'),sp:[['Input','4.5–12 V'],['Output','3.3 V / 800 mA']],d:['Linear 3.3 V supply for ESP boards and sensors.','مصدر 3.3 فولت خطي للوحات ESP والحساسات.'],ds:'https://www.alldatasheet.com/view.jsp?Searchword=AMS1117',p:0.5},
{id:'tp4056',cat:'power',en:'TP4056 Li-ion charger',ar:'شاحن الليثيوم TP4056',w:80,h:46,shape:'module',sub:'chipS',c:'#1f5fbf',
 pins:[...C_(['IN +','IN −'],0,16,14,'l'),...C_(['B +','B −','OUT +','OUT −'],80,8,10,'r')],sp:[['Input','5 V USB'],['Output','1 A charge, with protection']],d:['Charges a single lithium cell from USB.','يشحن خلية ليثيوم واحدة من USB.'],ds:'https://www.alldatasheet.com/view.jsp?Searchword=TP4056',p:0.4},
/* ---- passive ---- */
{id:'resistor',cat:'passive',en:'Resistor',ar:'مقاومة',w:80,h:20,shape:'resistor',c:'#d9c08f',
 pins:[{n:'1',x:0,y:10,s:'l'},{n:'2',x:80,y:10,s:'r'}],sp:[['Type','Carbon film, ¼ W'],['Note','Bands: brown-black-red = 1 kΩ']],d:['Limits current.','تحد من التيار.'],ds:'https://www.alldatasheet.com/view.jsp?Searchword=resistor',p:0.01},
{id:'cap',cat:'passive',en:'Electrolytic capacitor',ar:'مكثف إلكتروليتي',w:30,h:60,shape:'cap',c:'#1f3fa0',
 pins:R_(['+','−'],10,60,10,'b'),sp:[['Capacity','e.g. 470 µF'],['Voltage','16–25 V rating'],['Note','Polarised — mind the stripe']],d:['Smooths power spikes.','يخفف تذبذب الجهد.'],ds:'https://www.alldatasheet.com/view.jsp?Searchword=electrolytic',p:0.05},
{id:'button',cat:'passive',en:'Push button',ar:'زر ضغط',w:50,h:50,shape:'button',c:'#222222',
 pins:[{n:'A',x:0,y:25,s:'l'},{n:'B',x:50,y:25,s:'r'}],sp:[['Type','Momentary, 12 mm'],['Note','Use INPUT_PULLUP']],d:['User input.','إدخال من المستخدم.'],ds:'https://www.alldatasheet.com/view.jsp?Searchword=tactile+switch',p:0.05},
{id:'pot',cat:'passive',en:'Potentiometer 10k',ar:'مقاومة متغيرة 10k',w:60,h:60,shape:'pot',c:'#1f5fbf',
 pins:R_(['1','Wiper','3'],20,60,10,'b'),sp:[['Resistance','10 kΩ'],['Output','Analog voltage divider']],d:['Knob for analog input.','مقبض لإدخال تناظري.'],ds:'https://www.alldatasheet.com/view.jsp?Searchword=potentiometer',p:0.2},
{id:'diode',cat:'passive',en:'Diode 1N4007',ar:'ثنائي 1N4007',w:70,h:20,shape:'diode',c:'#111111',
 pins:[{n:'Anode',x:0,y:10,s:'l'},{n:'Cathode',x:70,y:10,s:'r'}],sp:[['Current','1 A'],['Voltage','1000 V reverse']],d:['One-way valve for current; flyback protection.','صمام باتجاه واحد للتيار.'],ds:'https://www.alldatasheet.com/view.jsp?Searchword=1N4007',p:0.02},
/* ---- displays ---- */
{id:'oled',cat:'display',en:'OLED 0.96" SSD1306',ar:'شاشة OLED ‏0.96 بوصة',w:80,h:70,shape:'module',sub:'screen',c:'#1f3fbf',
 pins:R_(['GND','VCC','SCL','SDA'],25,0,10,'t'),sp:[['Resolution','128 × 64'],['Interface','I2C (0x3C)'],['Voltage','3.3–5 V']],d:['Tiny crisp screen for readings.','شاشة صغيرة واضحة لعرض القراءات.'],ds:'https://www.alldatasheet.com/view.jsp?Searchword=SSD1306',p:2.5},
{id:'lcd1602',cat:'display',en:'LCD 16×2 (I2C)',ar:'شاشة LCD ‏16×2',w:190,h:80,shape:'module',sub:'lcd',c:'#2e7d32',
 pins:C_(['GND','VCC','SDA','SCL'],0,25,10,'l'),sp:[['Resolution','16 × 2 characters'],['Interface','I2C (0x27)'],['Voltage','5 V']],d:['Classic character display.','شاشة الأحرف الكلاسيكية.'],ds:'https://www.alldatasheet.com/view.jsp?Searchword=HD44780',p:3},
{id:'tm1637',cat:'display',en:'4-digit 7-seg TM1637',ar:'شاشة 7 مقاطع TM1637',w:100,h:50,shape:'module',sub:'seg',c:'#1f5fbf',
 pins:C_(['CLK','DIO','VCC','GND'],100,10,10,'r'),sp:[['Interface','2-wire'],['Voltage','3.3–5 V']],d:['Clock-style number display.','شاشة أرقام بأسلوب الساعة.'],ds:'https://www.alldatasheet.com/view.jsp?Searchword=TM1637',p:1},
/* ---- comms ---- */
{id:'nrf24',cat:'comm',en:'nRF24L01 2.4 GHz',ar:'وحدة لاسلكية nRF24L01',w:90,h:90,shape:'module',sub:'antenna',c:'#1d1d1d',
 pins:C_(['GND','VCC 3.3V','CE','CSN','SCK','MOSI','MISO','IRQ'],0,10,10,'l'),sp:[['Voltage','1.9–3.6 V'],['Interface','SPI'],['Range','~100 m line of sight']],d:['Cheap radio link between boards.','رابط لاسلكي رخيص بين اللوحات.'],ds:'https://www.alldatasheet.com/view.jsp?Searchword=nRF24L01',p:1.2},
{id:'lora',cat:'comm',en:'LoRa SX1278 (Ra-02)',ar:'وحدة LoRa ‏SX1278',w:80,h:80,shape:'module',sub:'chipS',c:'#2e7d32',
 pins:[...C_(['3V3','GND','SCK','MISO'],0,20,12,'l'),...C_(['MOSI','NSS','RST','DIO0'],80,20,12,'r')],sp:[['Frequency','433 MHz'],['Range','several km'],['Interface','SPI']],d:['Long-range low-power radio (rovers, satellites).','راديو بعيد المدى منخفض الطاقة (المركبات والأقمار).'],ds:'https://www.semtech.com/products/wireless-rf/lora-connect/sx1278',p:4},
{id:'hc05',cat:'comm',en:'HC-05 Bluetooth',ar:'وحدة بلوتوث HC-05',w:110,h:50,shape:'module',sub:'antenna',c:'#1f5fbf',
 pins:R_(['STATE','RXD','TXD','GND','VCC','EN'],30,50,10,'b'),sp:[['Voltage','3.6–6 V'],['Interface','UART'],['Range','~10 m']],d:['Serial over Bluetooth to a phone.','اتصال تسلسلي عبر البلوتوث مع الهاتف.'],ds:'https://www.alldatasheet.com/view.jsp?Searchword=HC-05',p:3},
{id:'rc522',cat:'comm',en:'RFID RC522',ar:'قارئ RFID ‏RC522',w:110,h:110,shape:'module',sub:'coil',c:'#1f5fbf',
 pins:R_(['SDA','SCK','MOSI','MISO','IRQ','GND','RST','3.3V'],20,110,10,'b'),sp:[['Frequency','13.56 MHz'],['Interface','SPI'],['Voltage','3.3 V']],d:['Reads RFID cards and tags.','يقرأ بطاقات RFID.'],ds:'https://www.alldatasheet.com/view.jsp?Searchword=MFRC522',p:2},
{id:'sim800l',cat:'comm',en:'SIM800L GSM',ar:'وحدة GSM ‏SIM800L',w:70,h:60,shape:'module',sub:'chipS',c:'#c62828',
 pins:[...C_(['NET','VCC','RST'],0,15,15,'l'),...C_(['RXD','TXD','GND'],70,15,15,'r')],sp:[['Voltage','3.4–4.4 V (2 A peaks)'],['Interface','UART AT commands'],['Note','2G only — check local network support']],d:['SMS and calls from a microcontroller.','رسائل ومكالمات من المتحكم.'],ds:'https://www.alldatasheet.com/view.jsp?Searchword=SIM800L',p:4},
{id:'hotspot',cat:'comm',en:'4G hotspot (D-Link DWR-932M)',ar:'نقطة اتصال 4G ‏D-Link',w:150,h:90,shape:'hotspot',c:'#1c1c1c',
 pins:[{n:'micro-USB 5V',x:0,y:45,s:'l'},{n:'Wi-Fi (wireless link)',x:75,y:0,s:'t'}],sp:[['Wireless','4G LTE uplink + Wi-Fi AP'],['Note','CPSAR: Pi joins its Wi-Fi; ZeroTier over 4G']],d:['Mobile router riding on the CPSAR rover.','راوتر متنقل محمول على مركبة CPSAR.'],ds:'https://www.dlink.com/',p:25},
/* ---- space & drones ---- */
{id:'gps',cat:'space',en:'GPS NEO-6M',ar:'وحدة GPS ‏NEO-6M',w:80,h:70,shape:'module',sub:'patch',c:'#1f5fbf',
 pins:R_(['VCC','RX','TX','GND'],25,70,10,'b'),sp:[['Voltage','3–5 V'],['Interface','UART 9600 baud'],['Accuracy','~2.5 m']],d:['Position and time from satellites.','الموقع والوقت من الأقمار الصناعية.'],ds:'https://www.u-blox.com/en/product/neo-6-series',p:4.5},
{id:'bno055',cat:'space',en:'BNO055 9-DOF IMU',ar:'وحدة قياس الاتجاه BNO055',w:70,h:60,shape:'module',sub:'chipS',c:'#6a2c91',
 pins:R_(['VIN','GND','SDA','SCL','RST','INT'],10,60,10,'b'),sp:[['Interface','I2C (0x28)'],['Sensor','Accel + gyro + magnetometer + fusion']],d:['Gives orientation directly — for CubeSats and drones.','يعطي الاتجاه مباشرة — للأقمار الصغيرة والدرون.'],ds:'https://www.bosch-sensortec.com/products/smart-sensor-systems/bno055/',p:12},
{id:'solar',cat:'space',en:'Solar panel 6V 1W',ar:'لوح شمسي 6V',w:140,h:90,shape:'panel',c:'#1e3a8a',
 pins:C_(['+','−'],140,35,20,'r'),sp:[['Voltage','6 V'],['Power','1 W (~160 mA)']],d:['Charges batteries from sunlight.','يشحن البطاريات من ضوء الشمس.'],ds:'https://www.alldatasheet.com/view.jsp?Searchword=solar+panel',p:2},
{id:'bldc',cat:'space',en:'Brushless motor (drone)',ar:'محرك بدون فرش (درون)',w:70,h:70,shape:'bldc',c:'#d32f2f',
 pins:C_(['A','B','C'],0,25,10,'l'),sp:[['Type','2212 920 KV outrunner'],['Input','3S LiPo via ESC']],d:['Spins drone propellers.','يدير مراوح الدرون.'],ds:'https://www.alldatasheet.com/view.jsp?Searchword=A2212',p:4},
{id:'bldcesc',cat:'space',en:'Brushless ESC 30A',ar:'منظم سرعة بدون فرش 30A',w:110,h:56,shape:'module',sub:'esc',c:'#2a2a2a',
 pins:[...C_(['SIG','BEC 5V','GND'],0,15,10,'l'),...C_(['A','B','C'],110,15,12,'r'),...R_(['BAT +','BAT −'],40,56,30,'b')],sp:[['Current','30 A'],['Input','2–4S LiPo'],['Output','BEC 5 V / 2 A']],d:['Drives a brushless motor from PWM.','يشغل المحرك عديم الفرش من PWM.'],ds:'https://www.alldatasheet.com/view.jsp?Searchword=ESC+30A',p:4},
{id:'sdcard',cat:'space',en:'microSD card module',ar:'وحدة بطاقة microSD',w:70,h:60,shape:'module',sub:'chipS',c:'#1f5fbf',
 pins:R_(['GND','VCC','MISO','MOSI','SCK','CS'],10,60,10,'b'),sp:[['Interface','SPI'],['Voltage','5 V (3.3 V regulator onboard)']],d:['Logs data to an SD card (flight logs).','يسجل البيانات على بطاقة SD.'],ds:'https://www.alldatasheet.com/view.jsp?Searchword=micro+SD+module',p:1,ps:'o'},
{id:'ds3231',cat:'space',en:'DS3231 RTC clock',ar:'ساعة الوقت الحقيقي DS3231',w:70,h:56,shape:'module',sub:'chipS',c:'#1f5fbf',
 pins:C_(['32K','SQW','SCL','SDA','VCC','GND'],0,4,10,'l'),sp:[['Interface','I2C (0x68)'],['Accuracy','±2 ppm'],['Note','Coin-cell backup']],d:['Keeps exact time when power is off.','يحافظ على الوقت بدقة عند انقطاع الطاقة.'],ds:'https://www.analog.com/en/products/ds3231.html',p:0.8,ps:'o'},
{id:'breadboard',cat:'passive',en:'Breadboard (half, 400 holes)',ar:'لوحة تجارب (نصف، 400 ثقب)',w:320,h:210,shape:'breadboard',c:'#f4f1ea',noLabels:1,
 pins:BB_PINS(),sp:[['Size','30 columns × 10 rows + 4 power rails'],['Note','Holes a–e in one column are joined, f–j are joined, each rail is joined along its length']],
 d:['Plug parts in without soldering. Drop a part so its legs land on the holes.','ركّب القطع دون لحام. ضع القطعة بحيث تقع أرجلها على الثقوب.'],ds:'https://learn.sparkfun.com/tutorials/how-to-use-a-breadboard/all',p:0.8,q:'breadboard 400'},
/* ---- more parts found in local / online shops ---- */
{id:'mg90s',cat:'act',en:'MG90S metal-gear servo',ar:'سيرفو MG90S بتروس معدنية',w:90,h:50,shape:'servo',c:'#3a3a3a',
 pins:C_(['GND (brown)','VCC 5V (red)','PWM (orange)'],0,15,10,'l'),sp:[['Voltage','4.8–6 V'],['Torque','2.2 kg·cm'],['Angle','180°'],['Weight','13 g']],
 d:['Same size as SG90 but with metal gears — stronger and longer-lasting.','بحجم SG90 لكن بتروس معدنية — أقوى وأطول عمراً.'],ds:'https://www.alldatasheet.com/view.jsp?Searchword=MG90S',p:2,q:'MG90S servo'},
{id:'ky038',cat:'sensor',en:'Sound sensor (KY-038)',ar:'حساس الصوت KY-038',w:80,h:44,shape:'module',sub:'mic',c:'#1f5fbf',
 pins:C_(['AO','GND','VCC','DO'],80,7,10,'r'),sp:[['Voltage','3.3–5 V'],['Output','Analog + digital threshold']],d:['Detects claps and loud sounds.','يكتشف التصفيق والأصوات العالية.'],ds:'https://www.alldatasheet.com/view.jsp?Searchword=KY-038',p:0.8,q:'KY-038 sound sensor'},
{id:'vs1838b',cat:'comm',en:'IR receiver (VS1838B)',ar:'مستقبل الأشعة تحت الحمراء VS1838B',w:40,h:56,shape:'to92',c:'#222222',tag:'IR',
 pins:R_(['OUT','GND','VCC'],10,56,10,'b'),sp:[['Voltage','2.7–5.5 V'],['Frequency','38 kHz'],['Note','Reads TV remote controls']],d:['Receives signals from TV remotes.','يستقبل إشارات أجهزة التحكم عن بعد.'],ds:'https://www.alldatasheet.com/view.jsp?Searchword=VS1838B',p:0.3,q:'VS1838B IR receiver'},
{id:'flame',cat:'sensor',en:'Flame sensor',ar:'حساس اللهب',w:50,h:70,shape:'module',sub:'ir',c:'#1f5fbf',
 pins:R_(['VCC','GND','DO','AO'],10,70,10,'b'),sp:[['Voltage','3.3–5 V'],['Range','up to ~1 m, 60°'],['Output','Analog + digital']],d:['Sees the infrared light of a flame.','يرى الأشعة تحت الحمراء الصادرة من اللهب.'],ds:'https://www.alldatasheet.com/view.jsp?Searchword=LM393',p:0.7,q:'flame sensor module'},
{id:'waterlvl',cat:'sensor',en:'Water level sensor',ar:'حساس مستوى الماء',w:46,h:100,shape:'module',sub:'traces',c:'#c62828',
 pins:R_(['S','+','−'],13,100,10,'b'),sp:[['Voltage','3–5 V'],['Output','Analog (higher = more water)']],d:['Measures how deep it is dipped in water.','يقيس مدى غمره في الماء.'],ds:'https://www.alldatasheet.com/view.jsp?Searchword=water+level+sensor',p:0.6,q:'water level sensor'},
{id:'ttp223',cat:'sensor',en:'Touch sensor (TTP223)',ar:'حساس اللمس TTP223',w:44,h:50,shape:'module',sub:'touch',c:'#c62828',
 pins:R_(['GND','I/O','VCC'],12,50,10,'b'),sp:[['Voltage','2–5.5 V'],['Output','HIGH while touched']],d:['A button you just touch.','زر يعمل باللمس فقط.'],ds:'https://www.alldatasheet.com/view.jsp?Searchword=TTP223',p:0.3,q:'TTP223 touch sensor'},
{id:'joystick',cat:'sensor',en:'Joystick module',ar:'وحدة عصا التحكم',w:80,h:80,shape:'module',sub:'stick',c:'#1d1d1d',
 pins:C_(['GND','+5V','VRx','VRy','SW'],0,20,10,'l'),sp:[['Voltage','3.3–5 V'],['Output','2 analog axes + push switch']],d:['Thumb joystick for steering robots.','عصا إبهام لتوجيه الروبوتات.'],ds:'https://www.alldatasheet.com/view.jsp?Searchword=joystick+module',p:0.9,q:'joystick module arduino'},
{id:'keypad',cat:'sensor',en:'4×4 membrane keypad',ar:'لوحة مفاتيح 4×4',w:110,h:130,shape:'module',sub:'keys',c:'#e8e8e8',
 pins:R_(['R1','R2','R3','R4','C1','C2','C3','C4'],20,130,10,'b'),sp:[['Type','16 keys, 8-wire matrix'],['Note','Needs 8 GPIO pins (or an I2C expander)']],d:['Number pad for passwords and menus.','لوحة أرقام لكلمات المرور والقوائم.'],ds:'https://www.alldatasheet.com/view.jsp?Searchword=4x4+keypad',p:0.8,q:'4x4 membrane keypad'},
{id:'acs712',cat:'sensor',en:'Current sensor ACS712 5A',ar:'حساس التيار ACS712',w:80,h:56,shape:'module',sub:'term',c:'#c62828',
 pins:[...C_(['IP+','IP−'],0,18,20,'l'),...C_(['VCC','OUT','GND'],80,14,14,'r')],sp:[['Voltage','5 V'],['Range','±5 A'],['Output','2.5 V + 185 mV per amp']],d:['Measures the current flowing through a wire.','يقيس التيار المار في سلك.'],ds:'https://www.allegromicro.com/en/products/sense/current-sensor-ics/zero-to-fifty-amp-integrated-conductor-sensor-ics/acs712',p:1.5,q:'ACS712 current sensor'},
{id:'max7219',cat:'display',en:'8×8 LED matrix (MAX7219)',ar:'مصفوفة LED ‏8×8 MAX7219',w:100,h:110,shape:'module',sub:'matrix',c:'#1f5fbf',
 pins:C_(['VCC','GND','DIN','CS','CLK'],0,35,10,'l'),sp:[['Voltage','5 V'],['Current','up to 320 mA all on'],['Interface','SPI-like 3 wires']],d:['64 red LEDs for icons and scrolling text.','64 مصباحاً أحمر للرموز والنصوص المتحركة.'],ds:'https://www.analog.com/en/products/max7219.html',p:1.5,q:'MAX7219 8x8 matrix'},
{id:'irf520',cat:'act',en:'MOSFET module IRF520',ar:'وحدة موسفت IRF520',w:90,h:56,shape:'module',sub:'term',c:'#c62828',
 pins:[...C_(['SIG','VCC','GND'],0,14,14,'l'),...C_(['V+','V−','VIN','GND (power)'],90,8,13,'r')],sp:[['Current','up to ~5 A (with heatsink)'],['Note','Not logic-level: needs ≈10 V on the gate to turn fully on']],d:['Switches a motor, pump or LED strip from a GPIO.','يشغل محركاً أو مضخة أو شريط LED من طرف GPIO.'],ds:'https://www.vishay.com/en/product/91017/',p:0.8,q:'IRF520 MOSFET module'},
{id:'pump',cat:'act',en:'Mini water pump 3–6V',ar:'مضخة ماء صغيرة 3–6V',w:90,h:50,shape:'motor',c:'#f2f2f2',
 pins:C_(['+','−'],0,18,14,'l'),sp:[['Voltage','3–6 V'],['Current','≈130–220 mA'],['Note','Run it through a relay or MOSFET, never from a GPIO']],d:['Submersible pump for plant watering.','مضخة غاطسة لري النباتات.'],ds:'https://www.alldatasheet.com/view.jsp?Searchword=mini+water+pump',p:0.9,q:'mini submersible water pump 5V'},
{id:'fan5v',cat:'act',en:'Cooling fan 5V',ar:'مروحة تبريد 5V',w:70,h:70,shape:'fan',c:'#1d1d1d',
 pins:C_(['+ (red)','− (black)'],0,28,14,'l'),sp:[['Voltage','5 V'],['Current','≈0.2 A'],['Size','40 mm']],d:['Keeps a Pi or driver board cool.','يبرد الباي أو لوحة التشغيل.'],ds:'https://www.alldatasheet.com/view.jsp?Searchword=4010+fan',p:1,q:'5V 40mm cooling fan'},
/* ---- supplies & transistor (added for the simulator) ---- */
{id:'usb5v',cat:'power',en:'USB 5V supply (laptop/charger)',ar:'مصدر USB ‏5V (حاسوب أو شاحن)',w:96,h:62,shape:'supply',c:'#37474f',tag:'USB 5V',
 pins:[{n:'USB plug',x:96,y:16,s:'r'},{n:'+5V',x:96,y:34,s:'r'},{n:'GND',x:96,y:48,s:'r'}],sp:[['Output','5.0 V, up to 2 A'],['Note','Wire "USB plug" to a board USB port — it carries 5V and GND together']],
 d:['Powers a board the way a laptop USB port or phone charger does.','يزود اللوحة بالطاقة كما يفعل منفذ USB في الحاسوب أو شاحن الهاتف.'],ds:'https://www.usb.org/documents',p:2},
{id:'bench',cat:'power',en:'Bench power supply',ar:'مزود طاقة مختبري',w:120,h:80,shape:'supply',c:'#263238',tag:'BENCH',
 pins:[{n:'+',x:120,y:30,s:'r'},{n:'−',x:120,y:52,s:'r'}],sp:[['Output','0–30 V adjustable'],['Current','limit 0.1–5 A (constant-current mode)']],
 d:['Lab supply: set any voltage and a current limit.','مزود المختبر: اضبط أي جهد وحد التيار.'],ds:'https://www.alldatasheet.com/view.jsp?Searchword=power+supply',p:25},
{id:'npn',cat:'passive',en:'NPN transistor 2N2222',ar:'ترانزستور NPN ‏2N2222',w:40,h:56,shape:'to92',c:'#1b1b1b',tag:'2222',
 pins:R_(['E','B','C'],10,56,10,'b'),sp:[['Current','600 mA max'],['Type','NPN, gain ≈100'],['Note','Put a 1 kΩ resistor on the base to switch motors or relays from a GPIO']],
 d:['Electronic switch: a small base current turns on a big load.','مفتاح إلكتروني: تيار صغير في القاعدة يشغل حملاً كبيراً.'],ds:'https://www.onsemi.com/products/discrete-power-modules/general-purpose-and-low-vcesat-transistors/p2n2222a',p:0.05}
];
const PD=Object.fromEntries(PARTS.map(p=>[p.id,p]));
const pname=d=>LANG=='ar'?d.ar:d.en;
const fmtP=d=>{const b=typeof bestPrice=='function'?bestPrice(d):null;return b?`${b.p.toFixed(3)} OMR · ${b.shop.n}`:(d.ps=='o'?'':'≈')+d.p.toFixed(3)+' OMR'};

/* ================= 21 styles ================= */
const D_REAL={metal:'#c3c8cf',header:'#1c1c1c',chip:'#222222',pin:'#e2b33c',silk:'#ffffff',ds:'none'};
const STYLES=[
{id:'photo',en:'Photorealistic — workbench mat',ar:'واقعي — حصيرة طاولة العمل',bg:'#1c4b38',grid:'lines',gc:'#275f48',font:'system-ui,sans-serif',text:'#eef6f1',render:'real',fill:'real',stroke:'auto',sw:.7,r:6,det:D_REAL,photo:1,wire:{mode:'color',w:4.8,route:'curve',outline:1,shine:1},dark:1},
{id:'photow',en:'Photorealistic — studio white',ar:'واقعي — استوديو أبيض',bg:'#eef0f3',grid:'none',font:'system-ui,sans-serif',text:'#1f2937',render:'real',fill:'real',stroke:'auto',sw:.7,r:6,det:D_REAL,photo:1,wire:{mode:'color',w:4.8,route:'curve',outline:1,shine:1}},
{id:'3d',en:'3D — rendered in Blender',ar:'ثلاثي الأبعاد — مُصيَّر في Blender',bg:'#dde1e7',bg2:'#c3c9d2',grid:'lines',gc:'#cfd4dc',font:'system-ui,sans-serif',text:'#1f2937',render:'real',fill:'real',stroke:'auto',sw:.7,r:6,det:D_REAL,photo:1,d3:1,wire:{mode:'color',w:4.8,route:'curve',outline:1,shine:1}},
{id:'photowood',en:'Photorealistic — wooden desk',ar:'واقعي — مكتب خشبي',bg:'#5a3a1e',grid:'none',font:'system-ui,sans-serif',text:'#fff7ed',render:'real',fill:'real',stroke:'auto',sw:.7,r:6,det:D_REAL,photo:1,wood:1,dark:1,wire:{mode:'color',w:4.8,route:'curve',outline:1,shine:1}},
{id:'fidget',en:'Playful fidget (tap to squish!)',ar:'مرح — ألعاب الأصابع (اضغط للعب!)',bg:'#fdf4ff',bg2:'#e0f2fe',grid:'dots',gc:'#e9d5ff',font:'ui-rounded,"Nunito","Comic Sans MS",system-ui,sans-serif',text:'#3b0764',render:'real',fill:'kids',stroke:'#4c1d95',sw:2.6,r:16,fidget:1,det:{metal:'#f1f5f9',header:'#4c1d95',chip:'#4c1d95',pin:'#f472b6',silk:'#ffffff',ds:'#4c1d95'},wire:{mode:'color',w:6.5,route:'curve',outline:1}},
{id:'fritz',en:'Breadboard (report style)',ar:'لوحة التجارب (نمط التقرير)',bg:'#f3f4f6',grid:'dots',gc:'#cfd4dc',font:'system-ui,sans-serif',text:'#1f2937',render:'real',fill:'real',stroke:'auto',sw:1.2,r:6,det:D_REAL,wire:{mode:'color',w:3.2,route:'ortho',outline:1}},
{id:'schem',en:'Classic schematic',ar:'مخطط كلاسيكي',bg:'#ffffff',grid:'lines',gc:'#eceff3',font:'"Courier New",monospace',text:'#111',render:'schem',fill:'mono',stroke:'#111111',sw:1.6,r:0,det:{metal:'#fff',header:'#fff',chip:'#fff',pin:'#111',silk:'#111',ds:'#111'},wire:{mode:'mono',c:'#111111',w:1.6,route:'ortho'}},
{id:'blue',en:'Blueprint',ar:'المخطط الأزرق',bg:'#0d3b8c',grid:'lines',gc:'#2557ad',font:'"Courier New",monospace',text:'#e8f1ff',render:'schem',fill:'none',stroke:'#e8f1ff',sw:1.4,r:0,det:{metal:'none',header:'none',chip:'none',pin:'#e8f1ff',silk:'#e8f1ff',ds:'#e8f1ff'},wire:{mode:'mono',c:'#e8f1ff',w:1.5,route:'ortho'},dark:1},
{id:'neon',en:'Neon night',ar:'نيون ليلي',bg:'#07070d',grid:'dots',gc:'#1c1c32',font:'system-ui,sans-serif',text:'#e0e7ff',render:'real',fill:'dark',panel:'#0d1020',stroke:'light',sw:1.6,r:8,det:{metal:'none',header:'none',chip:'none',pin:'#7df9ff',silk:'#a5b4fc',ds:'#7df9ff'},wire:{mode:'neon',w:2.4,route:'curve'},filter:'glow',dark:1},
{id:'sketch',en:'Hand sketch',ar:'رسم يدوي',bg:'#fbfaf4',grid:'lines',gc:'#ebe6d6',font:'"Comic Sans MS","Comic Neue","Chalkboard SE",cursive',text:'#2b2b2b',render:'real',fill:'pastel',stroke:'#2b2b2b',sw:1.6,r:6,det:{metal:'#ececec',header:'#555',chip:'#666',pin:'#2b2b2b',silk:'#2b2b2b',ds:'#2b2b2b'},wire:{mode:'soft',w:2.4,route:'curve'},filter:'rough'},
{id:'pencil',en:'Pencil drawing',ar:'رسم بالقلم الرصاص',bg:'#f7f5ef',grid:'none',font:'Georgia,serif',text:'#444',render:'real',fill:'paper',stroke:'#4a4a4a',sw:1.2,r:4,det:{metal:'none',header:'none',chip:'none',pin:'#4a4a4a',silk:'#4a4a4a',ds:'#4a4a4a'},wire:{mode:'mono',c:'#555555',w:1.4,route:'curve'},filter:'pencil'},
{id:'flat',en:'Flat modern',ar:'مسطح حديث',bg:'#eef2f7',grid:'none',font:'system-ui,sans-serif',text:'#334155',render:'real',fill:'real',stroke:'none',sw:0,r:10,det:{metal:'#cbd5e1',header:'#334155',chip:'#1e293b',pin:'#fbbf24',silk:'#ffffff',ds:'none'},wire:{mode:'color',w:4,route:'straight'}},
{id:'term',en:'Retro terminal',ar:'شاشة طرفية قديمة',bg:'#020a02',grid:'dots',gc:'#0c2a0c',font:'Consolas,"Courier New",monospace',text:'#39ff6a',render:'schem',fill:'none',stroke:'#39ff6a',sw:1.3,r:0,det:{metal:'none',header:'none',chip:'none',pin:'#39ff6a',silk:'#39ff6a',ds:'#39ff6a'},wire:{mode:'mono',c:'#39ff6a',w:1.4,route:'ortho'},filter:'glow',dark:1},
{id:'synth',en:'Synthwave',ar:'سينث ويف',bg:'#1a0b2e',bg2:'#4a0f5c',grid:'lines',gc:'#3b1760',font:'system-ui,sans-serif',text:'#ffd6ff',render:'real',fill:'dark',panel:'#170a29',stroke:'#ff4fd8',sw:1.6,r:8,det:{metal:'none',header:'none',chip:'none',pin:'#29f0ff',silk:'#29f0ff',ds:'#29f0ff'},wire:{mode:'neon',w:2.4,route:'curve'},filter:'glow',dark:1},
{id:'pastel',en:'Soft pastel',ar:'ألوان باستيل',bg:'#fff7fb',grid:'dots',gc:'#f1d6e5',font:'system-ui,sans-serif',text:'#6b4a5e',render:'real',fill:'pastel',stroke:'soft',sw:1.4,r:12,det:{metal:'#e3e6ec',header:'#7b7b8a',chip:'#6b6b7a',pin:'#f1c96a',silk:'#4b3b4a',ds:'none'},wire:{mode:'pastel',w:3.6,route:'curve'}},
{id:'print',en:'Black & white print',ar:'أبيض وأسود للطباعة',bg:'#ffffff',grid:'none',font:'Arial,sans-serif',text:'#000',render:'schem',fill:'mono',stroke:'#000000',sw:1.2,r:2,det:{metal:'#fff',header:'#fff',chip:'#fff',pin:'#000',silk:'#000',ds:'#000'},wire:{mode:'mono',c:'#000000',w:1.3,route:'ortho'}},
{id:'pcb',en:'PCB copper',ar:'لوحة دوائر نحاسية',bg:'#0b5d2f',grid:'dots',gc:'#13733d',font:'Consolas,monospace',text:'#f4f1d0',render:'real',fill:'pcb',stroke:'#f4f1d0',sw:1.4,r:3,det:{metal:'#d4a73a',header:'rgba(0,0,0,.25)',chip:'#1d1d1d',pin:'#e8c25a',silk:'#f4f1d0',ds:'#f4f1d0'},wire:{mode:'mono',c:'#d6a83a',w:4,route:'ortho',pads:1},dark:1},
{id:'chalk',en:'Chalkboard',ar:'سبورة طباشير',bg:'#26352b',grid:'none',font:'"Comic Sans MS","Chalkboard SE",cursive',text:'#f1f1e6',render:'real',fill:'none',stroke:'#f1f1e6',sw:1.8,r:6,det:{metal:'none',header:'none',chip:'none',pin:'#f1f1e6',silk:'#f1f1e6',ds:'#f1f1e6'},wire:{mode:'pastel',w:2.6,route:'curve'},filter:'rough',dark:1},
{id:'mini',en:'Minimal line art',ar:'خطوط بسيطة',bg:'#ffffff',grid:'none',font:'Helvetica,Arial,sans-serif',text:'#666',render:'real',fill:'mono',stroke:'#9aa0a6',sw:1,r:6,det:{metal:'none',header:'none',chip:'none',pin:'#9aa0a6',silk:'#9aa0a6',ds:'#9aa0a6'},wire:{mode:'color',w:1.5,route:'straight'}},
{id:'hc',en:'High contrast',ar:'تباين عالٍ',bg:'#000000',grid:'none',font:'Verdana,sans-serif',text:'#ffffff',render:'real',fill:'black',stroke:'#ffff00',sw:2.5,r:4,det:{metal:'none',header:'none',chip:'none',pin:'#ffff00',silk:'#ffffff',ds:'#ffffff'},wire:{mode:'light',w:4,route:'ortho'},dark:1},
{id:'vintage',en:'Vintage engineering',ar:'هندسي قديم',bg:'#efe3c6',grid:'lines',gc:'#e0d0a8',font:'Georgia,"Times New Roman",serif',text:'#4a3520',render:'real',fill:'sepia',stroke:'#4a3520',sw:1.3,r:4,det:{metal:'#cbb994',header:'#5a4630',chip:'#4a3a28',pin:'#8a6a3a',silk:'#f7ecd2',ds:'none'},wire:{mode:'sepia',w:2.6,route:'curve'}},
{id:'cyber',en:'Cyberpunk',ar:'سايبربانك',bg:'#0a0a0a',grid:'lines',gc:'#262600',font:'Consolas,monospace',text:'#fcee0a',render:'real',fill:'dark',panel:'#111111',stroke:'#fcee0a',sw:1.6,r:0,det:{metal:'none',header:'none',chip:'none',pin:'#ff2a6d',silk:'#00f0ff',ds:'#00f0ff'},wire:{mode:'cyber',w:2.5,route:'ortho'},filter:'glow',dark:1},
{id:'kids',en:'Playful (kids)',ar:'مرح (للأطفال)',bg:'#fffbe6',grid:'dots',gc:'#ffe39a',font:'"Comic Sans MS",cursive',text:'#222',render:'real',fill:'kids',stroke:'#111111',sw:3,r:14,det:{metal:'#e8e8e8',header:'#333',chip:'#333',pin:'#ffcc00',silk:'#ffffff',ds:'#111111'},wire:{mode:'color',w:6,route:'curve',outline:1}},
{id:'glass',en:'Glass',ar:'زجاجي',bg:'#4f46e5',bg2:'#06b6d4',grid:'none',font:'system-ui,sans-serif',text:'#ffffff',render:'real',fill:'glass',stroke:'rgba(255,255,255,.8)',sw:1.4,r:12,det:{metal:'rgba(255,255,255,.3)',header:'rgba(0,0,0,.22)',chip:'rgba(0,0,0,.25)',pin:'#ffffff',silk:'#ffffff',ds:'rgba(255,255,255,.6)'},wire:{mode:'light',w:3,route:'curve'},dark:1},
{id:'harness',en:'Thick cable harness',ar:'حزمة كابلات سميكة',bg:'#2b2f36',grid:'dots',gc:'#3a3f49',font:'system-ui,sans-serif',text:'#e5e7eb',render:'real',fill:'real',stroke:'auto',sw:1.2,r:6,det:D_REAL,wire:{mode:'color',w:7,route:'curve',outline:1,shine:1},dark:1},
{id:'desert',en:'Omani desert',ar:'الصحراء العمانية',bg:'#eddcb8',grid:'lines',gc:'#e0c99a',font:'Georgia,serif',text:'#5a1f1f',render:'real',fill:'desert',stroke:'#6b2424',sw:1.3,r:8,det:{metal:'#d8c49a',header:'#4a2a1a',chip:'#3a1f14',pin:'#c9962b',silk:'#fff5e1',ds:'none'},wire:{mode:'color',w:3,route:'curve',outline:1}}
];
let TH=STYLES[0],ROUTE='';
const sName=s=>LANG=='ar'?s.ar:s.en;

function F(th,c){switch(th.fill){
 case'real':return c;case'pastel':return mix(c,'#ffffff',.55);case'dark':return th.panel;case'mono':return '#ffffff';case'paper':return '#fbfaf6';
 case'sepia':return mix(mix(c,'#8a8a8a',.55),'#c9a66b',.45);case'none':return 'none';case'glass':return 'rgba(255,255,255,.16)';
 case'desert':return mix(c,'#d9b77e',.35);case'kids':return mix(c,'#ffffff',.12);case'black':return '#000000';case'pcb':return 'rgba(0,0,0,.16)';}return c}
function S(th,c){if(th.stroke=='auto')return mix(c,'#000000',.45);if(th.stroke=='light')return mix(c,'#ffffff',.5);if(th.stroke=='soft')return mix(c,'#000000',.22);return th.stroke}
function WCOL(th,c){const m=th.wire.mode;
 if(m=='mono')return th.wire.c;if(m=='pastel')return mix(c,'#ffffff',.45);if(m=='soft')return mix(c,'#333333',.15);
 if(m=='neon')return lum(c)<.2?'#8fa3ff':mix(c,'#ffffff',.25);if(m=='light')return lum(c)<.25?'#c0c0c0':c;
 if(m=='sepia')return mix(c,'#7a5a35',.55);if(m=='cyber')return lum(c)<.25?'#00f0ff':c;
 if(th.dark&&lum(c)<.15)return '#5a5a5a';return c}


const PROPS={resistor:{r:220},led:{color:'red'},pot:{knob:50},button:{pressed:false},lipo:{cap:2200},b18650:{cap:2600},b9v:{cap:500},bench:{v:12,ilim:3},lm2596:{vout:5},usb5v:{}};
const LEDC={red:['#e53935',2.0],green:['#43a047',2.2],blue:['#1e88e5',3.0],yellow:['#fdd835',2.1],white:['#f5f5f5',3.0]};
const RVALS=[10,47,100,220,330,470,1000,2200,4700,10000,22000,47000,100000];
const fmtR=r=>r>=1e6?(r/1e6)+' MΩ':r>=1000?(r/1000)+' kΩ':r+' Ω';

/* ================= where to buy =================
 Prices converted to OMR: 1 AED = 0.1047 OMR, 1 USD = 0.3845 OMR (pegged rates).
 Researched Dec 2026; online prices change daily — the links let students check the latest. */
const SHOPS={
 robo:{n:'RoboCirkit',ar:'روبوسيركت',where:['Al Khoud, Muscat — local','الخوض، مسقط — محلي'],url:q=>`https://robocirkit.com/search?q=${encodeURIComponent(q)}`},
 oasis:{n:'Oasis Tech Oman',ar:'أواسيس تك عُمان',where:['Oman — local','عُمان — محلي'],url:q=>`https://oasistechoman.com/?s=${encodeURIComponent(q)}&post_type=product`},
 amazon:{n:'Amazon.ae',ar:'أمازون الإمارات',where:['UAE — check delivery to Oman at checkout','الإمارات — تحقق من التوصيل إلى عُمان عند الدفع'],url:q=>`https://www.amazon.ae/s?k=${encodeURIComponent(q)}`},
 ali:{n:'AliExpress',ar:'علي إكسبرس',where:['China — about 1–3 weeks to Oman','الصين — حوالي 1–3 أسابيع إلى عُمان'],url:q=>`https://www.aliexpress.com/w/wholesale-${encodeURIComponent(q.trim().replace(/\s+/g,'-'))}.html`}};
const BUY={
 mega:{robo:{p:7.9,u:'https://robocirkit.com/collections/boards'}},
 esp32cam:{robo:{p:6.5,u:'https://robocirkit.com/collections/boards'}},
 bluepill:{robo:{p:3.0,u:'https://robocirkit.com/collections/boards',n:'STM32 board'}},
 mg996r:{robo:{p:2.9,u:'https://robocirkit.com/collections/servo-motors'}},
 stepper:{robo:{p:0.9,u:'https://robocirkit.com/collections/servo-motors',n:'4-phase mini stepper'}},
 mq2:{robo:{p:1.2,u:'https://robocirkit.com/collections/sensors'}},
 rc522:{robo:{p:1.5,u:'https://robocirkit.com/collections/sensors',n:'I2C version'}},
 vl53l0x:{robo:{p:2.0,u:'https://robocirkit.com/collections/sensors',n:'sale price, sold out when checked'}},
 mpu6050:{robo:{p:1.2,u:'https://robocirkit.com/collections/sensors'}},
 irobs:{robo:{p:0.7,u:'https://robocirkit.com/collections/sensors'}},
 dht22:{robo:{p:2.2,u:'https://robocirkit.com/collections/sensors'}},
 sht3x:{robo:{p:1.8,u:'https://robocirkit.com/collections/sensors',n:'GY-SHT31-D'}},
 gps:{robo:{p:3.0,u:'https://robocirkit.com/collections/sensors',n:'GY-NEO-6MV2'}},
 ttp223:{robo:{p:0.7,u:'https://robocirkit.com/collections/sensors'}},
 waterlvl:{robo:{p:0.8,u:'https://robocirkit.com/collections/sensors'}},
 oled:{robo:{p:2.2,u:'https://robocirkit.com/collections/display'}},
 lcd1602:{robo:{p:1.5,u:'https://robocirkit.com/collections/display',n:'LCD 1602 I2C module'}},
 tm1637:{robo:{p:0.75,u:'https://robocirkit.com/collections/display',n:'4-digit 7-seg'}},
 sim800l:{robo:{p:5.0,u:'https://robocirkit.com/collections/accessories'}},
 rpi5:{oasis:{p:38,u:'https://oasistechoman.com/product/raspberry-pi-5-4gb'},amazon:{p:62.21,u:'https://www.amazon.ae/Raspberry-Pi-SC1111-5-4GB/dp/B0CK3L9WD3',n:'4GB, ships from outside UAE'}},
 uno:{robo:{p:2.4,u:'https://robocirkit.com/collections/boards',n:'UNO R3 [Revised]'},oasis:{p:5},amazon:{p:3.665,u:'https://www.amazon.ae/Arduino-Uno-R3-ATmega328P-Cable/dp/B01LCN8IRK',n:'compatible board + cable; original A000066 ≈12.56 OMR'},ali:{p:1.726,u:'https://www.aliexpress.com/i/3256803887660401.html',n:'CH340 clone'}},
 nano:{oasis:{p:5.5},amazon:{p:2.827,u:'https://www.amazon.ae/arduino-atmega328p/s?k=arduino+atmega328p',n:'Nano V3 clone'}},
 esp32:{robo:{p:3.9,u:'https://robocirkit.com/collections/boards',n:'ESP32-32S (sold out when checked)'},amazon:{p:3.559,u:'https://www.amazon.ae/Development-ESP-WROOM-32-Bluetooth-Integrated-Compatible/dp/B07WCG1PLV'},ali:{p:1.615,u:'https://www.aliexpress.com/w/wholesale-esp32-devkit-v1.html',n:'≈US$4.20 delivered'}},
 sg90:{robo:{p:1.0,u:'https://robocirkit.com/collections/servo-motors'},amazon:{p:1.204,u:'https://www.amazon.ae/TowerPro-micro-servo-arduino-raspberry/dp/B0839NZK1P'},ali:{p:0.223,u:'https://www.aliexpress.com/w/wholesale-sg90-micro-servo.html',n:'4-pack ≈US$2.33 → per servo'}},
 hcsr04:{robo:{p:0.9,u:'https://robocirkit.com/collections/sensors'},oasis:{p:1.1},amazon:{p:1.674,u:'https://www.amazon.ae/Besomi-Electronics-Ultrasonic-HC-SR04-Distance/dp/B0CJMGPCBR'},ali:{p:0.385,u:'https://www.aliexpress.com/w/wholesale-ultrasonic-sensor-hc-sr04.html',n:'typically US$1–3'}},
 l298n:{robo:{p:1.2,u:'https://robocirkit.com/collections/servo-motors'},amazon:{p:2.408,u:'https://www.amazon.ae/Yanmis-Driver-Channel-Stepper-Anti-Jamming/dp/B0FY1TMBBH'}},
 dht11:{oasis:{p:3}},dht22:{oasis:{p:3.6}},mpu6050:{oasis:{p:1.7}},pir:{oasis:{p:.9}},soil:{oasis:{p:1}},mq135:{oasis:{p:2.3}},irobs:{oasis:{p:.7}},rain:{oasis:{p:1}},ldr:{oasis:{p:.05}},hx711:{oasis:{p:1}},sdcard:{oasis:{p:1}},ds3231:{oasis:{p:.8}}
};
const buyQ=d=>d.q||d.en.replace(/\(.*?\)/g,'').replace(/[“”"]/g,'').trim();
function buyList(d){const b=BUY[d.id]||{};return Object.keys(SHOPS).map(k=>{const x=b[k];return{k,shop:SHOPS[k],p:x&&x.p!=null?x.p:null,u:(x&&x.u)||SHOPS[k].url(buyQ(d)),n:x&&x.n}})}
function bestPrice(d,shop){const L=buyList(d).filter(x=>x.p!=null&&(!shop||x.k==shop));if(!L.length)return null;return L.reduce((a,b)=>a.p<=b.p?a:b)}
