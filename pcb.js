/* CircuitCraft — PCB / CNC "Make" mode.
   Your breadboard design is transferred automatically to a printed circuit board:
   footprints (real 2.54 mm pitch), auto-placement, an auto-router (1 or 2 copper layers)
   and manufacturing files (G-code for a CNC mill, Gerbers for a PCB factory, toner-transfer print). */
const MM = 0.254;                      // millimetres per drawing unit (10 units = 2.54 mm pin pitch)
const PX = v => v / MM;                // mm -> units
const PCB = {
  on: false, res: null, busy: false, showPaths: false, selFp: null, hiNet: null, dragging: false,
  layers: { top: true, bot: true, silk: true, air: true },
  cfg: { method: 'cnc', trace: 0.8, clear: 0.4, pad: 1.9, drill: 0.9, hdrDrill: 1.0, margin: 3,
         tool: 0.2, depth: 0.1, passes: 2, feed: 250, plunge: 80, rpm: 12000, thick: 1.6, mill: 1.0, mirror: true, safe: 2 }
};
const OFFBOARD = new Set(['servo', 'motor', 'bldc', 'battery', 'supply', 'panel', 'fan', 'strip', 'hotspot']);
const OFFBOARD_ID = new Set(['pump', 'usb5v', 'bench', 'fan5v', 'nema17', 'vibmotor', 'stepper', 'esc45', 'bldcesc', 'ubec', 'imx219', 'b18650', 'b9v', 'lipo', 'lipo2s']);
const REFP = { resistor: 'R', cap: 'C', led: 'D', diode: 'D', to92: 'Q', button: 'SW', pot: 'RV', buzzer: 'BZ', ldr: 'R', board: 'A', module: 'U' };

/* ---------- footprints ---------- */
function snapRow(pins) {
  // put header pins on a true 2.54 mm grid: scale spacing along each side to 10 units
  const out = pins.map(p => ({ ...p }));
  for (const side of ['t', 'b', 'l', 'r']) {
    const row = out.filter(p => p.s === side); if (row.length < 2) continue;
    const ax = side === 't' || side === 'b' ? 'x' : 'y';
    row.sort((a, b) => a[ax] - b[ax]);
    const gaps = row.slice(1).map((p, i) => p[ax] - row[i][ax]).filter(g => g > 0.5).sort((a, b) => a - b);
    if (!gaps.length) continue;
    const step = gaps[Math.floor(gaps.length / 2)], k = 10 / step, c = (row[0][ax] + row[row.length - 1][ax]) / 2;
    row.forEach(p => { p[ax] = Math.round((c + (p[ax] - c) * k) * 2) / 2 });
  }
  return out;
}
function footprints(s) {
  const N = netlist(s), fps = [], cnt = {};
  const ref = pre => (cnt[pre] = (cnt[pre] || 0) + 1, pre + cnt[pre]);
  for (const p of s.parts) {
    const d = PD[p.type]; if (!d || d.shape === 'breadboard') continue;
    const off = OFFBOARD.has(d.shape) || OFFBOARD_ID.has(d.id);
    let pins = d.pins.map((q, i) => ({ ...q, i })).filter(q => !N.kinds[p.uid + ':' + q.i]);   // USB / ribbon sockets are cables, not pads
    if (!pins.length) continue;
    const big = d.shape === 'board' || d.shape === 'module';
    let pads, w, h, kind;
    if (off) {                       // motors, servos, batteries… get a pin-header connector on the board
      kind = 'conn'; w = pins.length * 10 + 6; h = 12;
      pads = pins.map((q, j) => ({ i: q.i, n: q.n, x: -((pins.length - 1) * 5) + j * 10, y: 0, hdr: 1 }));
    } else if (big) {
      kind = d.shape === 'board' ? 'board' : 'module'; w = d.w; h = d.h;
      pads = snapRow(pins).map(q => ({ i: q.i, n: q.n, x: q.x - d.w / 2, y: q.y - d.h / 2, hdr: 1 }));
    } else {                         // small through-hole parts
      kind = 'tht';
      const span = { resistor: 40, diode: 40 }[d.shape];
      if (span) pads = pins.map((q, j) => ({ i: q.i, n: q.n, x: j ? span / 2 : -span / 2, y: 0 }));
      else if (d.shape === 'button') pads = pins.map((q, j) => ({ i: q.i, n: q.n, x: j ? 13 : -13, y: 0 }));
      else {
        const xs = pins.map(q => q.x), mid = (Math.min(...xs) + Math.max(...xs)) / 2;
        pads = pins.map(q => ({ i: q.i, n: q.n, x: Math.round((q.x - mid) / 10) * 10, y: 0 }));
        pads.forEach((q, j) => { if (j && q.x <= pads[j - 1].x) q.x = pads[j - 1].x + 10 });   // keep a full pitch between legs
      }
      const xs = pads.map(q => q.x);
      w = Math.max(...xs) - Math.min(...xs) + 16; h = d.shape === 'button' ? 26 : 16;
    }
    const pre = kind === 'conn' ? 'J' : kind === 'board' ? 'A' : kind === 'module' ? 'U' : (REFP[d.shape] || 'U');
    fps.push({ uid: p.uid, type: p.type, name: p.label || d.en, ref: ref(pre), kind, w, h, pads });
  }
  return { fps, N };
}

