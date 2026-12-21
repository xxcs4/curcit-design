"""Build each CircuitCraft part as a real 3D mesh in Blender and render it
from the app's tilted camera, with lighting and a soft ground shadow.

Usage: python3 render3d.py out_dir id1 id2 ...   (ids from parts.json)
Writes out_dir/<id>_<rot>.png and out_dir/<id>.json (sprite boxes + pin heights)
"""
import sys, json, math
import numpy as np
import bpy
from PIL import Image

TILT = math.radians(28)          # camera tilt away from straight-down
C, S = math.cos(TILT), math.sin(TILT)
M, K_TEX = 14, 4                 # texture margin (svg px) and texture scale
K_OUT = 2.0                      # output pixels per svg px
SC = 0.01                        # blender units per svg px
PAD = 16                         # sprite padding for shadows (svg px)

FLAT = {'board': 7, 'module': 6, 'breadboard': 14, 'servo': 46, 'battery': 24,
        'supply': 40, 'hotspot': 20, 'fan': 22, 'panel': 5, 'strip': 4,
        'bldc': 34, 'button': 12, 'photo': 6}
SIDE = {'led': 13, 'cap': 15, 'to92': 9, 'ldr': 8, 'buzzer': 16, 'pot': 14}   # drawn from the side: round across x
ROD = {'motor': None, 'resistor': 7, 'diode': 6}                              # lying cylinders: round across y


def heightmap(alpha, shape):
    """alpha: HxW float (1 px per svg px). returns height (svg px) per cell."""
    a = alpha > 0.35
    h = np.zeros(alpha.shape, np.float32)
    if shape in SIDE:
        Hm = SIDE[shape]
        widths = a.sum(1)
        big = widths.max() if widths.max() else 1
        for y in range(a.shape[0]):
            xs = np.nonzero(a[y])[0]
            if not len(xs):
                continue
            if widths[y] < 0.3 * big:          # legs / thin wires
                h[y, xs] = 1.2
                continue
            x0, x1 = xs[0], xs[-1]
            cx, r = (x0 + x1) / 2, max((x1 - x0) / 2, 1)
            t = np.clip(1 - ((xs - cx) / r) ** 2, 0, 1)
            h[y, xs] = 1.5 + Hm * np.sqrt(t)
    elif shape in ROD:
        cols = a.sum(0)
        big = cols.max() if cols.max() else 1
        for x in range(a.shape[1]):
            ys = np.nonzero(a[:, x])[0]
            if not len(ys):
                continue
            if cols[x] < 0.35 * big:
                h[ys, x] = 1.2
                continue
            y0, y1 = ys[0], ys[-1]
            cy, r = (y0 + y1) / 2, max((y1 - y0) / 2, 1)
            Hm = ROD[shape] or r * 1.7
            t = np.clip(1 - ((ys - cy) / r) ** 2, 0, 1)
            h[ys, x] = 1.2 + Hm * np.sqrt(t)
    else:
        Hm = FLAT.get(shape, 6)
        h[a] = Hm
        # thin protruding wires / leads stay low
        from scipy.ndimage import binary_opening
        core = binary_opening(a, iterations=3)
        h[a & ~core] = 1.2
    return h


