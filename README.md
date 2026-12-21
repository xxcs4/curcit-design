# CircuitCraft — circuit designer & simulator

Made by Edrees Almahrooqi (UTAS, CSNW2203 — CPSAR project) for the students who come next.

Free, in the browser, no installation, works on phones. English and العربية.

## What it does
- **Design:** 108 parts: Arduino, ESP32, Raspberry Pi, sensors, motors, power, displays, radios.
  - There's a **breadboard**: drop a part so its legs land on the holes and it connects by itself, like on a real breadboard.
  - 26 drawing styles, including a **3D style rendered in Blender**, **three photorealistic ones** (workbench mat, studio white, wooden desk) with detailed Uno, Nano, ESP32 and Raspberry Pi 5 boards, and a **Playful fidget** style: tap a part to squish it, confetti when your circuit works, a shake when something burns.
- **Simulate:** real DC circuit solving.
  - It shows voltages and currents, LEDs glow, servos turn and motors spin.
  - Parts **burn** if wired wrong: an LED without a resistor, 5 V on a 3.3 V part, short circuits, too much current from a pin, and so on.
- **Code:** starter code generated from your wiring.
  - Arduino C++ for Uno, Nano, Mega, ESP32 and STM32; MicroPython for the Pico; Python for the Raspberry Pi.
  - The assistant can write the full program.
- **Assistant:** describe a project and it designs the circuit, or ask it to check yours.
- **Your own parts:** take a photo of a part. AI reads its pins, and the photo becomes the part.
- **Wiring guide:** step-by-step instructions, power first, then signals.
- **Cost:** prices in OMR from RoboCirkit (Al Khoud, Muscat), Oasis Tech Oman, Amazon.ae and AliExpress, with links.
- **Examples:** CPSAR rover, breadboard blink, parking sensor, weather station, robot car, plant watering, motion alarm…
- **Share:** ⋯ → *Copy share link* puts the whole circuit inside a link you can send to anyone.
- **Install:** on the GitHub version, the browser offers *Install app*, and it then works offline.

**Live site:** https://xxcs4.github.io/curcit-design/ (after GitHub Pages is turned on)

## Make a real PCB (CNC / factory / etching)
Press **Make** at the top. Your design is transferred to a circuit board automatically: real 2.54 mm footprints, placement that follows your design, and an auto-router (single-sided or 2-layer). Any change you make in Design transfers again when you come back.
- **CNC mill:** downloads a zip of G-code (isolation milling with a V-bit, drilling, board outline with tabs). Zero X/Y at the board's lower-left corner and Z on the copper.
- **PCB factory:** Gerber + Excellon drill zip ready for JLCPCB or PCBWay.
- **Toner transfer:** a mirrored, 1:1 print file for etching at home.
Connections that can't be routed on one side are shown as yellow **J** jumper wires; switch to 2 layers or drag parts to fix them.

## Ideas taken from professional tools
I researched KiCad, Altium, EasyEDA, Fritzing, Proteus, LTspice, Falstad, Tinkercad and Wokwi, read what users say about them on Reddit and in forums, and added the best parts:

| Feature | Inspired by |
|---|---|
| **Net highlight**: pick a wire and the whole connected net lights up | KiCad, Altium |
| **Design check** before simulating: loose parts, unconnected GND/power pins, 5V tied to 3.3V | KiCad's ERC |
| **Netlist export** (KiCad-style `.net`) and **keyboard shortcuts** (press `?`) | KiCad |
| **3D view**: every part modelled and rendered in Blender | Altium, KiCad, EasyEDA 3D viewers |
| **Scope**: tap a pin to plot its voltage over time | Falstad, LTspice, Tinkercad's serial plotter |
| **Breadboard ↔ schematic** view switch (press `V`) | Fritzing |
| Shop prices and total cost | EasyEDA + LCSC |
| Browser simulation, starter code, share links | Tinkercad, Wokwi, circuito.io |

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