/* ---------- placement (design positions are transferred, then packed tight) ---------- */
function fpBox(fp, r) {
  const xs = [-fp.w / 2, fp.w / 2, ...fp.pads.map(q => q.x - 5), ...fp.pads.map(q => q.x + 5)];
  const ys = [-fp.h / 2, fp.h / 2, ...fp.pads.map(q => q.y - 5), ...fp.pads.map(q => q.y + 5)];
  let w = Math.max(...xs) - Math.min(...xs), h = Math.max(...ys) - Math.min(...ys);
  if ((r || 0) % 180) [w, h] = [h, w];
  return { w, h };
}
function packPlace(fps, pos) {
  const gap = PX(5), items = fps.map(f => ({ f, b: fpBox(f, pos[f.uid].r) })).sort((a, b) => b.b.h - a.b.h);
  const area = items.reduce((a, it) => a + (it.b.w + gap) * (it.b.h + gap), 0);
  const W = Math.max(Math.sqrt(area) * 1.35, ...items.map(it => it.b.w + gap));
  let x = 0, y = 0, rowH = 0;
  for (const it of items) {
    if (x > 0 && x + it.b.w > W) { x = 0; y += rowH + gap; rowH = 0 }
    pos[it.f.uid].x = x + it.b.w / 2; pos[it.f.uid].y = y + it.b.h / 2;
    x += it.b.w + gap; rowH = Math.max(rowH, it.b.h);
  }
}
function designPlace(fps, pos, s) {
  // keep the layout you drew in Design, squeezed together until parts almost touch
  const gap = PX(PCB.cfg.method === 'fab' ? 4 : 6);
  const P = fps.map(f => { const p = s.parts.find(q => q.uid === f.uid), d = PD[p.type]; return { f, x: p.x + d.w / 2, y: p.y + d.h / 2, b: fpBox(f, pos[f.uid].r) } });
  if (!P.length) return;
  const cx = P.reduce((a, p) => a + p.x, 0) / P.length, cy = P.reduce((a, p) => a + p.y, 0) / P.length;
  const xs = P.map(p => p.x), ys = P.map(p => p.y), spanW = Math.max(...xs) - Math.min(...xs) || 1, spanH = Math.max(...ys) - Math.min(...ys) || 1;
  const need = P.reduce((a, p) => a + (p.b.w + gap) * (p.b.h + gap), 0) * 1.25;
  const k = Math.max(0.03, Math.min(1, Math.sqrt(need / (Math.max(spanW, 40) * Math.max(spanH, 40)))));
  for (const p of P) { pos[p.f.uid].x = cx + (p.x - cx) * k; pos[p.f.uid].y = cy + (p.y - cy) * k }
  // push apart anything still overlapping
  for (let it = 0; it < 300; it++) { let moved = false;
    for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) {
      const A = pos[P[i].f.uid], B = pos[P[j].f.uid], ox = (P[i].b.w + P[j].b.w) / 2 + gap - Math.abs(A.x - B.x), oy = (P[i].b.h + P[j].b.h) / 2 + gap - Math.abs(A.y - B.y);
      if (ox > 0 && oy > 0) { moved = true; if (ox < oy) { const d = (B.x >= A.x ? 1 : -1) * ox / 2; A.x -= d; B.x += d } else { const d = (B.y >= A.y ? 1 : -1) * oy / 2; A.y -= d; B.y += d } } }
    if (!moved) break }
  // gravity: slide each part toward the middle until it nearly touches its neighbours
  const hit = i => { const A = pos[P[i].f.uid]; for (let j = 0; j < P.length; j++) { if (j === i) continue; const B = pos[P[j].f.uid]; if (Math.abs(A.x - B.x) < (P[i].b.w + P[j].b.w) / 2 + gap && Math.abs(A.y - B.y) < (P[i].b.h + P[j].b.h) / 2 + gap) return true } return false };
  for (let it = 0; it < 400; it++) { let moved = false;
    const gx = P.reduce((a, p) => a + pos[p.f.uid].x, 0) / P.length, gy = P.reduce((a, p) => a + pos[p.f.uid].y, 0) / P.length;
    for (let i = 0; i < P.length; i++) { const A = pos[P[i].f.uid];
      for (const ax of ['x', 'y']) { const d = (ax === 'x' ? gx : gy) - A[ax]; if (Math.abs(d) < 2) continue; const st = Math.sign(d) * Math.min(Math.abs(d), 6); A[ax] += st; if (hit(i)) A[ax] -= st; else moved = true } }
    if (!moved) break }
  for (const p of P) { pos[p.f.uid].x = Math.round(pos[p.f.uid].x / 5) * 5; pos[p.f.uid].y = Math.round(pos[p.f.uid].y / 5) * 5 }
}
function padWorld(fp, q, pos) {
  const P = pos[fp.uid], a = (P.r || 0) * Math.PI / 180, c = Math.round(Math.cos(a)), s = Math.round(Math.sin(a));
  return { x: P.x + q.x * c - q.y * s, y: P.y + q.x * s + q.y * c };
}
function syncPCB(s, force, pack) {
  const { fps, N } = footprints(s);
  s.pcb = s.pcb || { pos: {} };
  const pos = s.pcb.pos, fresh = !Object.keys(pos).length || force;
  const keep = new Set(fps.map(f => String(f.uid)));
  for (const k of Object.keys(pos)) if (!keep.has(k)) delete pos[k];
  const added = fps.filter(f => !pos[f.uid]);
  if (fresh) { fps.forEach(f => { const p = s.parts.find(q => q.uid === f.uid); pos[f.uid] = { x: 0, y: 0, r: (p.rot || 0) % 360 } }); pack ? packPlace(fps, pos) : designPlace(fps, pos, s) }
  else if (added.length) {     // new parts in the design drop in to the right of the board
    let maxX = -1e9, minY = 1e9;
    fps.filter(f => !added.includes(f)).forEach(f => { const b = fpBox(f, pos[f.uid].r); maxX = Math.max(maxX, pos[f.uid].x + b.w / 2); minY = Math.min(minY, pos[f.uid].y - b.h / 2) });
    if (maxX < -1e8) { maxX = 0; minY = 0 }
    let y = minY;
    for (const f of added) { const p = s.parts.find(q => q.uid === f.uid); pos[f.uid] = { x: 0, y: 0, r: (p.rot || 0) % 360 }; const b = fpBox(f, pos[f.uid].r); pos[f.uid].x = maxX + PX(4) + b.w / 2; pos[f.uid].y = y + b.h / 2; y += b.h + PX(3) }
  }
  return route(fps, N, pos);
}

/* ---------- auto-router: grid maze router (A*) with 1 or 2 copper layers ---------- */
class Heap { constructor() { this.a = [] } push(k, v) { const a = this.a; a.push([k, v]); let i = a.length - 1; while (i > 0) { const p = (i - 1) >> 1; if (a[p][0] <= a[i][0]) break;[a[p], a[i]] = [a[i], a[p]]; i = p } }
  pop() { const a = this.a, t = a[0], e = a.pop(); if (a.length) { a[0] = e; let i = 0; for (;;) { const l = 2 * i + 1, r = l + 1; let m = i; if (l < a.length && a[l][0] < a[m][0]) m = l; if (r < a.length && a[r][0] < a[m][0]) m = r; if (m === i) break;[a[m], a[i]] = [a[i], a[m]]; i = m } } return t[1] } get size() { return this.a.length } }