def component_heights(rgb, inside, shape):
    """Raise chips, connectors, headers and metal parts that differ from the board colour."""
    from scipy.ndimage import binary_opening, uniform_filter, label
    px = rgb[inside]
    if not len(px):
        return np.zeros(inside.shape, np.float32)
    q = (px // 24).astype(np.int32)
    keys, cnt = np.unique(q[:, 0] * 10000 + q[:, 1] * 100 + q[:, 2], return_counts=True)
    k = keys[cnt.argmax()]
    base = np.array([k // 10000, (k // 100) % 100, k % 100]) * 24 + 12
    dist = np.sqrt(((rgb - base) ** 2).sum(2))
    m = inside & (dist > 70)
    m = binary_opening(m, iterations=2)
    lab, n = label(m)
    out = np.zeros(inside.shape, np.float32)
    lum = rgb.mean(2); sat = rgb.max(2) - rgb.min(2)
    from scipy.ndimage import find_objects
    for i, sl in enumerate(find_objects(lab), start=1):
        if sl is None:
            continue
        r = lab[sl] == i
        area = int(r.sum())
        if area < 30:
            continue
        solid = area / r.size
        if solid < 0.55:      # lettering / logos / traces stay printed, not extruded
            continue
        L, Sx = lum[sl][r].mean(), sat[sl][r].mean()
        if L > 165 and Sx < 40:
            hgt = 16 if area > 300 else 7     # metal: USB, sonar cans, jacks
        elif L < 75:
            hgt = 9 if area > 120 else 5      # chips, headers, black parts
        else:
            hgt = 6                           # coloured blocks: terminals, pots, LEDs
        o = out[sl]; o[r] = hgt
    return uniform_filter(out, 2)


def build_mesh(name, tex_path, d):
    img = Image.open(tex_path).convert('RGBA')
    W, H = d['w'] + 2 * M, d['h'] + 2 * M
    al = np.asarray(img.resize((W, H), Image.BOX))[:, :, 3] / 255.0
    hm = heightmap(al, d['shape'])
    if d['shape'] in ('board', 'module', 'supply', 'hotspot'):
        rgb = np.asarray(img.resize((W, H), Image.BOX))[:, :, :3].astype(np.float32)
        hm = hm + component_heights(rgb, al > 0.35, d['shape']) * (al > 0.35)
    inside = al > 0.35
    ny, nx = hm.shape
    # vertex heights = min of adjacent cells (outside cells count as 0) -> walls inside border cells
    pad = np.pad(np.where(inside, hm, 0.0), 1)
    vz = np.minimum(np.minimum(pad[:-1, :-1], pad[1:, :-1]), np.minimum(pad[:-1, 1:], pad[1:, 1:]))
    used = np.zeros((ny + 1, nx + 1), bool)
    cy, cx = np.nonzero(inside)
    for oy, ox in ((0, 0), (0, 1), (1, 0), (1, 1)):
        used[cy + oy, cx + ox] = True
    idx = -np.ones((ny + 1, nx + 1), np.int64)
    vy, vx = np.nonzero(used)
    idx[vy, vx] = np.arange(len(vy))
    ox, oy = d['w'] / 2, d['h'] / 2   # mesh origin = footprint centre
    verts = np.stack([((vx - M) - ox) * SC, -((vy - M) - oy) * SC, np.maximum(vz[vy, vx], 0.6) * SC], 1)
    faces = np.stack([idx[cy, cx], idx[cy + 1, cx], idx[cy + 1, cx + 1], idx[cy, cx + 1]], 1)
    me = bpy.data.meshes.new(name)
    me.from_pydata(verts.tolist(), [], faces.tolist())
    me.update()
    uv = me.uv_layers.new(name='UV')
    loop_v = np.zeros(len(me.loops), np.int64)
    me.loops.foreach_get('vertex_index', loop_v)
    u = (vx[loop_v]) / nx
    v = 1 - (vy[loop_v]) / ny
    uv.data.foreach_set('uv', np.stack([u, v], 1).ravel())
    ob = bpy.data.objects.new(name, me)
    bpy.context.collection.objects.link(ob)
    # material
    mat = bpy.data.materials.new(name + '_m')
    mat.use_nodes = True
    nt = mat.node_tree
    bsdf = nt.nodes['Principled BSDF']
    tx = nt.nodes.new('ShaderNodeTexImage')
    tx.image = bpy.data.images.load(tex_path)
    tx.interpolation = 'Cubic'
    nt.links.new(tx.outputs['Color'], bsdf.inputs['Base Color'])
    nt.links.new(tx.outputs['Alpha'], bsdf.inputs['Alpha'])
    bsdf.inputs['Roughness'].default_value = 0.42
    bsdf.inputs['Specular IOR Level'].default_value = 0.35
    me.materials.append(mat)
    # pin heights (top surface under each pin)
    pz = []
    for (px, py) in d['pins']:
        X, Y = int(round(px + M)), int(round(py + M))
        X, Y = min(max(X, 0), nx - 1), min(max(Y, 0), ny - 1)
        win = hm[max(Y - 1, 0):Y + 2, max(X - 1, 0):X + 2]
        pz.append(round(float(win.max()) if inside[Y, X] else 0.0, 1))
    zmax = float(hm.max())
    return ob, pz, zmax


def setup_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene
    sc.render.engine = 'CYCLES'
    sc.cycles.device = 'CPU'
    sc.cycles.samples = 40
    sc.cycles.use_denoising = True
    sc.render.film_transparent = True
    sc.view_settings.view_transform = 'Standard'
    sc.render.image_settings.file_format = 'PNG'
    sc.render.image_settings.color_mode = 'RGBA'
    w = bpy.data.worlds.new('W'); sc.world = w; w.use_nodes = True
    bg = w.node_tree.nodes['Background']; bg.inputs[0].default_value = (0.92, 0.93, 0.97, 1); bg.inputs[1].default_value = 0.55
    sun = bpy.data.lights.new('sun', 'SUN'); sun.energy = 4.6; sun.angle = math.radians(9)
    so = bpy.data.objects.new('sun', sun); sc.collection.objects.link(so)
    so.rotation_euler = (math.radians(38), math.radians(-24), math.radians(-30))
    fill = bpy.data.lights.new('fill', 'AREA'); fill.energy = 55; fill.size = 8
    fo = bpy.data.objects.new('fill', fill); sc.collection.objects.link(fo)
    fo.location = (0, -6, 6); fo.rotation_euler = (math.radians(45), 0, 0)
    bpy.ops.mesh.primitive_plane_add(size=60)
    pl = bpy.context.active_object; pl.is_shadow_catcher = True
    cam = bpy.data.cameras.new('cam'); cam.type = 'ORTHO'
    co = bpy.data.objects.new('cam', cam); sc.collection.objects.link(co); sc.camera = co
    co.rotation_euler = (TILT, 0, 0)
    return sc, co


def frame(sc, co, Wf, Hf, zmax):
    """Frame the rotated footprint (Wf x Hf, centred on origin) for the tilted ortho camera.
    Returns sprite box [u0, v0, w, h] in svg px, relative to the footprint centre (v down, already projected)."""
    u0, u1 = -Wf / 2 - PAD, Wf / 2 + PAD
    v0 = -Hf / 2 * C - zmax * S - PAD
    v1 = Hf / 2 * C + PAD * 1.6
    wpx, hpx = u1 - u0, v1 - v0
    sc.render.resolution_x = int(round(wpx * K_OUT)); sc.render.resolution_y = int(round(hpx * K_OUT))
    sc.render.resolution_percentage = 100
    co.data.ortho_scale = max(wpx, hpx) * SC
    uc, vc = (u0 + u1) / 2, (v0 + v1) / 2
    right = np.array([1, 0, 0.]); up = np.array([0, C, S]); fwd = np.array([0, S, -C])
    P = uc * SC * right + (-vc) * SC * up
    co.location = tuple(P - fwd * 30)
    co.data.clip_end = 100
    return [round(u0, 2), round(v0, 2), round(wpx, 2), round(hpx, 2)]


def main():
    out = sys.argv[1]; ids = sys.argv[2:]
    parts = {p['id']: p for p in json.load(open('parts.json'))}
    import os
    for pid in ids:
        if os.path.exists(f'{out}/{pid}.json'):
            continue
        d = parts[pid]
        sc, co = setup_scene()
        ob, pz, zmax = build_mesh(pid, f'tex/{pid}.png', d)
        info = {'z': pz, 'zmax': round(zmax, 1), 'r': {}}
        for rot in (0, 90, 180, 270):
            ob.rotation_euler = (0, 0, -math.radians(rot))
            sw = rot % 180 != 0
            Wf, Hf = (d['h'], d['w']) if sw else (d['w'], d['h'])
            info['r'][rot] = frame(sc, co, Wf, Hf, zmax)
            sc.render.filepath = f'{out}/{pid}_{rot}.png'
            bpy.ops.render.render(write_still=True)
        json.dump(info, open(f'{out}/{pid}.json', 'w'))
        print('done', pid, flush=True)


if __name__ == '__main__':
    main()
