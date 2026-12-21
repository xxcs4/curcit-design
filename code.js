"use strict";
/* =====================================================================
   Starter-code generator: reads the wiring and writes a program that
   names every pin, sets it up and does something sensible with it.
   Arduino C++ (Uno/Nano/Mega/ESP32/ESP8266/STM32), MicroPython (Pico),
   Python gpiozero (Raspberry Pi).
   ===================================================================== */
function codeLang(type){return type=='pico'||type=='picow'?'micropython':(type=='rpi5'||type=='rpizero2w')?'python':'arduino'}
function pinNum(type,name){const t=tok(name),n=name;
 if(type=='rpi5'||type=='rpizero2w'||type=='esp32c3'){const m=n.match(/GPIO(\d+)/);return m?m[1]:null}
 if(type=='pico'||type=='picow'){const m=n.match(/GP(\d+)/);return m?m[1]:null}
 if(type=='esp32'){const map={VP:'36',VN:'39',TX0:'1',RX0:'3',TX2:'17',RX2:'16'};if(map[t])return map[t];const m=t.match(/^D(\d+)/);return m?m[1]:null}
 if(type=='esp32cam'){if(t=='U0R')return'3';if(t=='U0T')return'1';const m=t.match(/^IO(\d+)/);return m?m[1]:null}
 if(type=='esp8266'||type=='d1mini'){if(t=='RX')return'3';if(t=='TX')return'1';return/^(D\d+|A0)$/.test(t)?t:null}
 if(type=='nanoesp32')return/^(D\d+|A\d)$/.test(t)?t:null;
 if(type=='bluepill'){const m=t.match(/^([ABC])(\d+)$/);return m?`P${m[1]}${m[2]}`:null}
 const m=t.match(/^D(\d+)$/);if(m)return m[1];if(/^A\d+$/.test(t))return t;return null}
const ident=s=>String(s||'part').toUpperCase().replace(/[^A-Z0-9]+/g,'_').replace(/^_|_$/g,'').replace(/^(\d)/,'P$1')||'PART';
function codeModel(st){
 const boards=st.parts.filter(p=>BOARDS[p.type]);if(!boards.length)return null;
 const board=boards.find(p=>codeLang(p.type)=='arduino')||boards[0];const B=BOARDS[board.type];
 const net=netlist(st);const partOf=k=>{const[u,i]=k.split('#')[0].split(':').map(Number);const p=st.parts.find(q=>q.uid===u);return p?{p,i,pin:PD[p.type].pins[i].n}:null};
 const conns=[];const used=new Set();
 PD[board.type].pins.forEach((pin,i)=>{if(!B.gpio.test(tok(pin.n)))return;const k=board.uid+':'+i;const n=net.nodeOf.get(k);if(n==null)return;
  let items=net.members[n].filter(x=>x!==k).map(partOf).filter(x=>x&&x.p.uid!==board.uid&&PD[x.p.type].shape!='breadboard');
  // look through a series resistor (LED + resistor, divider, transistor base)
  const extra=[];for(const it of items)if(it.p.type=='resistor'){const oi=it.i==0?1:0,ok=it.p.uid+':'+oi,on=net.nodeOf.get(ok);if(on!=null)net.members[on].filter(x=>x!==ok).map(partOf).filter(x=>x&&x.p.uid!==board.uid&&x.p.type!='resistor'&&PD[x.p.type].shape!='breadboard').forEach(x=>extra.push(Object.assign({via:it.p},x)))}
  items=items.filter(x=>x.p.type!='resistor').concat(extra);if(!items.length)return;
  const num=pinNum(board.type,pin.n);if(num==null)return;conns.push({pin:pin.n,num,items,ctl:SIM.ctl[k]})});
 const parts=st.parts.filter(p=>p!==board&&!BOARDS[p.type]);
 const i2c=parts.filter(p=>MODS[p.type]&&MODS[p.type].i2c);
 return{board,lang:codeLang(board.type),conns,parts,i2c}}