function netName(members, fps) {
  for (const f of fps) for (const q of f.pads) if (members.has(f.uid + ':' + q.i)) { if (/^GND/i.test(q.n)) return 'GND' }
  for (const f of fps) for (const q of f.pads) if (members.has(f.uid + ':' + q.i) && /^(5V|\+5V|3V3|3\.3V|VIN|VCC|VBUS|\+)$/i.test(q.n)) return q.n.replace('+5V', '5V');
  return null;
}
function route(fps, N, pos) {
  const C = PCB.cfg, L = C.method === 'fab' ? 2 : 1, G = 2.5;            // grid cell = 0.635 mm
  const tw = PX(C.trace), cl = PX(C.clear), pr = PX(C.pad) / 2;
  // pads -> nets
  const pads = [];
  for (const f of fps) for (const q of f.pads) {
    const key = f.uid + ':' + q.i, w = padWorld(f, q, pos);
    pads.push({ f, q, key, x: w.x, y: w.y, net: N.nodeOf.has(key) ? N.nodeOf.get(key) : -1 - pads.length });
  }
  // board outline
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const f of fps) { const P = pos[f.uid], b = fpBox(f, P.r); x0 = Math.min(x0, P.x - b.w / 2); y0 = Math.min(y0, P.y - b.h / 2); x1 = Math.max(x1, P.x + b.w / 2); y1 = Math.max(y1, P.y + b.h / 2) }
  if (!fps.length) { x0 = y0 = 0; x1 = y1 = 40 }
  const m = PX(C.margin); x0 -= m; y0 -= m; x1 += m; y1 += m;
  const board = { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
  const nx = Math.ceil(board.w / G) + 1, ny = Math.ceil(board.h / G) + 1, NC = nx * ny;
  const cx = i => x0 + (i % nx) * G, cy = i => y0 + Math.floor(i / nx) * G;
  const cellOf = (x, y) => Math.min(ny - 1, Math.max(0, Math.round((y - y0) / G))) * nx + Math.min(nx - 1, Math.max(0, Math.round((x - x0) / G)));
  const own = [...Array(L)].map(() => new Int32Array(NC).fill(-1));     // -1 free, n = belongs to net n, -2 blocked for all
  const claim = (l, i, n) => { const o = own[l][i]; if (o === -1) own[l][i] = n; else if (o !== n) own[l][i] = -2 };
  const stamp = (x, y, r, n, layers) => {
    const rc = Math.ceil(r / G), ci = cellOf(x, y), gx = ci % nx, gy = Math.floor(ci / nx);
    for (let dy = -rc; dy <= rc; dy++) for (let dx = -rc; dx <= rc; dx++) {
      const X = gx + dx, Y = gy + dy; if (X < 0 || Y < 0 || X >= nx || Y >= ny) continue;
      if (Math.hypot(cx(Y * nx + X) - x, cy(Y * nx + X) - y) <= r) for (const l of layers) claim(l, Y * nx + X, n);
    }
  };
  const ALL = [...Array(L).keys()];
  for (let i = 0; i < nx; i++) for (const l of ALL) { own[l][i] = -2; own[l][NC - nx + i] = -2 }
  for (let j = 0; j < ny; j++) for (const l of ALL) { own[l][j * nx] = -2; own[l][j * nx + nx - 1] = -2 }
  for (const p of pads) stamp(p.x, p.y, pr + cl + tw / 2, p.net, ALL);
  // connections: per net, group pads by footprint (pads of one module on the same net are tied inside it)
  const nets = new Map();
  for (const p of pads) { if (p.net < 0) continue; if (!nets.has(p.net)) nets.set(p.net, new Map()); const g = nets.get(p.net); if (!g.has(p.f.uid)) g.set(p.f.uid, []); g.get(p.f.uid).push(p) }
  const jobs = [];
  for (const [n, g] of nets) { if (g.size < 2) continue; const groups = [...g.values()]; let est = 0; for (let i = 1; i < groups.length; i++) est += Math.hypot(groups[i][0].x - groups[0][0].x, groups[i][0].y - groups[0][0].y); jobs.push({ n, groups, est, name: netName(new Set(groups.flat().map(p => p.key)), fps) }) }
  jobs.sort((a, b) => a.est - b.est);
  const D8 = [[1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1], [1, 1, 1.414], [1, -1, 1.414], [-1, 1, 1.414], [-1, -1, 1.414]];
  const hr = (tw + cl + tw / 2) / G;                                      // halo radius (cells) around a routed trace
  const halo = []; for (let dy = -3; dy <= 3; dy++) for (let dx = -3; dx <= 3; dx++) if (Math.hypot(dx, dy) <= hr) halo.push([dx, dy]);
  const viaCost = 12, VIA = PX(0.6) / 2 + PX(0.25);
  function astar(n, srcCells, targetSet, tgtPts) {
    const S = NC * L, maxIt = S * 3, g = new Float32Array(S).fill(Infinity), from = new Int32Array(S).fill(-1), dir = new Int8Array(S).fill(-1), H = new Heap();
    const h = i => { const x = cx(i % NC), y = cy(i % NC); let b = Infinity; for (const t of tgtPts) b = Math.min(b, Math.abs(x - t.x) + Math.abs(y - t.y)); return b / G * 0.9 };
    for (const s of srcCells) { g[s] = 0; H.push(h(s), s) }
    let it = 0;
    while (H.size) {
      const u = H.pop(); if (++it > maxIt) return null;
      if (targetSet.has(u)) { const path = [u]; let v = u; while (from[v] >= 0) { v = from[v]; path.push(v) } return path.reverse() }
      const l = Math.floor(u / NC), c = u % NC, X = c % nx, Y = Math.floor(c / nx), gu = g[u];
      for (let k = 0; k < 8; k++) {
        const [dx, dy, w] = D8[k], X2 = X + dx, Y2 = Y + dy; if (X2 < 0 || Y2 < 0 || X2 >= nx || Y2 >= ny) continue;
        const c2 = Y2 * nx + X2, o = own[l][c2]; if (o !== -1 && o !== n) continue;
        if (dx && dy) { const o1 = own[l][Y * nx + X2], o2 = own[l][Y2 * nx + X]; if ((o1 !== -1 && o1 !== n) || (o2 !== -1 && o2 !== n)) continue }
        const v = l * NC + c2, cost = gu + w + (dir[u] >= 0 && dir[u] !== k ? 0.35 : 0);
        if (cost < g[v]) { g[v] = cost; from[v] = u; dir[v] = k; H.push(cost + h(v), v) }
      }
      if (L > 1) {
        const l2 = 1 - l, v = l2 * NC + c, o = own[l2][c];
        if ((o === -1 || o === n) && own[l][c] !== -2) { const cost = gu + viaCost; if (cost < g[v]) { g[v] = cost; from[v] = u; dir[v] = -1; H.push(cost + h(v), v) } }
      }
    }
    return null;
  }
  function attempt(order) {
    const own0 = own.map(a => a.slice()), traces = [], vias = [], air = [];
    let ok = 0;
    for (const j of order) {
      const done = [j.groups[0]], todo = j.groups.slice(1), netCells = new Set();
      for (const l of ALL) for (const p of j.groups[0]) netCells.add(l * NC + cellOf(p.x, p.y));
      while (todo.length) {
        const tSet = new Set(), tPts = [];
        for (const g of todo) for (const p of g) { for (const l of ALL) tSet.add(l * NC + cellOf(p.x, p.y)); tPts.push(p) }
        const path = astar(j.n, [...netCells], tSet, tPts);
        if (!path) {      // could not route: leave a jumper wire to the nearest unrouted group
          const g = todo.shift(); let best = null;
          for (const a of done.flat()) for (const b of g) { const dd = Math.hypot(a.x - b.x, a.y - b.y); if (!best || dd < best.d) best = { a, b, d: dd } }
          air.push({ a: best.a, b: best.b, n: j.n }); done.push(g); for (const l of ALL) for (const p of g) netCells.add(l * NC + cellOf(p.x, p.y)); continue;
        }
        const end = path[path.length - 1] % NC, gi = todo.findIndex(g => g.some(p => cellOf(p.x, p.y) === end));
        const g = todo.splice(gi < 0 ? 0 : gi, 1)[0]; done.push(g);
        for (const l of ALL) for (const p of g) netCells.add(l * NC + cellOf(p.x, p.y));
        // commit: polyline per layer run, halo, vias
        let run = [], rl = Math.floor(path[0] / NC);
        const flush = () => { if (run.length > 1) traces.push({ l: rl, n: j.n, pts: simplify(run.map(c => ({ x: cx(c), y: cy(c) }))), w: tw }); run = [] };
        for (let k = 0; k < path.length; k++) {
          const v = path[k], l = Math.floor(v / NC), c = v % NC;
          if (l !== rl) { flush(); vias.push({ x: cx(c), y: cy(c), n: j.n }); stamp(cx(c), cy(c), VIA + cl + tw / 2, j.n, ALL); rl = l }
          run.push(c); netCells.add(v);
          const X = c % nx, Y = Math.floor(c / nx);
          for (const [dx, dy] of halo) { const X2 = X + dx, Y2 = Y + dy; if (X2 >= 0 && Y2 >= 0 && X2 < nx && Y2 < ny) claim(l, Y2 * nx + X2, j.n) }
        }
        flush();
      }
      if (!air.some(a => a.n === j.n)) ok++;
    }
    const res = { traces, vias, air, ok };
    for (let l = 0; l < L; l++) own[l].set(own0[l]);
    return res;
  }
  let best = attempt(jobs);
  const t0 = performance.now();
  for (let k = 0; k < 4 && best.air.length && performance.now() - t0 < 1500; k++) {   // rip-up and retry: failed nets first, then other orders
    const failed = new Set(best.air.map(a => a.n));
    const order = k === 0 ? [...jobs.filter(j => failed.has(j.n)), ...jobs.filter(j => !failed.has(j.n))]
      : k === 1 ? jobs.slice().reverse() : jobs.slice().sort((a, b) => b.groups.length - a.groups.length || a.est - b.est);
    const r2 = attempt(order);
    if (r2.air.length < best.air.length) best = r2;
  }
  const names = {}; jobs.forEach(j => { if (j.name) names[j.n] = j.name });
  return { fps, pos, pads, board, layers: L, nets: jobs.length, ...best, names, offboard: offboardList(fps) };
}
function simplify(pts) {
  const out = [pts[0]];
  for (let i = 1; i < pts.length - 1; i++) {
    const a = out[out.length - 1], b = pts[i], c = pts[i + 1];
    if (Math.abs((b.x - a.x) * (c.y - b.y) - (b.y - a.y) * (c.x - b.x)) > 1e-6) out.push(b);
  }
  out.push(pts[pts.length - 1]); return out;
}
function offboardList(fps) { return fps.filter(f => f.kind === 'conn').map(f => f.ref + ' → ' + f.name) }

