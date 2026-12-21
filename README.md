# CircuitCraft — circuit designer & simulator

Made by Edrees Almahrooqi (UTAS, CSNW2203 — CPSAR project) for the students who come next.

Free, in the browser, no installation, works on phones. English and العربية.

## What it does
- **Design:** 108 parts: Arduino, ESP32, Raspberry Pi, sensors, motors, power, displays, radios.
  - There's a **breadboard** with magnetic snap and linked drag: drop a part near holes and it connects by itself; dragging the breadboard carries plugged-in parts with it.
  - **Multi-select & flexible wires:** `Shift+Click`, `Shift+Drag` marquee, `Ctrl+A`/`C`/`V` copy-paste, floating selection bar, wire colour/shape popover, and draggable wire bend waypoints.
  - **Live pin hover HUD** shows pin function and (while simulating) live voltage and current.
  - 26 drawing styles, including a **3D style rendered in Blender**, **three photorealistic ones** (workbench mat, studio white, wooden desk) with detailed Uno, Nano, ESP32 and Raspberry Pi 5 boards, and a **Playful fidget** style: tap a part to squish it, confetti when your circuit works, a shake when something burns.
- **Simulate:** real DC circuit solving with dynamic GPIO **Pulse** mode (`0.5–5 Hz`).
  - It shows voltages and currents, LEDs glow, servos turn (including `mg90s`), lasers emit beams, and motors spin.
  - **ERC v2** checks loose parts, missing GND/power, LEDs without series resistors, direct motors on GPIO, 5 V into 3.3 V GPIO, HC-SR04 `ECHO` warnings, `SDA`/`SCL` shorts, and I2C address collisions.
  - **2-channel Scope** (`CH1`/`CH2` with Pause/Clear and min/max stats) and live **Multimeter (DMM)** (`ΔV`, `I`, and continuity).
  - Parts **burn** if wired wrong: an LED without a resistor, 5 V on a 3.3 V part, short circuits, too much current from a pin, and so on.
- **Code:** starter code generated from your wiring (including `ESP32-C3`, OneWire `DS18B20`, `A4988` step/dir, 10 I2C sensor libraries, and MicroPython `I2C(0)` scan).
  - Arduino C++ for Uno, Nano, Mega, ESP32 and STM32; MicroPython for the Pico/Pico W; Python for the Raspberry Pi.
  - The assistant can write the full program.
- **Assistant:** describe a project and it designs the circuit (offline rules support the new sensors/drivers and auto-generate starter code), or ask it to check yours.
- **Your own parts:** take a photo of a part. AI reads its pins, and the photo becomes the part.
- **Wiring guide & Lab Report:** step-by-step instructions (power first, then signals), plus a **Printable Lab Report** (HTML/PDF) bundling both diagrams, ERC v2 results, OMR BOM, wiring table, and starter code.
- **Projects:** save, load, update, duplicate, and delete multiple circuits locally via **My Projects**.
- **Cost:** prices in OMR from RoboCirkit (Al Khoud, Muscat), Oasis Tech Oman, Amazon.ae and AliExpress, with links.
- **Examples:** 11 visual SVG preview cards — CPSAR rover, breadboard blink, NEMA 17 stepper + A4988, Pico W + BH1750 + laser, INA219 power monitor, parking sensor, weather station, robot car, plant watering, motion alarm…
- **Share:** ⋯ → *Copy share link* puts the whole circuit inside a link you can send to anyone.
- **Install:** on the GitHub version, the browser offers *Install app*, and it then works offline.

**Live site:** https://xxcs4.github.io/curcit-design/ (after GitHub Pages is turned on)