function roleOf(it){const t=it.p.type,n=it.pin;
 if(t=='led'||t=='rgbled')return'led';if(t=='buzzer')return'buzzer';if(SERVO[t])return'servo';if(t=='esc45'||t=='bldcesc')return'esc';
 if(t=='hcsr04')return n=='TRIG'?'trig':'echo';if(t=='dht11'||t=='dht22')return'dht';if(t=='button'||t=='ttp223'||t=='slidesw')return t=='ttp223'?'touch':'button';
 if(t=='pir'||t=='irobs'||t=='flame'||t=='hall'||t=='ky040'||(t=='rain'&&n=='DO')||(t=='soil'&&n=='DO')||(t=='mq2'&&n=='DO')||(t=='mq135'&&n=='DO')||(t=='ky038'&&n=='DO'))return'din';
 if(['pot','ldr','ntc','soil','mq2','mq135','rain','waterlvl','ky038','acs712','joystick'].includes(t))return'ain';
 if(t=='relay'||t=='npn'||t=='irf520'||t=='l298n'||t=='uln2003'||t=='tb6612fng'||t=='laser')return'dout';
 if(t=='a4988')return n=='STEP'?'step':n=='DIR'?'dir':'dout';
 if(t=='ws2812')return'neo';if(t=='ds18b20')return'onewire';
 if(/SDA|SCL/.test(n))return'i2c';return'other'}
function genCode(st){const M=codeModel(st);if(!M)return{lang:'text',file:'notes.txt',code:'// Add a microcontroller board (Arduino, ESP32, Pico or Raspberry Pi) and wire parts to its pins.\n// CircuitCraft will then write starter code for you.'};
 const L=[];const seen=new Set();const defs=[];
 for(const c of M.conns)for(const it of c.items){const r=roleOf(it);if(r=='i2c')continue;let nm=ident(it.p.label)+(r=='trig'?'_TRIG':r=='echo'?'_ECHO':r=='step'?'_STEP':r=='dir'?'_DIR':it.p.type=='joystick'?'_'+ident(it.pin):'')+'_PIN';let k=2;while(seen.has(nm))nm=nm.replace(/_PIN$/,'')+'_'+(k++)+'_PIN';seen.add(nm);defs.push({nm,num:c.num,role:r,it,pin:c.pin})}
 const tidy=s=>s.replace(/\n{3,}/g,'\n\n');if(M.lang=='arduino')return{lang:'arduino',file:'circuit.ino',code:tidy(genArduino(M,defs))};
 if(M.lang=='micropython')return{lang:'micropython',file:'main.py',code:genMicroPython(M,defs)};
 return{lang:'python',file:'circuit.py',code:genPython(M,defs)}}
