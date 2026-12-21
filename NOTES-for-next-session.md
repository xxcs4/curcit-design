# Work in progress (paused 21 Dec 2026)

Done and saved:
- Make mode (`pcb.js`): footprints, design-based placement + "Pack tight", A* auto-router (1 or 2 layers, rip-up retries),
  PCB view, footprint drag/rotate, G-code (isolation / drill / outline), Gerber + Excellon zip, toner-transfer SVG.
- Hooked into `app.js` (Make button, Make tab, `setMake()`, `renderMake()`), `index.html` loads `pcb.js` before `app.js`.

Not done yet:
- **More parts** were planned but not added: Pico W, Wemos D1 mini, ESP32-C3 SuperMini, BH1750, MAX30102, INA219, ADXL345,
  HMC5883L, PCA9685, A4988, TB6612FNG, KY-040 encoder, hall sensor, laser module, NTC thermistor, HC-12, ESP-01,
  LM7805, slide switch, screw terminal, vibration motor, NEMA17.
  Each needs: an entry in `PARTS` (parts.js, before `];` above `const PD=`), a sim model (`MODS` / `BOARDS` in sim.js,
  added before the `for(const t in MODS)` / `for(const t in BOARDS)` loops), a `BUY` price, and for boards a `pinNum` rule in code.js.
- After adding parts, re-render 3D sprites: `tools/render3d.py` then `tools/pack.py` (needs `pip install bpy`).