function pcbRatsnest(R) {
  const groups = new Map();
  for (const p of R.pads) {
    if (p.net < 0) continue;
    const w = padWorld(p.f, p.q, R.pos);
    if (!groups.has(p.net)) groups.set(p.net, new Map());
    const gm = groups.get(p.net);
    if (!gm.has(p.f.uid)) gm.set(p.f.uid, []);
    gm.get(p.f.uid).push({ x: w.x, y: w.y, n: p.net });
  }
  const lines = [];
  for (const [n, gm] of groups) {
    const gs = [...gm.values()]; if (gs.length < 2) continue;
    const done = gs[0].slice(), todo = gs.slice(1);
    while (todo.length) {
      let best = null, bi = 0;
      for (let i = 0; i < todo.length; i++) for (const a of done) for (const b of todo[i]) {
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (!best || d < best.d) { best = { a, b, d, n }; bi = i; }
      }
      if (best) lines.push(best);
      done.push(...todo.splice(bi, 1)[0]);
    }
  }
  return lines;
}
/* ---------- drawing ---------- */
function pcbScene(R, o) {
  const C = PCB.cfg, b = R.board, fab = C.method === 'fab', out = [], L = PCB.layers || { top: true, bot: true, silk: true, air: true };
  const hi = PCB.hiNet, bg = '#0e1117', mask = fab ? '#0d5a32' : '#b8a878', copT = fab ? '#22c55e' : '#c8662b', copB = fab ? '#0f766e' : '#c8662b', pad = fab ? '#e5c56b' : '#e8924a', silk = fab ? '#f5f5f0' : '#4a3a20';
  out.push(`<rect width="100%" height="100%" fill="${bg}"/>`);
  out.push(`<defs><pattern id="pg" width="25" height="25" patternUnits="userSpaceOnUse"><path d="M25 0H0V25" fill="none" stroke="#1b222e" stroke-width="1"/></pattern>
   <filter id="pshd" x="-10%" y="-10%" width="130%" height="140%"><feDropShadow dx="3" dy="6" stdDeviation="6" flood-color="#000" flood-opacity=".55"/></filter>
   <linearGradient id="fr4" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${fab ? '#12703f' : '#cdbd8c'}"/><stop offset="1" stop-color="${mask}"/></linearGradient></defs>`);
  out.push(`<g transform="translate(${o.view.tx} ${o.view.ty}) scale(${o.view.s})">`);
  out.push(`<rect x="-20000" y="-20000" width="40000" height="40000" fill="url(#pg)"/>`);
  out.push(`<rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="${PX(1)}" fill="url(#fr4)" filter="url(#pshd)" stroke="${fab ? '#0a4426' : '#8f7f50'}" stroke-width="1.5"/>`);
  for (const [x, y] of [[b.x + PX(3), b.y + PX(3)], [b.x + b.w - PX(3), b.y + PX(3)], [b.x + PX(3), b.y + b.h - PX(3)], [b.x + b.w - PX(3), b.y + b.h - PX(3)]])
    if (b.w > PX(25) && b.h > PX(25)) out.push(`<circle cx="${x}" cy="${y}" r="${PX(1.6)}" fill="${bg}" stroke="${pad}" stroke-width="${PX(.5)}"/>`);
  const tr = (t, col, op) => {
    const isHi = hi != null && t.n === hi, c2 = isHi ? '#38bdf8' : col, op2 = hi != null ? (isHi ? 1 : 0.22) : op, w2 = isHi ? t.w * 1.25 : t.w;
    return `<polyline data-pnet="${t.n}" points="${t.pts.map(p => p.x.toFixed(1) + ',' + p.y.toFixed(1)).join(' ')}" fill="none" stroke="${c2}" stroke-width="${w2}" stroke-linecap="round" stroke-linejoin="round" opacity="${op2}" style="cursor:pointer"/>`;
  };
  if (PCB.dragging) {
    for (const a of pcbRatsnest(R)) {
      const isHi = hi != null && a.n === hi;
      out.push(`<line x1="${a.a.x}" y1="${a.a.y}" x2="${a.b.x}" y2="${a.b.y}" stroke="${isHi ? '#facc15' : '#38bdf8'}" stroke-width="${isHi ? 2 : 1.2}" stroke-dasharray="4 3" opacity="${hi != null && !isHi ? 0.25 : 0.9}" pointer-events="none"/>`);
    }
  } else {
    if (L.bot) for (const t of R.traces.filter(t => t.l === 1)) out.push(tr(t, copB, .85));
    if (L.top) for (const t of R.traces.filter(t => t.l === 0)) out.push(tr(t, R.layers === 1 ? copB : copT, 1));
  }
  const padNet = new Map();
  for (const p of R.pads) padNet.set(p.f.uid + ':' + p.q.i, p.net);
  // footprints
  for (const f of R.fps) {
    const P = R.pos[f.uid], sel = PCB.selFp === f.uid;
    out.push(`<g data-fp="${f.uid}" transform="translate(${P.x} ${P.y}) rotate(${P.r || 0})" style="cursor:move">`);
    out.push(`<rect x="${-f.w / 2}" y="${-f.h / 2}" width="${f.w}" height="${f.h}" rx="2" fill="rgba(0,0,0,0.001)" stroke="${sel ? '#f28c28' : (L.silk ? silk : 'transparent')}" stroke-width="${sel ? 1.6 : PX(.15)}" ${sel ? 'stroke-dasharray="5 3"' : ''}/>`);
    if (L.silk) {
      if (f.kind === 'conn' || f.kind === 'module' || f.kind === 'board') for (const q of f.pads) if (q.hdr) out.push(`<rect x="${q.x - 5}" y="${q.y - 5}" width="10" height="10" fill="none" stroke="${silk}" stroke-width="${PX(.12)}" opacity=".7"/>`);
      out.push(`<text x="${-f.w / 2 + 2}" y="${-f.h / 2 - 3}" font-size="${f.kind === 'tht' || f.kind === 'conn' ? 7 : 9}" fill="${silk}" font-family="ui-monospace,monospace" font-weight="700">${esc(f.ref)}</text>`);
      if (f.kind !== 'tht') out.push(`<text x="0" y="${f.kind === 'conn' ? f.h / 2 + 8 : 3}" font-size="${f.kind === 'conn' ? 6.5 : Math.min(12, f.w / 12)}" text-anchor="middle" fill="${silk}" opacity=".85" font-family="system-ui,sans-serif">${esc(f.name.slice(0, 28))}</text>`);
    }
    for (const q of f.pads) {
      const sq = q === f.pads[0] && f.kind !== 'board', pr = PX(C.pad) / 2, pn = padNet.get(f.uid + ':' + q.i);
      const isHi = hi != null && pn === hi, pc = isHi ? '#38bdf8' : pad, op = hi != null && !isHi ? 0.55 : 1;
      out.push(sq ? `<rect data-pnet="${pn ?? -1}" x="${q.x - pr}" y="${q.y - pr}" width="${pr * 2}" height="${pr * 2}" rx=".6" fill="${pc}" opacity="${op}"/>` : `<circle data-pnet="${pn ?? -1}" cx="${q.x}" cy="${q.y}" r="${pr}" fill="${pc}" opacity="${op}"/>`);
      out.push(`<circle cx="${q.x}" cy="${q.y}" r="${PX(q.hdr ? C.hdrDrill : C.drill) / 2}" fill="${bg}" pointer-events="none"/>`);
    }
    out.push('</g>');
  }
  if (!PCB.dragging && (L.top || L.bot)) for (const v of R.vias) {
    const isHi = hi != null && v.n === hi;
    out.push(`<circle data-pnet="${v.n}" cx="${v.x}" cy="${v.y}" r="${PX(.6)}" fill="${isHi ? '#38bdf8' : pad}" opacity="${hi != null && !isHi ? 0.35 : 1}"/><circle cx="${v.x}" cy="${v.y}" r="${PX(.2)}" fill="${bg}" pointer-events="none"/>`);
  }
  if (!PCB.dragging && L.air) for (const a of R.air) out.push(`<line x1="${a.a.x}" y1="${a.a.y}" x2="${a.b.x}" y2="${a.b.y}" stroke="#facc15" stroke-width="1.6" stroke-dasharray="5 4"/><circle cx="${(a.a.x + a.b.x) / 2}" cy="${(a.a.y + a.b.y) / 2}" r="7" fill="#facc15"/><text x="${(a.a.x + a.b.x) / 2}" y="${(a.a.y + a.b.y) / 2 + 3}" font-size="8" text-anchor="middle" font-weight="800" fill="#111">J</text>`);
  if (PCB.showPaths && R.paths && !PCB.dragging) for (const pl of R.paths.iso) out.push(`<polyline points="${pl.map(p => (b.x + PX(p[0])).toFixed(1) + ',' + (b.y + PX(R.bh - p[1])).toFixed(1)).join(' ')}" fill="none" stroke="#22d3ee" stroke-width=".7"/>`);
  out.push(`<text x="${b.x + b.w / 2}" y="${b.y + b.h + 18}" text-anchor="middle" font-size="11" fill="#94a3b8" font-family="system-ui,sans-serif">${(b.w * MM).toFixed(1)} × ${(b.h * MM).toFixed(1)} mm · ${fab ? '2-layer' : 'single-sided'}${PCB.dragging ? ' · moving (live ratsnest)' : ''}</text>`);
  out.push('</g>');
  return out.join('');
}