function genArduino(M,defs){const esp=['esp32','esp32cam','nanoesp32','esp32c3'].includes(M.board.type);const has=r=>defs.some(d=>d.role==r);const o=[];
 o.push(`// ${M.board.label} — starter code generated by CircuitCraft`,`// Board: ${PD[M.board.type].en}. Change the logic in loop() to fit your project.`,'');
 if(has('servo')||has('esc'))o.push(esp?'#include <ESP32Servo.h>      // Library Manager: "ESP32Servo"':'#include <Servo.h>');
 if(has('dht'))o.push('#include <DHT.h>              // Library Manager: "DHT sensor library" (Adafruit)');
 if(has('neo'))o.push('#include <Adafruit_NeoPixel.h> // Library Manager: "Adafruit NeoPixel"');
 if(has('onewire'))o.push('#include <OneWire.h>           // Library Manager: "OneWire"','#include <DallasTemperature.h> // Library Manager: "DallasTemperature"');
 if(M.i2c.length)o.push('#include <Wire.h>');
 const i2cT=new Set(M.i2c.map(p=>p.type));
 if(i2cT.has('oled'))o.push('#include <Adafruit_SSD1306.h>   // Library Manager: "Adafruit SSD1306"');
 if(i2cT.has('lcd1602'))o.push('#include <LiquidCrystal_I2C.h> // Library Manager: "LiquidCrystal I2C"');
 if(i2cT.has('sht3x'))o.push('#include <Adafruit_SHT31.h>    // Library Manager: "Adafruit SHT31"');
 if(i2cT.has('vl53l0x'))o.push('#include <Adafruit_VL53L0X.h> // Library Manager: "Adafruit VL53L0X"');
 if(i2cT.has('bh1750'))o.push('#include <BH1750.h>           // Library Manager: "BH1750" (claws)');
 if(i2cT.has('ina219'))o.push('#include <Adafruit_INA219.h>  // Library Manager: "Adafruit INA219"');
 if(i2cT.has('bme280'))o.push('#include <Adafruit_BME280.h>  // Library Manager: "Adafruit BME280 Library"');
 if(i2cT.has('bmp280'))o.push('#include <Adafruit_BMP280.h>  // Library Manager: "Adafruit BMP280 Library"');
 if(i2cT.has('mpu6050'))o.push('#include <Adafruit_MPU6050.h> // Library Manager: "Adafruit MPU6050"');
 if(i2cT.has('adxl345'))o.push('#include <Adafruit_ADXL345_U.h> // Library Manager: "Adafruit ADXL345"');
 if(i2cT.has('hmc5883l'))o.push('#include <Adafruit_HMC5883_U.h> // Library Manager: "Adafruit HMC5883 Unified"');
 if(i2cT.has('pca9685'))o.push('#include <Adafruit_PWMServoDriver.h> // Library Manager: "Adafruit PWM Servo Driver"');
 if(i2cT.has('max30102'))o.push('#include <MAX30105.h>         // Library Manager: "SparkFun MAX3010x"');
 if(i2cT.has('ds3231'))o.push('#include <RTClib.h>           // Library Manager: "RTClib" (Adafruit)');
 o.push('');for(const d of defs)o.push(`const int ${d.nm} = ${d.num};${' '.repeat(Math.max(1,22-d.nm.length-String(d.num).length))}// ${d.it.p.label}: ${d.it.pin}${d.it.via?' (through '+d.it.via.label+')':''}`);
 o.push('');const servos=defs.filter(d=>d.role=='servo'||d.role=='esc');servos.forEach(d=>o.push(`Servo ${d.nm.replace(/_PIN$/,'').toLowerCase()};`));
 defs.filter(d=>d.role=='dht').forEach(d=>o.push(`DHT ${d.nm.replace(/_PIN$/,'').toLowerCase()}(${d.nm}, ${d.it.p.type=='dht11'?'DHT11':'DHT22'});`));
 defs.filter(d=>d.role=='neo').forEach(d=>o.push(`Adafruit_NeoPixel strip(5, ${d.nm}, NEO_GRB + NEO_KHZ800);`));
 defs.filter(d=>d.role=='onewire').forEach((d,idx)=>o.push(`OneWire ow${idx}(${d.nm});`,`DallasTemperature ds${idx}(&ow${idx});`));
 if(i2cT.has('oled'))o.push('Adafruit_SSD1306 display(128, 64, &Wire, -1);');
 if(i2cT.has('lcd1602'))o.push('LiquidCrystal_I2C lcd(0x27, 16, 2);');
 if(i2cT.has('sht3x'))o.push('Adafruit_SHT31 sht = Adafruit_SHT31();');
 if(i2cT.has('vl53l0x'))o.push('Adafruit_VL53L0X lox = Adafruit_VL53L0X();');
 if(i2cT.has('bh1750'))o.push('BH1750 lightMeter;');
 if(i2cT.has('ina219'))o.push('Adafruit_INA219 ina219;');
 if(i2cT.has('bme280'))o.push('Adafruit_BME280 bme;');
 if(i2cT.has('bmp280'))o.push('Adafruit_BMP280 bmp;');
 if(i2cT.has('mpu6050'))o.push('Adafruit_MPU6050 mpu;');
 if(i2cT.has('adxl345'))o.push('Adafruit_ADXL345_Unified accel = Adafruit_ADXL345_Unified(12345);');
 if(i2cT.has('hmc5883l'))o.push('Adafruit_HMC5883_Unified mag = Adafruit_HMC5883_Unified(54321);');
 if(i2cT.has('pca9685'))o.push('Adafruit_PWMServoDriver pwm = Adafruit_PWMServoDriver(0x40);');
 if(i2cT.has('max30102'))o.push('MAX30105 particleSensor;');
 if(i2cT.has('ds3231'))o.push('RTC_DS3231 rtc;');
 o.push('','void setup() {','  Serial.begin(115200);');
 let owi=0;
 for(const d of defs){const v=d.nm.replace(/_PIN$/,'').toLowerCase();
  if(['led','buzzer','dout','trig','step','dir'].includes(d.role))o.push(`  pinMode(${d.nm}, OUTPUT);`);
  else if(d.role=='button')o.push(`  pinMode(${d.nm}, INPUT_PULLUP);   // pressed = LOW`);
  else if(['echo','din','touch'].includes(d.role))o.push(`  pinMode(${d.nm}, INPUT);`);
  else if(d.role=='servo')o.push(`  ${v}.attach(${d.nm});`);
  else if(d.role=='esc')o.push(`  ${v}.attach(${d.nm}, 1000, 2000);`,`  ${v}.writeMicroseconds(1500);   // neutral — lets the ESC arm safely`,'  delay(2000);');
  else if(d.role=='dht')o.push(`  ${v}.begin();`);
  else if(d.role=='onewire')o.push(`  ds${owi++}.begin();`);
  else if(d.role=='neo')o.push('  strip.begin();','  strip.show();')}
 if(M.i2c.length)o.push('  Wire.begin();');
 if(i2cT.has('oled'))o.push('  display.begin(SSD1306_SWITCHCAPVCC, 0x3C);','  display.clearDisplay();');
 if(i2cT.has('lcd1602'))o.push('  lcd.init();','  lcd.backlight();');
 if(i2cT.has('sht3x'))o.push('  sht.begin(0x44);');
 if(i2cT.has('vl53l0x'))o.push('  lox.begin();');
 if(i2cT.has('bh1750'))o.push('  lightMeter.begin();');
 if(i2cT.has('ina219'))o.push('  ina219.begin();');
 if(i2cT.has('bme280'))o.push('  bme.begin(0x76);');
 if(i2cT.has('bmp280'))o.push('  bmp.begin(0x76);');
 if(i2cT.has('mpu6050'))o.push('  mpu.begin();');
 if(i2cT.has('adxl345'))o.push('  accel.begin();');
 if(i2cT.has('hmc5883l'))o.push('  mag.begin();');
 if(i2cT.has('pca9685'))o.push('  pwm.begin();','  pwm.setPWMFreq(50);');
 if(i2cT.has('max30102'))o.push('  particleSensor.begin(Wire);','  particleSensor.setup();');
 if(i2cT.has('ds3231'))o.push('  rtc.begin();');
 o.push('}','','void loop() {');
 owi=0;
 for(const d of defs){const v=d.nm.replace(/_PIN$/,'').toLowerCase();
  if(d.role=='led'||d.role=='dout'||d.role=='buzzer')o.push(`  digitalWrite(${d.nm}, HIGH);   // ${d.it.p.label} on`);
  else if(d.role=='step')o.push(`  for (int i = 0; i < 200; i++) { digitalWrite(${d.nm}, HIGH); delayMicroseconds(800); digitalWrite(${d.nm}, LOW); delayMicroseconds(800); }`);
  else if(d.role=='dir')o.push(`  digitalWrite(${d.nm}, HIGH);   // step direction`);
  else if(d.role=='trig'){const e=defs.find(x=>x.role=='echo'&&x.it.p.uid==d.it.p.uid);if(e)o.push(`  digitalWrite(${d.nm}, LOW); delayMicroseconds(2);`,`  digitalWrite(${d.nm}, HIGH); delayMicroseconds(10); digitalWrite(${d.nm}, LOW);`,`  long ${v}_cm = pulseIn(${e.nm}, HIGH, 30000) / 58;`,`  Serial.print("Distance: "); Serial.print(${v}_cm); Serial.println(" cm");`)}
  else if(d.role=='button'||d.role=='din'||d.role=='touch')o.push(`  Serial.print("${d.it.p.label}: "); Serial.println(digitalRead(${d.nm}));`);
  else if(d.role=='ain')o.push(`  Serial.print("${d.it.p.label} ${d.it.pin}: "); Serial.println(analogRead(${d.nm}));`);
  else if(d.role=='servo')o.push(`  for (int a = 0; a <= 180; a += 5) { ${v}.write(a); delay(15); }`,`  for (int a = 180; a >= 0; a -= 5) { ${v}.write(a); delay(15); }`);
  else if(d.role=='esc')o.push(`  ${v}.writeMicroseconds(1600);   // gentle forward — keep wheels off the ground when testing`);
  else if(d.role=='dht')o.push(`  Serial.print("Temp: "); Serial.print(${v}.readTemperature()); Serial.print(" C  Humidity: "); Serial.println(${v}.readHumidity());`);
  else if(d.role=='onewire'){const idx=owi++;o.push(`  ds${idx}.requestTemperatures();`,`  Serial.print("DS18B20: "); Serial.println(ds${idx}.getTempCByIndex(0));`)}
  else if(d.role=='neo')o.push('  for (int i = 0; i < 5; i++) strip.setPixelColor(i, strip.Color(0, 80, 255));','  strip.show();')}
 if(i2cT.has('sht3x'))o.push('  Serial.print("SHT3x: "); Serial.print(sht.readTemperature()); Serial.print(" C "); Serial.println(sht.readHumidity());');
 if(i2cT.has('vl53l0x'))o.push('  VL53L0X_RangingMeasurementData_t m; lox.rangingTest(&m, false);','  Serial.print("Range mm: "); Serial.println(m.RangeMilliMeter);');
 if(i2cT.has('bh1750'))o.push('  Serial.print("Light: "); Serial.print(lightMeter.readLightLevel()); Serial.println(" lx");');
 if(i2cT.has('ina219'))o.push('  Serial.print("Bus V: "); Serial.print(ina219.getBusVoltage_V()); Serial.print("  mA: "); Serial.println(ina219.getCurrent_mA());');
 if(i2cT.has('bme280'))o.push('  Serial.print("BME280 T: "); Serial.print(bme.readTemperature()); Serial.print(" H: "); Serial.print(bme.readHumidity()); Serial.print(" P: "); Serial.println(bme.readPressure() / 100.0);');
 if(i2cT.has('bmp280'))o.push('  Serial.print("BMP280 T: "); Serial.print(bmp.readTemperature()); Serial.print(" P: "); Serial.println(bmp.readPressure() / 100.0);');
 if(i2cT.has('mpu6050'))o.push('  sensors_event_t a, g, temp; mpu.getEvent(&a, &g, &temp);','  Serial.print("Accel Z: "); Serial.println(a.acceleration.z);');
 if(i2cT.has('adxl345'))o.push('  sensors_event_t ev; accel.getEvent(&ev);','  Serial.print("X: "); Serial.print(ev.acceleration.x); Serial.print(" Y: "); Serial.println(ev.acceleration.y);');
 if(i2cT.has('hmc5883l'))o.push('  sensors_event_t ev; mag.getEvent(&ev);','  Serial.print("Heading rad: "); Serial.println(atan2(ev.magnetic.y, ev.magnetic.x));');
 if(i2cT.has('pca9685'))o.push('  pwm.setPWM(0, 0, 307);   // servo channel 0 to ~90 degrees');
 if(i2cT.has('max30102'))o.push('  Serial.print("IR: "); Serial.println(particleSensor.getIR());');
 if(i2cT.has('ds3231'))o.push('  DateTime now = rtc.now(); Serial.println(now.timestamp());');
 if(i2cT.has('oled'))o.push('  display.clearDisplay(); display.setTextSize(2); display.setTextColor(SSD1306_WHITE);','  display.setCursor(0, 0); display.println("Hello!"); display.display();');
 if(i2cT.has('lcd1602'))o.push('  lcd.setCursor(0, 0); lcd.print("Hello CircuitCraft");');
 o.push('  delay(500);');for(const d of defs)if(d.role=='led'||d.role=='buzzer')o.push(`  digitalWrite(${d.nm}, LOW);`);o.push('  delay(500);','}');return o.join('\n')}