## Make a real PCB (CNC / factory / etching)
Press **Make** at the top. Your design is transferred to a circuit board automatically: real 2.54 mm footprints, placement that follows your design, and an auto-router (single-sided or 2-layer). Any change you make in Design transfers again when you come back.
- **Interactive layout:** live cyan ratsnest airwires while dragging, layer toggles (`Top Cu`, `Bottom Cu`, `Silkscreen`, `Jumpers`), click-trace or pill net highlighting, and empty-space deselect.
- **CNC mill:** downloads a zip of G-code (isolation milling with a V-bit, drilling, board outline with tabs). Zero X/Y at the board's lower-left corner and Z on the copper.
- **PCB factory:** Gerber + Excellon drill zip ready for JLCPCB or PCBWay, including vector stroke reference designators on `board-F_Silkscreen.gto`.
- **Toner transfer:** a mirrored, 1:1 print file for etching at home.
Connections that can't be routed on one side are shown as yellow **J** jumper wires; switch to 2 layers or drag parts to fix them.

## Ideas taken from professional tools
I researched KiCad, Altium, EasyEDA, Fritzing, Proteus, LTspice, Falstad, Tinkercad and Wokwi, read what users say about them on Reddit and in forums, and added the best parts:

| Feature | Inspired by |
|---|---|
| **Net highlight**: pick a wire or PCB trace/pill and the whole connected net lights up | KiCad, Altium |
| **Design check (ERC v2)** before simulating: loose parts, LED resistors, 5 V→3.3 V GPIO, direct motors, `SDA`/`SCL` shorts, I2C address collisions | KiCad's ERC |
| **Netlist export** (KiCad-style `.net`), **Printable Lab Report**, and **keyboard shortcuts** (press `?`) | KiCad |
| **3D view**: every part modelled and rendered in Blender | Altium, KiCad, EasyEDA 3D viewers |
| **2-channel Scope & DMM**: tap two pins (`Shift+Click` for `CH2`) for min/max waveforms, `ΔV`, `I`, and continuity | Falstad, LTspice, Tinkercad |
| **Breadboard ↔ schematic** view switch (press `V`) + toolbar Redo / zoom-% | Fritzing |
| Shop prices and total cost | EasyEDA + LCSC |
| Browser simulation, starter code, multi-project saves, share links | Tinkercad, Wokwi, circuito.io |

The usual complaints about those tools are price (Altium costs thousands of dollars a year), installing software, and a steep learning curve. CircuitCraft avoids all three: it's free, runs in the browser, and is built for beginners.

## The 3D parts
`tools/render3d.py` builds every part as a 3D mesh in Blender (`pip install bpy`) and renders it from 4 angles with a tilted camera, real lighting and shadows. `tools/pack.py` packs the renders into `p3d/sprites.json` (loaded only when someone picks the 3D style). If you add a part, run both again.

## Put it online for free (GitHub Pages, about 5 minutes)
1. Make a free account at github.com and create a new **public** repository, e.g. `circuitcraft`.
2. Click **Add file → Upload files**, drop in all the files from this folder, then click **Commit**.
3. Go to **Settings → Pages**. Under *Branch*, choose `main` and `/ (root)`, then **Save**.
4. After about a minute the site is live at `https://YOUR-USERNAME.github.io/circuitcraft/`.

To update it later, upload the changed files again. Visitors get the new version on their next visit.

## Turning on the AI assistant (each student uses their own free key)
On the GitHub version, each student pastes their own free key in **Assistant → AI settings**.
The key is saved **only in that student's browser**. Never put a key inside the website files.

- **Google Gemini (recommended):** free key at https://aistudio.google.com/app/apikey
  Model: `gemini-flash-latest` (change it if Google renames its models).
- **OpenRouter:** key at https://openrouter.ai/keys. Pick any model ending in `:free` from https://openrouter.ai/models?max_price=0

Free tiers have daily limits that change often. Without a key, the assistant still designs common circuits using its built-in rules.

## Updating prices
All prices live in `parts.js`, in the part list (`p:`) and in `BUY` (per shop). Prices were checked in December 2026.

## Files
`index.html` (page) · `parts.js` (parts, styles, shops) · `draw.js` (drawing) · `sim.js` (simulator) · `ai.js` (assistant, photo parts) · `code.js` (code generator) · `app.js` (interface) · `sw.js` + `manifest.webmanifest` + `icon.svg` (installable app)
