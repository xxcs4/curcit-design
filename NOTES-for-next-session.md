# Work in progress (paused 21 Dec 2026)

Done and saved:
- Make mode (`pcb.js`): footprints, design-based placement + "Pack tight", A* auto-router (1 or 2 layers, rip-up retries),
  PCB view, footprint drag/rotate, G-code (isolation / drill / outline), Gerber + Excellon zip, toner-transfer SVG.
- Hooked into `app.js` (Make button, Make tab, `setMake()`, `renderMake()`), `index.html` loads `pcb.js` before `app.js`.

- Added 22 new parts (108 total): Pico W, Wemos D1 mini, ESP32-C3 SuperMini, BH1750, MAX30102, INA219, ADXL345,
  HMC5883L, PCA9685, A4988, TB6612FNG, KY-040 encoder, hall sensor, laser module, NTC thermistor, HC-12, ESP-01,
  LM7805, slide switch, screw terminal, vibration motor, NEMA17 — with `PARTS` entries, `BUY` prices, `sim.js` models,
  `code.js` board/role rules, `draw.js` / `app.js` hooks, and 3D Blender sprites packed into `p3d/meta.json` and `p3d/sprites.json`.

- Critical design rating overhaul (7.3 -> 8.9/10, verified 41/41 headless Chrome checks, 0 errors, `sw.js` `v10`):
  - UI/UX & RTL (`index.html`, `app.js`): slate/amber/cyan polish, fixed `.warn.err` CSS specificity bug, `4×2` desktop tab grid, Redo / Schem / Zoom-% buttons, wire color+route popover (`#wpal`), `#selbar`, `#pinhud`, `document.documentElement.dir` RTL with `#stage` locked LTR, updated `<meta>` tags.
  - Canvas & Breadboard (`sim.js`, `draw.js`, `app.js`): tolerant `plugMap()` (`<= 3.5` units), magnetic snap & linked breadboard drag, multi-select (`Shift+Click`, `Shift+Drag` marquee, `Ctrl+A`/`C`/`V`), draggable wire waypoints (`[data-wpt]`), `mg90s` horn rotation fix.
  - Simulation, ERC & Instrumentation (`sim.js`, `app.js`): ERC v2 (LED resistor, 5 V->3.3 V GPIO incl. `esp32`/`esp8266` `VIN`/`lm7805`/`bench`, `hcsr04` `ECHO`, direct motor on GPIO, `SDA`/`SCL` short, I2C address collisions), GPIO `Pulse` oscillator (`0.5–5 Hz`, non-destructive `100 ms` tick), 2-channel scope, live DMM (`ΔV`, `I`, continuity).
  - Codegen, AI, Examples & Workflow (`code.js`, `ai.js`, `app.js`): `esp32c3`/`onewire`/`step`/`dir`/10 I2C libs, MicroPython `I2C(0)` scan, expanded `offlineDesign` + `finishPlan` auto-code, 11 SVG example cards (`try/finally` safe), Multi-Project Manager (`cc2_projects`), Printable Lab Report (`buildReportHTML`/`exportReport`).
  - PCB Make (`pcb.js`, `app.js`): live cyan ratsnest airwires while dragging, layer toggles (`top`/`bot`/`silk`/`air`), net highlight pills + click-trace highlight, empty-space deselect, Gerber vector stroke font (`GLYPHS` / `gerberText`) on `board-F_Silkscreen.gto`.

Follow-up polish ideas:
- Fit/clip long PCB footprint labels (e.g. `ESP32-C3 SuperMini`, `USB 5V (laptop)`) inside board margins.
- Add slight vertical collision offset for adjacent `CH1`/`CH2` scope probe pills.
- Refine `offlineDesign()` keyword precedence (`ds18b20` vs `temp` -> `dht22`; `bh1750` vs `light sensor` -> `ldr`).
- Localize schematic/breadboard toggle toast in Arabic; consider optional dark-schematic example thumbnails.
- Consider transient RC time-stepping and simulated I2C/UART/SPI protocol decoder strip.