function genMicroPython(M,defs){const o=[`# ${M.board.label} — MicroPython starter code generated by CircuitCraft`,'from machine import Pin, PWM, ADC'+(M.i2c.length?', I2C':''),'import time',''];
 if(M.i2c.length){
  let sda='4',scl='5';
  for(const c of M.conns)for(const it of c.items){if(/SDA/i.test(it.pin))sda=c.num;if(/SCL/i.test(it.pin))scl=c.num}
  o.push(`i2c = I2C(0, sda=Pin(${sda}), scl=Pin(${scl}), freq=400000)`,'print("I2C devices:", [hex(x) for x in i2c.scan()])','');
 }
 for(const d of defs){const v=d.nm.replace(/_PIN$/,'').toLowerCase();
  if(['led','buzzer','dout','trig','step','dir'].includes(d.role))o.push(`${v} = Pin(${d.num}, Pin.OUT)   # ${d.it.p.label}`);
  else if(d.role=='button')o.push(`${v} = Pin(${d.num}, Pin.IN, Pin.PULL_UP)   # pressed = 0`);
  else if(['echo','din','touch','dht'].includes(d.role))o.push(`${v} = Pin(${d.num}, Pin.IN)   # ${d.it.p.label}`);
  else if(d.role=='ain')o.push(`${v} = ADC(${d.num})   # ${d.it.p.label}`);
  else if(d.role=='servo'||d.role=='esc')o.push(`${v} = PWM(Pin(${d.num})); ${v}.freq(50)   # ${d.it.p.label}`)}
 o.push('','while True:');for(const d of defs){const v=d.nm.replace(/_PIN$/,'').toLowerCase();
  if(['led','buzzer','dout'].includes(d.role))o.push(`    ${v}.toggle()`);
  else if(d.role=='step')o.push(`    for _ in range(200): ${v}.value(1); time.sleep_us(800); ${v}.value(0); time.sleep_us(800)`);
  else if(['button','din','touch'].includes(d.role))o.push(`    print("${d.it.p.label}:", ${v}.value())`);
  else if(d.role=='ain')o.push(`    print("${d.it.p.label}:", ${v}.read_u16())`);
  else if(d.role=='servo')o.push(`    ${v}.duty_u16(4915)   # 1.5 ms = 90 degrees`)}
 o.push('    time.sleep(0.5)');return o.join('\n')}