/* ---------- manufacturing outputs ---------- */
function boardMM(R) { return { W: R.board.w * MM, H: R.board.h * MM } }
function toMM(R, x, y) { return [(x - R.board.x) * MM, (R.board.h - (y - R.board.y)) * MM] }        // origin lower-left, Y up
const f3 = v => (Math.round(v * 1000) / 1000).toFixed(3);
function allPads(R) { const out = []; for (const f of R.fps) for (const q of f.pads) { const w = padWorld(f, q, R.pos); out.push({ x: w.x, y: w.y, sq: q === f.pads[0] && f.kind !== 'board', drill: q.hdr ? PCB.cfg.hdrDrill : PCB.cfg.drill }) } return out }
function copperLayer(R) { return PCB.cfg.method === 'fab' ? [0, 1] : [0] }

/* marching squares on a raster of the copper grown by the tool radius -> tool-centre contours */
function contours(bin, w, h) {
  const segs = [];
  for (let y = 0; y < h - 1; y++) for (let x = 0; x < w - 1; x++) {
    const a = bin[y * w + x], b = bin[y * w + x + 1], c = bin[(y + 1) * w + x + 1], d = bin[(y + 1) * w + x], k = a * 8 + b * 4 + c * 2 + d;
    if (k === 0 || k === 15) continue;
    const T = [2 * x + 1, 2 * y], Rr = [2 * x + 2, 2 * y + 1], B = [2 * x + 1, 2 * y + 2], L = [2 * x, 2 * y + 1];
    switch (k) { case 1: case 14: segs.push([L, B]); break; case 2: case 13: segs.push([B, Rr]); break; case 3: case 12: segs.push([L, Rr]); break;
      case 4: case 11: segs.push([T, Rr]); break; case 5: segs.push([L, T], [B, Rr]); break; case 6: case 9: segs.push([T, B]); break;
      case 7: case 8: segs.push([L, T]); break; case 10: segs.push([T, Rr], [L, B]); break }
  }
  const key = p => p[0] * 131072 + p[1], adj = new Map();
  segs.forEach((s, i) => { for (const p of s) { const k = key(p); if (!adj.has(k)) adj.set(k, []); adj.get(k).push(i) } });
  const used = new Uint8Array(segs.length), lines = [];
  for (let i = 0; i < segs.length; i++) {
    if (used[i]) continue; used[i] = 1;
    const line = [segs[i][0], segs[i][1]];
    for (let dirn = 0; dirn < 2; dirn++) {
      for (;;) {
        const end = dirn ? line[0] : line[line.length - 1], cand = (adj.get(key(end)) || []).find(j => !used[j]);
        if (cand == null) break; used[cand] = 1;
        const s = segs[cand], nxt = key(s[0]) === key(end) ? s[1] : s[0];
        dirn ? line.unshift(nxt) : line.push(nxt);
      }
    }
    lines.push(line.map(p => [p[0] / 2, p[1] / 2]));
  }
  return lines;
}
function rdp(pts, eps) {
  if (pts.length < 3) return pts;
  const keep = new Uint8Array(pts.length); keep[0] = keep[pts.length - 1] = 1;
  const st = [[0, pts.length - 1]];
  while (st.length) {
    const [a, b] = st.pop(); let md = 0, mi = -1;
    const [x1, y1] = pts[a], [x2, y2] = pts[b], L = Math.hypot(x2 - x1, y2 - y1);
    for (let i = a + 1; i < b; i++) { const d = L < 1e-9 ? Math.hypot(pts[i][0] - x1, pts[i][1] - y1) : Math.abs((x2 - x1) * (y1 - pts[i][1]) - (x1 - pts[i][0]) * (y2 - y1)) / L; if (d > md) { md = d; mi = i } }
    if (md > eps) { keep[mi] = 1; st.push([a, mi], [mi, b]) }
  }
  return pts.filter((_, i) => keep[i]);
}
function isoPaths(R, layer) {
  const C = PCB.cfg, { W, H } = boardMM(R), res = Math.min(20, 3600 / Math.max(W, H)), pad = 4;
  const cw = Math.ceil(W * res) + pad * 2, ch = Math.ceil(H * res) + pad * 2;
  const cv = document.createElement('canvas'); cv.width = cw; cv.height = ch;
  const g = cv.getContext('2d', { willReadFrequently: true }), P = allPads(R), lines = [];
  const T = (x, y) => { const [m, n] = toMM(R, x, y); return [pad + m * res, pad + (H - n) * res] };
  for (let k = 0; k < C.passes; k++) {
    const o = C.tool / 2 + k * C.tool * 0.75;
    g.fillStyle = '#000'; g.fillRect(0, 0, cw, ch); g.fillStyle = '#fff'; g.strokeStyle = '#fff'; g.lineCap = 'round'; g.lineJoin = 'round';
    for (const t of R.traces.filter(t => t.l === layer)) { g.lineWidth = (C.trace + 2 * o) * res; g.beginPath(); t.pts.forEach((p, i) => { const [a, b] = T(p.x, p.y); i ? g.lineTo(a, b) : g.moveTo(a, b) }); g.stroke() }
    for (const p of P) { const [a, b] = T(p.x, p.y), r = (C.pad / 2 + o) * res; g.beginPath(); if (p.sq) { g.roundRect(a - r, b - r, 2 * r, 2 * r, o * res) } else g.arc(a, b, r, 0, 7); g.fill() }
    for (const v of R.vias) { const [a, b] = T(v.x, v.y); g.beginPath(); g.arc(a, b, (0.6 + o) * res, 0, 7); g.fill() }
    const img = g.getImageData(0, 0, cw, ch).data, bin = new Uint8Array(cw * ch);
    for (let i = 0; i < bin.length; i++) bin[i] = img[i * 4] > 127 ? 1 : 0;
    for (const ln of contours(bin, cw, ch)) {
      const mm = ln.map(([x, y]) => [(x - pad) / res, H - (y - pad) / res]);
      const s = rdp(mm, 0.02); if (s.length > 2) lines.push(s);
    }
  }
  return lines;
}
function nnOrder(items, pt) {                 // nearest-neighbour ordering to cut rapid travel
  const left = items.slice(), out = []; let cur = [0, 0];
  while (left.length) { let bi = 0, bd = Infinity; left.forEach((it, i) => { const p = pt(it), d = (p[0] - cur[0]) ** 2 + (p[1] - cur[1]) ** 2; if (d < bd) { bd = d; bi = i } }); const it = left.splice(bi, 1)[0]; out.push(it); cur = pt(it) }
  return out;
}
function gHead(title, R) {
  const C = PCB.cfg, { W, H } = boardMM(R);
  return [`(${title} — made with CircuitCraft)`, `(Board ${f3(W)} x ${f3(H)} mm. Zero X/Y at the board's lower-left corner${C.mirror && C.method !== 'fab' ? ' with the copper side up (paths are mirrored)' : ''}, zero Z on the copper surface.)`,
    `(Units mm. Check feeds and depths for your machine before running.)`, 'G21', 'G90', 'G94', `G0 Z${f3(C.safe)}`, `M3 S${C.rpm}`, 'G4 P2'];
}
const gTail = () => ['M5', 'G0 Z10', 'G0 X0 Y0', 'M2'];
function gcodeIsolation(R) {
  const C = PCB.cfg, { W } = boardMM(R), layer = 0, mir = C.mirror && C.method !== 'fab';
  const lines = isoPaths(R, layer), X = x => mir ? W - x : x;
  R.paths = { iso: lines }; R.bw = boardMM(R).W; R.bh = boardMM(R).H;
  const out = gHead('PCB isolation milling' + (mir ? ' — bottom copper' : ''), R);
  let len = 0, plunges = 0;
  for (const ln of nnOrder(lines, l => [X(l[0][0]), l[0][1]])) {
    out.push(`G0 X${f3(X(ln[0][0]))} Y${f3(ln[0][1])}`, `G1 Z${f3(-C.depth)} F${C.plunge}`); plunges++;
    ln.slice(1).forEach((p, i) => { out.push(`G1 X${f3(X(p[0]))} Y${f3(p[1])}${i ? '' : ' F' + C.feed}`); len += Math.hypot(p[0] - ln[i][0], p[1] - ln[i][1]) });
    out.push(`G0 Z${f3(C.safe)}`);
  }
  return { text: out.concat(gTail()).join('\n'), len, plunges, n: lines.length };
}
function gcodeDrill(R) {
  const C = PCB.cfg, { W } = boardMM(R), mir = C.mirror && C.method !== 'fab', groups = {};
  for (const p of allPads(R)) (groups[p.drill] = groups[p.drill] || []).push(p);
  if (C.method === 'fab') for (const v of R.vias) (groups[0.4] = groups[0.4] || []).push({ x: v.x, y: v.y });
  const files = {};
  for (const [d, list] of Object.entries(groups)) {
    const out = gHead(`Drilling — ${d} mm drill bit, ${list.length} holes`, R);
    for (const p of nnOrder(list.map(p => toMM(R, p.x, p.y)), q => q)) out.push(`G0 X${f3(mir ? W - p[0] : p[0])} Y${f3(p[1])}`, `G1 Z${f3(-(C.thick + 0.3))} F${C.plunge}`, `G0 Z${f3(C.safe)}`);
    files[`drill_${d}mm.nc`] = out.concat(gTail()).join('\n');
  }
  return files;
}
function gcodeOutline(R) {
  const C = PCB.cfg, { W, H } = boardMM(R), r = C.mill / 2, step = 0.5, tabW = 3, tabZ = -(C.thick - 0.5);
  const x0 = -r, y0 = -r, x1 = W + r, y1 = H + r, corners = [[x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0]];
  const out = gHead(`Board outline — ${C.mill} mm end mill, cut outside the line, 4 holding tabs`, R);
  out.push(`G0 X${f3(x0)} Y${f3(y0)}`);
  for (let z = step; z < C.thick + 0.2 + 1e-6; z += step) {
    const Z = -Math.min(z, C.thick + 0.2), tabs = Z < tabZ;
    out.push(`G1 Z${f3(Z)} F${C.plunge}`);
    for (let k = 1; k < 5; k++) {
      const [ax, ay] = corners[k - 1], [bx, by] = corners[k], L = Math.hypot(bx - ax, by - ay), at = t => [ax + (bx - ax) * t / L, ay + (by - ay) * t / L];
      if (tabs && L > 20) {
        const a = L / 2 - tabW / 2 - r, b = L / 2 + tabW / 2 + r, [p, q] = [at(a), at(b)];
        out.push(`G1 X${f3(p[0])} Y${f3(p[1])} F${C.feed}`, `G1 Z${f3(tabZ)}`, `G1 X${f3(q[0])} Y${f3(q[1])}`, `G1 Z${f3(Z)}`);
      }
      out.push(`G1 X${f3(bx)} Y${f3(by)} F${C.feed}`);
    }
  }
  out.push(`G0 Z${f3(C.safe)}`);
  return out.concat(gTail()).join('\n');
}
/* Gerber RS-274X + Excellon for PCB factories (JLCPCB, PCBWay…) */
function gerber(R, title, draw) {
  const ap = new Map(), body = [];
  const A = spec => { if (!ap.has(spec)) ap.set(spec, 10 + ap.size); return 'D' + ap.get(spec) };
  const n = v => Math.round(v * 1e6);
  const G = {
    line(pts, w) { body.push(A('C,' + f3(w)) + '*'); pts.forEach((p, i) => body.push(`X${n(p[0])}Y${n(p[1])}D0${i ? 1 : 2}*`)) },
    flash(p, d, sq) { body.push(A((sq ? 'R,' + f3(d) + 'X' : 'C,') + f3(d)) + '*', `X${n(p[0])}Y${n(p[1])}D03*`) }
  };
  draw(G);
  return [`G04 ${title} - CircuitCraft*`, '%FSLAX46Y46*%', '%MOMM*%', '%LPD*%', ...[...ap].map(([s, d]) => `%ADD${d}${s}*%`), 'G01*', ...body, 'M02*'].join('\n');
}
const GLYPHS = {
  '0': [[[0,0],[1,0],[1,2],[0,2],[0,0]],[[0,0],[1,2]]], '1': [[[0.2,1.6],[0.6,2],[0.6,0]],[[0.2,0],[1,0]]],
  '2': [[[0,1.6],[0.3,2],[0.8,2],[1,1.6],[1,1.2],[0,0],[1,0]]], '3': [[[0,1.7],[0.3,2],[0.8,2],[1,1.5],[0.4,1],[1,0.5],[0.8,0],[0.3,0],[0,0.3]]],
  '4': [[[0.8,0],[0.8,2],[0,0.7],[1,0.7]]], '5': [[[1,2],[0,2],[0,1.1],[0.8,1.1],[1,0.7],[1,0.3],[0.7,0],[0,0]]],
  '6': [[[0.9,2],[0.2,1.7],[0,1],[0,0.3],[0.3,0],[0.8,0],[1,0.3],[1,0.9],[0,1]]], '7': [[[0,2],[1,2],[0.3,0]]],
  '8': [[[0.2,1],[0,1.4],[0.2,2],[0.8,2],[1,1.4],[0.8,1],[0.2,1],[0,0.5],[0.2,0],[0.8,0],[1,0.5],[0.8,1]]],
  '9': [[[1,1],[0.2,1],[0,1.3],[0,1.8],[0.3,2],[0.8,2],[1,1.7],[1,0.5],[0.7,0],[0.2,0]]], '-': [[[0.1,1],[0.9,1]]],
  A: [[[0,0],[0.5,2],[1,0]],[[0.2,0.8],[0.8,0.8]]], B: [[[0,0],[0,2],[0.7,2],[1,1.6],[0.7,1.1],[0,1.1],[0.8,1.1],[1,0.5],[0.7,0],[0,0]]],
  C: [[[1,1.7],[0.7,2],[0.3,2],[0,1.6],[0,0.4],[0.3,0],[0.7,0],[1,0.3]]], D: [[[0,0],[0,2],[0.6,2],[1,1.5],[1,0.5],[0.6,0],[0,0]]],
  E: [[[1,2],[0,2],[0,0],[1,0]],[[0,1],[0.7,1]]], F: [[[1,2],[0,2],[0,0]],[[0,1],[0.7,1]]],
  G: [[[1,1.7],[0.7,2],[0.3,2],[0,1.6],[0,0.4],[0.3,0],[0.8,0],[1,0.4],[1,1],[0.5,1]]], H: [[[0,0],[0,2]],[[1,0],[1,2]],[[0,1],[1,1]]],
  I: [[[0.2,2],[0.8,2]],[[0.5,2],[0.5,0]],[[0.2,0],[0.8,0]]], J: [[[0,0.4],[0.3,0],[0.8,0],[1,0.5],[1,2]]],
  K: [[[0,0],[0,2]],[[1,2],[0,1],[1,0]]], L: [[[0,2],[0,0],[1,0]]], M: [[[0,0],[0,2],[0.5,1],[1,2],[1,0]]],
  N: [[[0,0],[0,2],[1,0],[1,2]]], O: [[[0,0.4],[0,1.6],[0.3,2],[0.7,2],[1,1.6],[1,0.4],[0.7,0],[0.3,0],[0,0.4]]],
  P: [[[0,0],[0,2],[0.8,2],[1,1.6],[1,1.3],[0.8,1],[0,1]]], Q: [[[0,0.4],[0,1.6],[0.3,2],[0.7,2],[1,1.6],[1,0.4],[0.7,0],[0.3,0],[0,0.4]],[[0.6,0.5],[1.1,0]]],
  R: [[[0,0],[0,2],[0.8,2],[1,1.6],[1,1.3],[0.8,1],[0,1]],[[0.5,1],[1,0]]], S: [[[1,1.8],[0.7,2],[0.2,2],[0,1.7],[0,1.3],[1,0.7],[1,0.3],[0.8,0],[0.2,0],[0,0.2]]],
  T: [[[0,2],[1,2]],[[0.5,2],[0.5,0]]], U: [[[0,2],[0,0.3],[0.3,0],[0.7,0],[1,0.3],[1,2]]], V: [[[0,2],[0.5,0],[1,2]]],
  W: [[[0,2],[0.2,0],[0.5,1],[0.8,0],[1,2]]], X: [[[0,2],[1,0]],[[0,0],[1,2]]], Y: [[[0,2],[0.5,1],[1,2]],[[0.5,1],[0.5,0]]], Z: [[[0,2],[1,2],[0,0],[1,0]]]
};
function gerberText(G, text, x0, y0, h, w) {
  let x = x0; const s = h / 2, step = s * 1.45;
  for (const ch of String(text || '').toUpperCase()) {
    const strokes = GLYPHS[ch];
    if (strokes) for (const st of strokes) G.line(st.map(([px, py]) => [x + px * s, y0 + py * s]), w);
    x += step;
  }
}
function gerberFiles(R) {
  const C = PCB.cfg, { W, H } = boardMM(R), P = allPads(R).map(p => ({ ...p, m: toMM(R, p.x, p.y) })), fab = C.method === 'fab';
  const copper = layer => G => { for (const t of R.traces.filter(t => t.l === layer)) G.line(t.pts.map(p => toMM(R, p.x, p.y)), C.trace); for (const p of P) G.flash(p.m, C.pad, p.sq); for (const v of R.vias) G.flash(toMM(R, v.x, v.y), 1.2) };
  const maskL = G => { for (const p of P) G.flash(p.m, C.pad + 0.1, p.sq) };
  const files = {};
  if (fab) { files['board-F_Cu.gtl'] = gerber(R, 'Top copper', copper(0)); files['board-B_Cu.gbl'] = gerber(R, 'Bottom copper', copper(1)) }
  else { files['board-B_Cu.gbl'] = gerber(R, 'Bottom copper', copper(0)); files['board-F_Cu.gtl'] = gerber(R, 'Top copper (empty)', G => { for (const p of P) G.flash(p.m, C.pad, p.sq) }) }
  files['board-F_Mask.gts'] = gerber(R, 'Top solder mask', maskL); files['board-B_Mask.gbs'] = gerber(R, 'Bottom solder mask', maskL);
  files['board-F_Silkscreen.gto'] = gerber(R, 'Top silkscreen', G => { for (const f of R.fps) { const c = [[-f.w / 2, -f.h / 2], [f.w / 2, -f.h / 2], [f.w / 2, f.h / 2], [-f.w / 2, f.h / 2], [-f.w / 2, -f.h / 2]].map(([x, y]) => { const w = padWorld(f, { x, y }, R.pos); return toMM(R, w.x, w.y) }); G.line(c, 0.15); const lbl = padWorld(f, { x: -f.w / 2 + 2, y: -f.h / 2 - 2 }, R.pos), lm = toMM(R, lbl.x, lbl.y); gerberText(G, f.ref, Math.max(0.5, Math.min(W - 4, lm[0])), Math.max(0.5, Math.min(H - 2, lm[1])), 1.2, 0.15) } });
  files['board-Edge_Cuts.gm1'] = gerber(R, 'Board outline', G => G.line([[0, 0], [W, 0], [W, H], [0, H], [0, 0]], 0.1));
  const tools = {}; for (const p of P) (tools[p.drill] = tools[p.drill] || []).push(p.m); if (R.vias.length) tools[0.4] = R.vias.map(v => toMM(R, v.x, v.y));
  const ds = Object.keys(tools).sort();
  files['board.drl'] = ['M48', '; CircuitCraft drill file (plated through holes)', 'METRIC,TZ', ...ds.map((d, i) => `T${i + 1}C${(+d).toFixed(3)}`), '%', 'G90', 'G05',
    ...ds.flatMap((d, i) => [`T${i + 1}`, ...tools[d].map(p => `X${p[0].toFixed(4)}Y${p[1].toFixed(4)}`)]), 'M30'].join('\n');
  return files;
}
function tonerSVG(R) {
  const C = PCB.cfg, { W, H } = boardMM(R), P = allPads(R);
  const T = (x, y) => { const [m, n] = toMM(R, x, y); return [W - m, H - n] };     // mirrored for toner transfer, Y down for SVG
  const tr = R.traces.filter(t => t.l === 0).map(t => `<polyline points="${t.pts.map(p => T(p.x, p.y).map(f3).join(',')).join(' ')}" fill="none" stroke="#000" stroke-width="${C.trace}" stroke-linecap="round" stroke-linejoin="round"/>`).join('');
  const pd = P.map(p => { const [a, b] = T(p.x, p.y), r = C.pad / 2; return (p.sq ? `<rect x="${f3(a - r)}" y="${f3(b - r)}" width="${f3(2 * r)}" height="${f3(2 * r)}"/>` : `<circle cx="${f3(a)}" cy="${f3(b)}" r="${f3(r)}"/>`) + `<circle cx="${f3(a)}" cy="${f3(b)}" r="0.3" fill="#fff"/>` }).join('');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" width="${f3(W + 20)}mm" height="${f3(H + 30)}mm" viewBox="-10 -10 ${f3(W + 20)} ${f3(H + 30)}">
<rect x="0" y="0" width="${f3(W)}" height="${f3(H)}" fill="none" stroke="#000" stroke-width="0.15"/>${tr}<g fill="#000">${pd}</g>
<text x="0" y="${f3(H + 8)}" font-size="3" font-family="Arial">CircuitCraft toner transfer — print at 100% (no scaling) on a laser printer. Already mirrored. Board ${f3(W)} × ${f3(H)} mm.</text></svg>`;
}
/* tiny ZIP writer (stored, no compression) */
function zipFiles(files) {
  const enc = new TextEncoder(), crcT = new Uint32Array(256).map((_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; return c >>> 0 });
  const crc = u => { let c = ~0; for (const b of u) c = crcT[(c ^ b) & 255] ^ (c >>> 8); return ~c >>> 0 };
  const parts = [], cen = []; let off = 0;
  for (const [name, text] of Object.entries(files)) {
    const nb = enc.encode(name), data = typeof text === 'string' ? enc.encode(text) : text, c = crc(data);
    const h = new DataView(new ArrayBuffer(30)); h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint32(14, c, true); h.setUint32(18, data.length, true); h.setUint32(22, data.length, true); h.setUint16(26, nb.length, true);
    parts.push(new Uint8Array(h.buffer), nb, data);
    const e = new DataView(new ArrayBuffer(46)); e.setUint32(0, 0x02014b50, true); e.setUint16(4, 20, true); e.setUint16(6, 20, true); e.setUint32(16, c, true); e.setUint32(20, data.length, true); e.setUint32(24, data.length, true); e.setUint16(28, nb.length, true); e.setUint32(42, off, true);
    cen.push(new Uint8Array(e.buffer), nb); off += 30 + nb.length + data.length;
  }
  const cl = cen.reduce((a, u) => a + u.length, 0), end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true); end.setUint16(8, Object.keys(files).length, true); end.setUint16(10, Object.keys(files).length, true); end.setUint32(12, cl, true); end.setUint32(16, off, true);
  return new Blob([...parts, ...cen, new Uint8Array(end.buffer)], { type: 'application/zip' });
}