function genPython(M,defs){const o=[`# ${M.board.label} — Python starter code generated by CircuitCraft (gpiozero, BCM pin numbers)`,'from gpiozero import LED, Buzzer, Button, OutputDevice, DigitalInputDevice, Servo, DistanceSensor, MotionSensor','from time import sleep',''];
 const done=new Set();for(const d of defs){const v=d.nm.replace(/_PIN$/,'').toLowerCase();
  if(d.role=='led')o.push(`${v} = LED(${d.num})`);else if(d.role=='buzzer')o.push(`${v} = Buzzer(${d.num})`);else if(d.role=='dout')o.push(`${v} = OutputDevice(${d.num})`);
  else if(d.role=='button')o.push(`${v} = Button(${d.num})`);else if(d.it.p.type=='pir')o.push(`${v} = MotionSensor(${d.num})`);else if(['din','touch'].includes(d.role))o.push(`${v} = DigitalInputDevice(${d.num})`);
  else if(d.role=='servo')o.push(`${v} = Servo(${d.num})`);else if(d.role=='esc')o.push(`${v} = Servo(${d.num}, min_pulse_width=0.001, max_pulse_width=0.002)  # ESC: value 0 = neutral`);
  else if(d.role=='trig'&&!done.has(d.it.p.uid)){const e=defs.find(x=>x.role=='echo'&&x.it.p.uid==d.it.p.uid);if(e){o.push(`${v} = DistanceSensor(echo=${e.num}, trigger=${d.num})  # use a divider on ECHO: 5 V → 3.3 V`);done.add(d.it.p.uid)}}}
 if(defs.some(d=>d.role=='ain'))o.push('# The Raspberry Pi has no analog inputs: use an ADC such as the ADS1115 for analog sensors.');
 o.push('','while True:');for(const d of defs){const v=d.nm.replace(/_PIN$/,'').toLowerCase();
  if(['led','buzzer','dout'].includes(d.role))o.push(`    ${v}.toggle()`);else if(d.role=='servo')o.push(`    ${v}.mid()`);else if(d.role=='trig'&&done.has(d.it.p.uid))o.push(`    print("Distance:", round(${v}.distance * 100), "cm")`);else if(['button','din','touch'].includes(d.role))o.push(`    print("${d.it.p.label}:", ${v}.value)`)}
 o.push('    sleep(0.5)');return o.join('\n')}
function codePrompt(goal,cur){return`You are an embedded programmer helping a diploma student. Write a complete, working program for this circuit in CircuitCraft.

${netText(st)}

${simText()}

Starting code (pins already named correctly — keep these pin numbers):
${cur}

${goal?`What the program should do: ${goal}\n`:'Make the program do the obvious useful thing for these parts.\n'}
Rules: keep the same language and pin numbers; use common libraries and name them in a comment with how to install them; add short comments a student can follow; keep it under 120 lines. Reply with only the code, no explanation and no markdown fences.`}
