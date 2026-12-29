"""Builds the whole watch from numbers and exports watch.glb plus gears.json.

Run:  Blender -b --factory-startup -P watch/model/watch.py -- <out_dir> [preview.png] [exploded]
1 unit = 1 cm. The dial faces +Z, 12 o'clock is +Y, the crown is on +X.
"""
import bpy, bmesh, json, math, os, random, subprocess, sys, tempfile
import numpy as np
from math import pi, tau, sin, cos, atan2, hypot
from mathutils import Matrix, Vector
from mathutils.bvhtree import BVHTree
from mathutils.geometry import delaunay_2d_cdt

argv = sys.argv[sys.argv.index("--") + 1:]
OUT = argv[0]
PREVIEW = next((a for a in argv[1:] if a.endswith(".png")), None)
EXPLODED = "exploded" in argv

bpy.ops.wm.read_factory_settings(use_empty=True)
COL = bpy.context.scene.collection

# ---------- materials (names are the contract with the web scene) ----------
PALETTE = {
    "steel_polished": ((.80, .81, .83), 1, .07), "steel_brushed": ((.62, .63, .65), 1, .34),
    "bezel_insert": ((.008, .014, .035), .1, .22), "dial": ((.006, .022, .075), .35, .32),
    "lume": ((.78, .90, .74), 0, .6), "white_gold": ((.86, .86, .88), 1, .12),
    "red": ((.65, .02, .02), 0, .35), "plate": ((.55, .55, .56), 1, .36),
    "brass": ((.86, .60, .24), 1, .24), "rhodium": ((.75, .75, .77), 1, .2),
    "ruby": ((.55, .0, .06), 0, .06), "blued": ((.02, .06, .38), 1, .2),
    "gasket": ((.01, .01, .01), 0, .7), "back_disc": ((.04, .04, .045), .2, .4),
    "crystal": ((1, 1, 1), 0, .02), "subdial": ((.004, .012, .035), .6, .3),
    "sky": ((.02, .05, .16), .2, .2), "gold": ((.95, .66, .28), 1, .2), "moon": ((.86, .87, .9), 1, .1),
    "bridge": ((.72, .73, .75), 1, .25), "snail": ((.75, .75, .77), 1, .2), "gold_snail": ((.95, .66, .28), 1, .2), "gold_part": ((.95, .66, .28), 1, .15),
    "spring": ((.35, .40, .50), 1, .2), "hairspring": ((.05, .12, .55), 1, .2), "balance": ((.90, .62, .42), 1, .15), "steel_brushed_part": ((.7, .71, .73), 1, .3),
    "violet": ((.45, .05, .30), 1, .2), "rotor": ((.95, .66, .28), 1, .25), "rotor_web": ((.72, .73, .75), 1, .25),
}
MATS = {}
for name, (rgb, metal, rough) in PALETTE.items():
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*rgb, 1)
    b.inputs["Metallic"].default_value = metal
    b.inputs["Roughness"].default_value = rough
    if name == "crystal":
        b.inputs["Transmission Weight"].default_value = 1
        b.inputs["IOR"].default_value = 1.12
    MATS[name] = m


# ---------- mesh helpers ----------
def finish(mesh, name, mats, parent=None, loc=(0, 0, 0), angle=32):
    for p in mesh.polygons:
        p.use_smooth = True
    mesh.set_sharp_from_angle(angle=math.radians(angle))
    if not mesh.materials:
        for m in mats:
            mesh.materials.append(MATS[m])
    ob = bpy.data.objects.new(name, mesh)
    ob.location = loc
    COL.objects.link(ob)
    if parent:
        ob.parent = parent
    return ob


def group(name, loc=(0, 0, 0), parent=None):
    ob = bpy.data.objects.new(name, None)
    ob.location = loc
    COL.objects.link(ob)
    if parent:
        ob.parent = parent
    return ob


def fillet(points, radius, seg=3):
    """Rounds the inner corners of an open (r, z, material) polyline."""
    out = [points[0]]
    for a, b, c in zip(points, points[1:], points[2:]):
        va, vc = (a[0] - b[0], a[1] - b[1]), (c[0] - b[0], c[1] - b[1])
        la, lc = hypot(*va), hypot(*vc)
        d = min(radius, la * .45, lc * .45)
        p0 = (b[0] + va[0] / la * d, b[1] + va[1] / la * d)
        p2 = (b[0] + vc[0] / lc * d, b[1] + vc[1] / lc * d)
        for i in range(seg + 1):
            t = i / seg
            out.append(tuple((1 - t) ** 2 * p0[k] + 2 * t * (1 - t) * b[k] + t * t * p2[k] for k in (0, 1))
                       + (b[2] if t > .5 else a[2],))
    out.append(points[-1])
    return out


def revolve(name, profile, parent=None, n=192, r=.012, warp=None, loc=(0, 0, 0)):
    """Profile: (radius, z, material of the segment that starts here)."""
    pts = fillet(profile, r) if r else profile
    mats = list(dict.fromkeys(p[2] for p in pts))
    verts, faces, idx = [], [], []
    for (rad, z, _) in pts:
        for i in range(n):
            t = tau * i / n
            q = warp(rad, z, t) if warp else rad
            verts.append((q * cos(t), q * sin(t), z))
    for k in range(len(pts) - 1):
        for i in range(n):
            j = (i + 1) % n
            faces.append((k * n + i, k * n + j, (k + 1) * n + j, (k + 1) * n + i))
            idx.append(mats.index(pts[k][2]))
    me = bpy.data.meshes.new(name)
    me.from_pydata(verts, [], faces)
    for m in mats:
        me.materials.append(MATS[m])
    for p, i in zip(me.polygons, idx):
        p.material_index = i
    bm = bmesh.new(); bm.from_mesh(me)
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(me); bm.free()
    return finish(me, name, mats, parent, loc)


def plate2d(name, loops, h, mat, parent=None, loc=(0, 0, 0), bevel=.008, res=2):
    """Extrudes closed 2D loops (inner loops become holes), centred on z=0."""
    cu = bpy.data.curves.new(name, "CURVE")
    cu.dimensions = "2D"; cu.fill_mode = "BOTH"
    cu.extrude = max(h / 2 - bevel, 0); cu.bevel_depth = bevel; cu.offset = -bevel
    cu.bevel_resolution = res
    for loop in loops:
        s = cu.splines.new("POLY"); s.points.add(len(loop) - 1); s.use_cyclic_u = True
        for p, (x, y) in zip(s.points, loop):
            p.co = (x, y, 0, 1)
    tmp = bpy.data.objects.new("tmp", cu); COL.objects.link(tmp)
    me = bpy.data.meshes.new_from_object(tmp.evaluated_get(bpy.context.evaluated_depsgraph_get()))
    bpy.data.objects.remove(tmp)
    me.materials.clear()
    return finish(me, name, [mat], parent, loc)


def rbox(name, size, mat, parent=None, loc=(0, 0, 0), r=.03, seg=3, edge=None):
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1)
    for v in bm.verts:
        v.co = Vector((v.co.x * size[0], v.co.y * size[1], v.co.z * size[2]))
    bmesh.ops.bevel(bm, geom=bm.edges[:], offset=r, segments=seg, profile=.5, affect="EDGES", material=1 if edge else -1)
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    return finish(me, name, [mat, edge] if edge else [mat], parent, loc, angle=30 if edge else 50)


def circle(r, n=48, cx=0, cy=0, a0=0):
    return [(cx + r * cos(a0 + tau * i / n), cy + r * sin(a0 + tau * i / n)) for i in range(n)]


def flat(name, outer, holes, seeds, z, mat, parent=None, loc=(0, 0, 0), step=.075, gap=.03):
    """A flat plate with holes. Extra vertices at the seeds and on a grid carry the baked occlusion."""
    loops = [outer] + holes
    pts, edges = [], []
    for lp in loops:
        k = len(pts); pts += [Vector(p) for p in lp]; edges += [(k + i, k + (i + 1) % len(lp)) for i in range(len(lp))]
    def inside(p, lp):
        hit = False
        for (x0, y0), (x1, y1) in zip(lp, lp[1:] + lp[:1]):
            if (y0 > p[1]) != (y1 > p[1]) and p[0] < (x1 - x0) * (p[1] - y0) / (y1 - y0) + x0: hit = not hit
        return hit
    ok = lambda p: inside(p, outer) and not any(inside(p, h) for h in holes)
    near = [p for lp in loops for p in lp] + [p for p in seeds if ok(p)]
    cells = {}
    for p in near: cells.setdefault((int(p[0] // gap), int(p[1] // gap)), []).append(p)
    free = lambda p: all(hypot(p[0] - q[0], p[1] - q[1]) > gap for i in (-1, 0, 1) for j in (-1, 0, 1) for q in cells.get((int(p[0] // gap) + i, int(p[1] // gap) + j), []))
    pts += [Vector(p) for p in seeds if ok(p)]
    m = max(hypot(*p) for p in outer); n = int(m / step) + 2
    for i in range(-n, n + 1):
        for j in range(-n, n + 1):
            p = ((i + (j % 2) * .5) * step, j * step * .866)
            if ok(p) and free(p): pts.append(Vector(p))
    vs, _, fs, *_ = delaunay_2d_cdt(pts, edges, [], 0, 1e-6)
    keep = [f for f in fs if ok((sum(vs[i].x for i in f) / 3, sum(vs[i].y for i in f) / 3))]
    me = bpy.data.meshes.new(name); me.from_pydata([(v.x, v.y, z) for v in vs], [], keep)
    bm = bmesh.new(); bm.from_mesh(me)
    bmesh.ops.delete(bm, geom=[v for v in bm.verts if not v.link_faces], context="VERTS")
    for f in bm.faces:
        if f.normal.z < 0: f.normal_flip()
    bm.to_mesh(me); bm.free()
    return finish(me, name, [mat], parent, loc)


def dome(name, loop, z0, z1, z2, mat="lume", n=44, loc=(0, 0, 0)):
    """A filling with a wall from z0 to z1 and a curved top that reaches z2. The loop must be convex."""
    run = [0]
    for a, b in zip(loop, loop[1:] + loop[:1]): run.append(run[-1] + hypot(b[0] - a[0], b[1] - a[1]))
    ring = []
    for i in range(n):
        d = run[-1] * i / n; k = max(j for j in range(len(loop)) if run[j] <= d); a, b = loop[k], loop[(k + 1) % len(loop)]
        t = (d - run[k]) / (run[k + 1] - run[k]); ring.append((a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t))
    ring = sorted(set(ring) | (set(loop) if len(loop) < 12 else set()), key=lambda p: atan2(p[1] - sum(q[1] for q in ring) / n, p[0] - sum(q[0] for q in ring) / n))
    n = len(ring); cx, cy = sum(p[0] for p in ring) / n, sum(p[1] for p in ring) / n
    rows = [(0, z0), (1, z0), (1, z1)] + [(s, z1 + (z2 - z1) * math.sqrt(1 - s ** 3)) for s in (.97, .90, .78, .60, .36)] + [(0, z2)]
    verts, faces, last = [], [], None
    for s, z in rows:
        k = len(verts)
        if s == 0: verts.append((cx, cy, z)); cur = [k] * n
        else: verts += [(cx + (x - cx) * s, cy + (y - cy) * s, z) for x, y in ring]; cur = list(range(k, k + n))
        if last:
            for i in range(n):
                f = list(dict.fromkeys((last[i], last[(i + 1) % n], cur[(i + 1) % n], cur[i])))
                faces.append(f)
        last = cur
    me = bpy.data.meshes.new(name); me.from_pydata(verts, [], faces)
    bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(me); bm.free()
    return finish(me, name, [mat], None, loc, angle=50)


def offset(loop, d):
    """Moves a counter-clockwise loop outwards."""
    out = []
    for a, b, c in zip(loop[-1:] + loop[:-1], loop, loop[1:] + loop[:1]):
        n0, n1 = Vector((b[1] - a[1], a[0] - b[0])).normalized(), Vector((c[1] - b[1], b[0] - c[0])).normalized()
        m = (n0 + n1).normalized(); k = d / max(m.dot(n0), .5); out.append((b[0] + m.x * k, b[1] + m.y * k))
    return out


def join(name, obs, parent=None, loc=(0, 0, 0)):
    """Bakes transforms and merges parts into one mesh with shared material slots."""
    bpy.context.view_layer.update()
    bm = bmesh.new(); mats = []
    for o in obs:
        remap = []
        for m in o.data.materials:
            if m.name not in mats: mats.append(m.name)
            remap.append(mats.index(m.name))
        me = o.data.copy(); me.transform(o.matrix_world)
        start = len(bm.faces); bm.from_mesh(me); bm.faces.ensure_lookup_table()
        for f in bm.faces[start:]:
            f.material_index = remap[f.material_index]
    for o in obs:
        bpy.data.objects.remove(o)
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    for m in mats: me.materials.append(MATS[m])
    ob = bpy.data.objects.new(name, me); ob.location = loc; COL.objects.link(ob)
    if parent: ob.parent = parent
    return ob


ROOT = group("watch")

# ---------- case: a round body plus two flanks that flow into twisted lugs ----------
def flank(side):
    L, n = 2.46, 110
    rows, mats = [], ["steel_brushed", "steel_polished", "gasket"]
    for i in range(n + 1):
        s = sin((-1 + 2 * i / n) * pi / 2)
        y, a = L * s, abs(s)
        tip = max(0, (a - .95) / .05); cap = math.sqrt(max(0, 1 - tip * tip))
        circ = math.sqrt(max(0, 2.08 ** 2 - y * y)); line = 1.66 - .13 * abs(y)
        xo = (circ + line + math.sqrt((circ - line) ** 2 + .012)) / 2
        xi = max(1.03, math.sqrt(max(0, 1.80 ** 2 - y * y)))
        zt = .27 - .56 * a ** 2.7
        zb = -.36 - .26 * max(0, (a - .70) / .30) ** 1.6
        mid = (zt + zb) / 2
        zt, zb = mid + (zt - mid) * (.55 + .45 * cap), mid + (zb - mid) * (.55 + .45 * cap)
        cw = .05 + .27 * max(0, (a - .22) / .78) ** 1.25
        cd = .05 + .13 * a
        xo -= .05 * (1 - cap)
        e = .018
        sec = [(xi, zb), (xo - .05, zb), (xo, zb + .05), (xo, zt - cd - e), (xo - e * .4, zt - cd),
               (xo - cw + e, zt - e * .5), (xo - cw - e * .5, zt)]
        xt = sec[-1][0]; sec += [(xt + (xi - xt) * f, zt) for f in (.12, .3, .55, 1)]
        rows.append([(side * x, y, z) for x, z in sec])
    k = len(rows[0]); verts = [v for r in rows for v in r]; faces, idx = [], []
    for i in range(n):
        for j in range(k):
            j2 = (j + 1) % k
            faces.append((i * k + j, i * k + j2, (i + 1) * k + j2, (i + 1) * k + j)); idx.append(2 if j == k - 1 else 1 if j in (1, 3, 4, 5) else 0)
    for c in (0, n):
        faces.append(tuple(c * k + j for j in range(k))); idx.append(1)
    me = bpy.data.meshes.new("flank"); me.from_pydata(verts, [], faces)
    for m in mats: me.materials.append(MATS[m])
    for p, i in zip(me.polygons, idx): p.material_index = i
    bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(me); bm.free()
    return finish(me, "flank", mats, angle=24)

body = revolve("body", [
    (1.60, .30, "steel_polished"), (1.94, .30, "steel_polished"), (1.94, .22, "steel_brushed"),
    (1.94, -.34, "steel_polished"), (1.84, -.42, "steel_polished"), (1.70, -.42, "steel_polished"),
    (1.70, -.30, "steel_brushed"), (1.70, .06, "steel_brushed"), (1.60, .06, "steel_polished"), (1.60, .30, "steel_polished")])
join("case", [body, flank(1), flank(-1)], ROOT)

# ---------- bezel: scalloped grip, ceramic insert, pip ----------
PIP = (1.752 * cos(pi / 3), 1.752 * sin(pi / 3), .478)  # 1 o'clock
def scallop(rad, z, t):
    """Twenty-four shallow scoops with a flat land between them."""
    w = max(0, min(1, (rad - 1.905) / .05))
    c = max(0, (cos(24 * t + pi) - .10) / .90)
    return rad - .036 * math.sqrt(c) * c * w

bezel = group("bezel", (0, 0, 0), ROOT)
revolve("bezel_ring", [
    (1.56, .30, "steel_polished"), (1.99, .30, "steel_polished"), (2.005, .325, "steel_polished"), (2.005, .425, "steel_polished"),
    (1.935, .476, "steel_polished"), (1.897, .476, "steel_polished"), (1.897, .462, "steel_polished"), (1.60, .492, "steel_polished"),
    (1.56, .492, "steel_polished"), (1.56, .30, "steel_polished")], bezel, n=768, r=.009, warp=scallop)
revolve("bezel_insert", [(1.892, .464, "bezel_insert"), (1.892, .472, "bezel_insert"), (1.605, .499, "bezel_insert"), (1.605, .490, "bezel_insert")], bezel, r=.003)
pip = revolve("pip_ring", [(.045, .0, "steel_polished"), (.072, .0, "steel_polished"), (.072, .022, "steel_polished"), (.045, .022, "steel_polished"), (.045, 0, "steel_polished")], bezel, n=40, r=.006, loc=PIP)
revolve("pip", [(.047, 0, "lume"), (.044, .018, "lume"), (.025, .028, "lume"), (.0001, .030, "lume")], bezel, n=32, r=.004, loc=PIP)

# ---------- crystal ----------
glass = [(1.55, .36, "crystal"), (1.55, .50, "crystal"), (1.51, .53, "crystal")]
glass += [(1.51 * (1 - i / 14), .53 + .035 * (1 - (1 - i / 14) ** 2), "crystal") for i in range(1, 14)] + [(.0001, .565, "crystal")]
revolve("crystal", glass, ROOT, r=.01)

# ---------- crown (3 o'clock) and valve (10 o'clock, the detonator) ----------
def knurled(name, r, length, teeth, ang, base, tip_mat):
    g = group(name, (0, 0, 0), ROOT); g.rotation_euler = (0, 0, ang)
    n = teeth * 8
    loop = [((r - .018 * (.5 - .5 * cos(teeth * tau * i / n)) ** 3) * cos(tau * i / n), (r - .018 * (.5 - .5 * cos(teeth * tau * i / n)) ** 3) * sin(tau * i / n)) for i in range(n)]
    grip = plate2d(name + "_grip", [loop], length, "steel_polished", bevel=.026, res=3)
    cap = revolve(name + "_cap", [(r * .80, 0, "steel_brushed"), (r * .80, .012, "steel_brushed"), (r * .72, .020, tip_mat), (.0001, .020, tip_mat)], n=64, r=.006)
    tube = revolve(name + "_tube", [(r * .62, -.30, "steel_brushed"), (r * .62, 0, "steel_brushed")], n=48, r=0)
    cap.location.z = length / 2; tube.location.z = -length / 2 + .05
    m = join(name + "_body", [grip, cap, tube], g)
    m.data.transform(Matrix.Translation((base + length / 2, 0, -.03)) @ Matrix.Rotation(pi / 2, 4, "Y"))
    return g

knurled("crown", .285, .26, 30, 0, 2.10, "steel_polished")
knurled("valve", .165, .17, 20, math.radians(150), 2.17, "red")

# The two buttons of the chronograph, above and below the crown.
def pusher(ang):
    o = revolve("p", [(.082, 1.86, "steel_brushed"), (.082, 2.13, "steel_polished"), (.118, 2.13, "steel_polished"), (.128, 2.145, "steel_brushed"), (.128, 2.250, "steel_polished"), (.108, 2.272, "steel_brushed"), (.0001, 2.276, "steel_brushed")], n=64, r=.005)
    collar = revolve("c", [(.108, 1.90, "steel_polished"), (.108, 2.085, "steel_polished"), (.080, 2.092, "steel_polished")], n=64, r=.005)
    for m in (o, collar): m.data.transform(Matrix.Rotation(ang, 4, "Z") @ Matrix.Translation((0, 0, -.03)) @ Matrix.Rotation(pi / 2, 4, "Y"))
    return [o, collar]
join("pusher_start", pusher(math.radians(29)), ROOT); join("pusher_reset", pusher(math.radians(-29)), ROOT)

# ---------- dial: three holes with sunk registers, applied markers ----------
dial = group("dial", (0, 0, .10), ROOT)
REG, RIM = .745, .432  # distance of a small dial from the centre, outer radius of its polished rim

def rect(w, h, r=.018):
    out = []
    for cx, cy, a in ((w / 2 - r, h / 2 - r, 0), (-w / 2 + r, h / 2 - r, pi / 2), (-w / 2 + r, -h / 2 + r, pi), (w / 2 - r, -h / 2 + r, 1.5 * pi)):
        out += [(cx + r * cos(a + i * pi / 10), cy + r * sin(a + i * pi / 10)) for i in range(6)]
    return out

def marker(outer, inner, h=.036):
    """A low applied block: a thin polished rim, and glow paint up to its edge."""
    return [plate2d("m", [outer, inner], h, "white_gold", bevel=.0045, res=3, loc=(0, 0, h / 2)), dome("l", inner, 0, h * .82, h * 1.12)]

parts, foot = [], []
for h in range(12):
    a, R = pi / 2 - h * tau / 12, 1.245
    if h == 0: loops = [(.150, .13), (-.150, .13), (0, -.17)], [(.124, .115), (-.124, .115), (0, -.134)]
    elif h % 3 == 0: loops, R = (rect(.092, .135, .012), rect(.068, .111, .006)), 1.315
    else: loops = circle(.088), circle(.0745)
    turn = a - pi / 2 if h % 3 == 0 else 0
    for o in marker(*loops):
        o.location.x, o.location.y, o.rotation_euler.z = R * cos(a), R * sin(a), turn; parts.append(o)
    edge = [(p[0] + (q[0] - p[0]) * t / 8, p[1] + (q[1] - p[1]) * t / 8) for p, q in zip(loops[0], loops[0][1:] + loops[0][:1]) for t in range(8)] if h == 0 else loops[0]
    for d in (.001, .010, .026, .055):
        foot += [(R * cos(a) + x * cos(turn) - y * sin(turn), R * sin(a) + x * sin(turn) + y * cos(turn)) for x, y in offset(edge, d)]
# The emblem is an applied piece too: a red V that sits in a polished M. The numbers are those of the logo in the page.
em = lambda pts: [((x - 22) * .0050, (17.5 - y) * .0050) for x, y in pts]
M_ = em([(1.8, 36), (1.8, -1.05), (22, 28.1), (42.2, -1.05), (42.2, 36), (37.8, 36), (37.8, 13), (22, 35.9), (6.2, 13), (6.2, 36)])
V_ = em([(13.8, 2.7), (10.2, 5.3), (22, 21.8), (33.8, 5.3), (30.2, 2.7), (22, 14.2)])
parts += [plate2d("m", [M_], .024, "steel_brushed", bevel=.0035, res=1, loc=(0, .948, .012)), plate2d("v", [V_], .024, "red", bevel=.003, res=3, loc=(0, .948, .012))]
join("markers", parts, dial)

centres = [(REG, 0), (-REG, 0), (0, -REG)]
for c in centres:
    for d in (.001, .010, .026, .055): foot += circle(RIM + d, 96, *c)
for r in (1.499, 1.488, 1.465, 1.42): foot += circle(r, 144)
top = flat("dial_top", circle(1.59, 144), [circle(.05, 32)] + [circle(RIM - .012, 96, *c) for c in centres], foot, 0, "dial")
edge = revolve("e", [(1.59, -.03, "dial"), (1.59, 0, "dial")], r=0, n=144)
join("dial_plate", [top, edge], dial)
revolve("rehaut", [(1.60, .24, "steel_brushed")] + [(1.545 - .045 * t, .24 - .228 * t, "steel_brushed") for t in (0, .3, .6, .82, .94, 1)] + [(1.50, 0, "steel_brushed")], dial, r=.004)

# The rim of a small dial: a flat lip, a wide polished chamfer, and a wall that goes down to the floor.
RIM_CUT = [(RIM, -.004, "white_gold"), (RIM, .006, "white_gold"), (RIM - .014, .008, "white_gold"), (RIM - .044, -.018, "white_gold"), (RIM - .047, -.022, "white_gold"), (RIM - .047, -.044, "white_gold")]
FLOOR = [(r, -.042, "subdial") for r in (.386, .380, .368, .350, .320, .270, .200, .120, .060, .030, .0001)]
def upward(o):
    """An open surface has no inside, so its normals need a direction."""
    if sum(p.normal.z * p.area for p in o.data.polygons) < 0: o.data.flip_normals()
    return o

def register(name, c):
    join(name, [revolve("rim", RIM_CUT, n=144, r=.003), upward(revolve("floor", FLOOR, n=96, r=0))], dial, (*c, 0))

def counter(name, c):
    register(name + "_dial", c)
    g = group(name, (*c, -.018), dial)
    body = [(-.019, 0), (-.0150, .240), (0, .318), (.0150, .240), (.019, 0), (.0105, -.07), (-.0105, -.07)]
    slot = [(-.0100, .066), (-.0082, .232), (.0082, .232), (.0100, .066)]
    obs = [plate2d("h", [body, slot], .012, "white_gold", bevel=.002), dome("l", slot, -.005, .001, .0045, n=24),
           plate2d("w", [circle(.026, 36, 0, -.080)], .012, "white_gold", bevel=.0035),
           revolve("c", [(.012, -.024, "white_gold"), (.012, .003, "white_gold"), (.040, .003, "white_gold"), (.040, .010, "white_gold"), (.022, .012, "white_gold"), (.021, .019, "white_gold"), (.0001, .023, "white_gold")], n=48, r=.002)]
    join(name + "_mesh", obs, g)

counter("hand_project", centres[0])
counter("hand_year", centres[1])

# ---------- 6 o'clock: day and night ----------
def aperture(d=0):
    """The opening of a moonphase: an arch, two humps where the sun and the moon hide, a dip between them."""
    A, hx, hr, yb = .274 + d, .170, .096 - d, -.020 - d
    a0 = math.asin(yb / A)
    arch = [(A * cos(a0 + (pi - 2 * a0) * i / 64), A * sin(a0 + (pi - 2 * a0) * i / 64)) for i in range(65)]
    hump = lambda x: [(x - hr * cos(pi * i / 24), yb + hr * sin(pi * i / 24)) for i in range(25)]
    w = hx - hr; dip = [(-w * cos(pi * i / 16), yb - w * .72 * sin(pi * i / 16)) for i in range(1, 16)]
    return arch + hump(-hx) + dip + hump(hx)

hole, frame = aperture(), aperture(.011)
floor = flat("floor", circle(.386, 96), [aperture(.004)], offset(frame, .004) + offset(frame, .014) + circle(.380, 96) + circle(.366, 72) + circle(.34, 60), -.022, "subdial", step=.05, gap=.012)
join("day_dial", [revolve("rim", RIM_CUT, n=144, r=.003), floor, plate2d("frame", [frame, hole], .028, "white_gold", bevel=.0035, loc=(0, 0, -.028))], dial, (*centres[2], 0))
day = group("day", (*centres[2], -.052), dial)
upward(revolve("day_sky", [(r, 0, "sky") for r in (.34, .28, .20, .10, .0001)], day, n=96, r=0))
rays = []
for i in range(24):
    a, tip, half = tau * i / 24, .086 if i % 2 == 0 else .069, tau / 48
    me = bpy.data.meshes.new("ray")
    me.from_pydata([(.046 * cos(a - half), .046 * sin(a - half), .001), (.046 * cos(a + half), .046 * sin(a + half), .001), (.046 * cos(a), .046 * sin(a), .0052), (tip * cos(a), tip * sin(a), .0015)], [], [(0, 3, 2), (2, 3, 1)])
    me.materials.append(MATS["gold"]); o = bpy.data.objects.new("ray", me); COL.objects.link(o); rays.append(o)
rays.append(revolve("face", [(.0495, 0, "gold"), (.0495, .0052, "gold"), (.045, .0070, "gold"), (.033, .0083, "gold"), (.016, .0091, "gold"), (.0001, .0093, "gold")], n=48, r=.001))
join("day_sun", rays, day, (0, .164, 0))
revolve("day_moon", [(.072, 0, "moon"), (.072, .0022, "moon")] + [(.072 * cos(t), .0022 + .0070 * sin(t), "moon") for t in (.35, .7, 1.05, 1.35)] + [(.0001, .0092, "moon")], day, n=64, r=0, loc=(0, -.164, 0))
revolve("day_pin", [(.021, 0, "white_gold"), (.021, .006, "white_gold"), (.0001, .009, "white_gold")], day, n=40, r=.002)

# ---------- hands ----------
hands = group("hands", (0, 0, .10), ROOT)
def hand(name, z, solids, lumes, hub, mat="white_gold", th=.028):
    g = group(name, (0, 0, z), hands)
    obs = [plate2d("h", loops, th, mat, bevel=th * .42, res=0) for loops in solids]  # one flat chamfer on every edge
    obs += [dome("l", l, -th * .3, th * .16, th * .44) for l in lumes]
    obs += [plate2d("hub", [circle(hub, 40), circle(.03, 24)], th * 1.15, mat, bevel=.006)]
    join(name + "_mesh", obs, g)
    return g

def sword(w0, w1, y0, y1, tip):
    return [(-w0, y0), (-w1, y1), (0, tip), (w1, y1), (w0, y0)]

hand("hand_hour", .062, [[sword(.060, .100, -.02, .66, .84), [(-.034, .14), (-.062, .50), (.062, .50), (.034, .14)], [(-.064, .55), (-.066, .645), (0, .775), (.066, .645), (.064, .55)]]],
     [[(-.063, .548), (-.066, .645), (0, .776), (.066, .645), (.063, .548)]], .115)
hand("hand_minute", .094, [[sword(.052, .078, -.02, 1.10, 1.30), [(-.028, .16), (-.047, .84), (.047, .84), (.028, .16)], [(-.048, .89), (-.049, 1.09), (0, 1.235), (.049, 1.09), (.048, .89)]]],
     [[(-.047, .888), (-.049, 1.09), (0, 1.236), (.049, 1.09), (.047, .888)]], .098)
hand("hand_second", .124, [[[(-.017, -.34), (-.008, 1.38), (.008, 1.38), (.017, -.34)]], [circle(.066, 40, 0, .90), circle(.046, 32, 0, .90)], [circle(.052, 32, 0, -.36)]],
     [circle(.047, 32, 0, .90)], .070, th=.015)
revolve("hand_cap", [(.045, 0, "white_gold"), (.045, .022, "white_gold"), (.0001, .034, "white_gold")], hands, n=40, r=.008, loc=(0, 0, .128))

# ---------- movement ----------
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import movement
from types import SimpleNamespace
info = movement.build(SimpleNamespace(**globals()))

# ---------- caseback ----------
back = group("caseback", (0, 0, 0), ROOT)
notch = lambda rad_, z, t: rad_ - (.06 * (1 if (12 * t / tau) % 1 < .22 else 0) if rad_ > 1.70 and z < -.47 else 0)
revolve("back_ring", [(1.70, -.30, "steel_brushed"), (1.74, -.42, "steel_brushed"), (1.74, -.50, "steel_polished"), (1.66, -.545, "steel_brushed"),
                      (1.20, -.560, "steel_polished"), (1.16, -.535, "steel_polished"), (1.16, -.48, "steel_polished")], back, n=360, r=.01, warp=notch)
revolve("back_disc", [(1.17, -.50, "back_disc"), (.0001, -.50, "back_disc")], back, r=0)

# ---------- bracelet ----------
# Five columns: (centre, width) as a share of the width, material, height above the brushed links.
COLUMNS = [(-.375, .250, "steel_brushed", 0), (-.207, .086, "steel_polished", .006), (0, .328, "steel_brushed", 0), (.207, .086, "steel_polished", .006), (.375, .250, "steel_brushed", 0)]
END, WIDE = 2.40, 1.985  # where the end link stops, and its width between the lugs

def end_link(sign, x0, x1, mat, lift):
    """One column of the end link. It starts under the bezel, on the round case, and it falls away with the line of the lugs."""
    top = lambda y: .235 - .56 * (y / 2.46) ** 2.7 + lift
    nx, ny, c = max(3, round((x1 - x0) / .05)), 18, .012
    xs = [x0, x0 + c] + [x0 + c + (x1 - x0 - 2 * c) * k / nx for k in range(1, nx)] + [x1 - c, x1]
    drop = [c] + [0] * (len(xs) - 2) + [c]
    rows = []
    for k in range(ny + 1):
        f = k / ny
        row = []
        for x, d in zip(xs, drop):
            y0 = math.sqrt(1.955 ** 2 - x * x); y = y0 + (END - y0) * f
            row.append((x, y, top(y) - d - (c if k == ny else 0)))
        rows.append(row)
    m = len(xs); up = [v for r in rows for v in r]; low = [(x, y, z - .19) for x, y, z in up]; N = len(up); faces = []
    for a in range(ny):
        for b in range(m - 1):
            q = a * m + b; faces.append((q, q + 1, q + m + 1, q + m)); faces.append((N + q, N + q + m, N + q + m + 1, N + q + 1))
        for b in (0, m - 1): q = a * m + b; faces.append((q, q + m, N + q + m, N + q))
    for a in (0, ny):
        for b in range(m - 1): q = a * m + b; faces.append((q, N + q, N + q + 1, q + 1))
    me = bpy.data.meshes.new("end"); me.from_pydata([(x, sign * y, z) for x, y, z in up + low], [], faces)
    bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(me); bm.free()
    return finish(me, "end", [mat], angle=24)

PITCH, ROWS = .262, 13
def bracelet(sign, name):
    """The polished links sit half a step below the brushed ones, like bricks. Every brushed link has a polished edge."""
    rng = random.Random(7)
    obs = [end_link(sign, (c - w / 2) * WIDE + .003, (c + w / 2) * WIDE - .003, mat, lift) for c, w, mat, lift in COLUMNS]
    y, z, a, th = END + .004, -.362, math.radians(27), .15
    row = []  # middle and angle of each step of the strap
    for k in range(ROWS):
        a += math.radians(2.2 + .58 * k)
        row.append((y + cos(a) * PITCH / 2, z - sin(a) * PITCH / 2, a)); y += cos(a) * PITCH; z -= sin(a) * PITCH
    def link(at, x, w, length, h, mat):
        yc, zc, b = at
        o = rbox("lk", (w, length - .010, h), mat, r=.013, seg=1, edge="steel_polished") if mat == "steel_brushed" else rbox("lk", (w, length - .010, h), mat, r=.016, seg=3)
        # No two links of a real strap hang at quite the same angle, so each one takes the light a little differently.
        o.location = (x, sign * yc, zc); o.rotation_euler = (-sign * b + math.radians(rng.uniform(-.7, .7)), math.radians(rng.uniform(-.5, .5)), 0); obs.append(o)
    for k, at in enumerate(row):
        w = WIDE - .012 - .032 * k; yc, zc, b = at
        for c, cw, mat, lift in COLUMNS:
            if mat == "steel_brushed": link(at, c * w, cw * w - .007, PITCH, th, mat); continue
            if k == 0: link((yc - cos(b) * PITCH / 4, zc + sin(b) * PITCH / 4, b), c * w, cw * w - .007, PITCH / 2, th + 2 * lift, mat)
            if k + 1 < ROWS: n = row[k + 1]; link(tuple((p + q) / 2 for p, q in zip(at, n)), c * w, cw * w - .007, PITCH, th + 2 * lift, mat)
        o = rbox("core", (w * .97, PITCH + .03, .06), "gasket", r=.01, seg=1)  # keeps the gaps dark
        o.location = (0, sign * yc, zc); o.rotation_euler = (-sign * b, 0, 0); obs.append(o)
    join(name, obs, ROOT)

bracelet(1, "bracelet_top"); bracelet(-1, "bracelet_bottom")

# ---------- ambient occlusion, baked into the vertices ----------
# Red: the closed watch. Green: the part alone, for the exploded view. Parts that turn cast nothing here.
bpy.context.view_layer.update()
MESHES = [o for o in bpy.data.objects if o.type == "MESH"]

def chain(o): return [o.name] + (chain(o.parent) if o.parent else [])
def unit(o):
    c = chain(o); return c[-2] if len(c) > 1 else c[0]
TURNS = lambda o: any(n.startswith(("hand_", "gear_", "day", "proto_", "rotor", "auto")) and n != "day_dial" for n in chain(o))

def tree(obs, spin=0):
    verts, polys = [], []
    for o in obs:
        m = o.matrix_world @ Matrix.Rotation(spin, 4, "Z") if o.name.startswith("gear_") else o.matrix_world
        k = len(verts); verts += [m @ v.co for v in o.data.vertices]; polys += [[k + i for i in p.vertices] for p in o.data.polygons]
    return BVHTree.FromPolygons(verts, polys)

RAYS = 96
RING = [(math.sqrt((i + .5) / RAYS), i * 2.399963) for i in range(RAYS)]
RING = [(r * cos(t), r * sin(t), math.sqrt(1 - r * r)) for r, t in RING]
def occlusion(points, trees, reach):
    out = np.ones(len(points), np.float32)
    for k, (p, n) in enumerate(points):
        t = n.orthogonal().normalized(); b = n.cross(t); o = p + n * 8e-4; hit = 0
        for i, (x, y, z) in enumerate(RING):
            d = trees[i % len(trees)].ray_cast(o, t * x + b * y + n * z, reach)[3]
            if d is not None: hit += 1 - d / reach
        out[k] = 1 - hit / RAYS
    return out

still = [o for o in MESHES if not TURNS(o) and o.name != "crystal"]
JOBS = []
for o in MESHES:
    u = unit(o); mates = [q for q in still if unit(q) == u]; reach = .32 if u in ("dial", "hands", "movement") else .7
    if u == "movement":
        # Red: the assembled movement. Green: the part alone. A part that turns must not carry the shade of its neighbours with it.
        turns = TURNS(o); alone, reach = [("own", o.name)], .22
        closed = None if o.name.startswith(("proto_", "rotor")) else [("self", o.name)] if turns else [("wheels", s) for s in range(4)]
    elif "day" in chain(o): alone, closed = [("own", o.name)], None  # it turns, and its shader knows the opening above it
    else: alone, closed = [("unit", u, None if o in mates else o.name)], [("all", None if o in still else o.name)]
    JOBS.append((o, alone, closed, reach))
TREES = {}
def get(key):
    if key not in TREES:
        by = bpy.data.objects
        if key[0] == "wheels": obs, spin = [q for q in MESHES if unit(q) == "movement" and not q.name.startswith(("proto_", "rotor"))], key[1] * .37
        elif key[0] == "self": obs, spin = [by["mainplate"], by[key[1]]], 0
        elif key[0] == "own": obs, spin = [by[key[1]]], 0
        elif key[0] == "unit": obs, spin = [q for q in still if unit(q) == key[1]] + ([by[key[2]]] if key[2] else []), 0
        else: obs, spin = still + ([by[key[1]]] if key[1] else []), 0
        TREES[key] = tree(obs, spin)
    return TREES[key]

def corners(o):
    """One sample for each vertex and normal, moved a little into its faces, so that a seam does not hide it."""
    me, m, turn = o.data, o.matrix_world, o.matrix_world.to_3x3()
    slots, where = {}, np.empty(len(me.loops), np.int32)
    for p in me.polygons:
        c = p.center
        for li in p.loop_indices:
            v, n = me.loops[li].vertex_index, me.corner_normals[li].vector
            key = (v, round(n.x, 2), round(n.y, 2), round(n.z, 2)); co = me.vertices[v].co; d = c - co
            e = slots.setdefault(key, [len(slots), Vector(), n.copy(), 0]); e[1] += co + d * min(.05, .003 / max(d.length, 1e-6)); e[3] += 1; where[li] = e[0]
    return [(m @ (e[1] / e[3]), (turn @ e[2]).normalized()) for e in slots.values()], where

def bake():
    """The rays take minutes in one process, so copies of this script share them. Every copy builds the same meshes."""
    share = argv[argv.index("bake") + 1:] if "bake" in argv else None
    load = [corners(j[0]) for j in JOBS]
    parts = [(j, a, min(a + 1500, len(load[j][0]))) for j in range(len(JOBS)) for a in range(0, len(load[j][0]), 1500)]
    if share:
        for j, a, b in parts[int(share[0])::int(share[1])]:
            _o, alone, closed, reach = JOBS[j]; pts = load[j][0][a:b]
            g = occlusion(pts, [get(k) for k in alone], reach); r = occlusion(pts, [get(k) for k in closed], reach) if closed else g
            np.save(f"{share[2]}/{j}_{a}.npy", np.stack([r, g]))
        sys.exit(0)
    with tempfile.TemporaryDirectory() as tmp:
        n = min(os.cpu_count(), 8)
        crew = [subprocess.Popen([bpy.app.binary_path, "-b", "--factory-startup", "--python-exit-code", "1", "-P", os.path.abspath(__file__), "--", OUT, "bake", str(w), str(n), tmp], stdout=subprocess.DEVNULL) for w in range(n)]
        assert not any([c.wait() for c in crew]), "the occlusion bake failed"
        for j, (o, *_x) in enumerate(JOBS):
            rg, where = np.concatenate([np.load(f"{tmp}/{j}_{a}.npy") for i, a, _b in parts if i == j], axis=1), load[j][1]
            # A sample inside another part is black, and must not stain the visible part of its face: it takes the value of its neighbours.
            hid, fill, count = rg[1] < .24, np.zeros_like(rg), np.zeros(rg.shape[1])
            for p in o.data.polygons:
                k = where[p.loop_start:p.loop_start + p.loop_total]; h = hid[k]
                if h.any() and not h.all(): fill[:, k[h]] += rg[:, k[~h]].mean(axis=1, keepdims=True); count[k[h]] += 1
            rg[:, count > 0] = fill[:, count > 0] / count[count > 0]; rg = rg[:, where]
            col = np.ones((len(o.data.loops), 4), np.float32); col[:, 0], col[:, 1], col[:, 2] = rg[0], rg[1], 0
            o.data.color_attributes.new("ao", "FLOAT_COLOR", "CORNER").data.foreach_set("color", col.ravel())
    print("AO", sum(len(l[0]) for l in load), "samples")

if "noao" not in argv: bake()

# ---------- export ----------
os.makedirs(OUT, exist_ok=True)
json.dump(info, open(os.path.join(OUT, "gears.json"), "w"), indent=1)
bpy.ops.export_scene.gltf(filepath=os.path.join(OUT, "watch.glb"), export_format="GLB", export_yup=False,
                          export_apply=True, export_texcoords=False, export_materials="EXPORT", export_vertex_color="ACTIVE")
tris = sum(len(p.vertices) - 2 for o in bpy.data.objects if o.type == "MESH" for p in o.data.polygons)
print("TRIS", tris, "GLB KB", os.path.getsize(os.path.join(OUT, "watch.glb")) // 1024)

# ---------- preview ----------
if PREVIEW:
    if EXPLODED:
        for n, dz in dict(crystal=3.2, bezel=2.6, hands=2.0, dial=1.4, movement=.2, caseback=-1.4).items():
            bpy.data.objects[n].location.z += dz
    sc = bpy.context.scene
    sc.render.engine = "CYCLES"
    pr = bpy.context.preferences.addons["cycles"].preferences; pr.compute_device_type = "METAL"; pr.get_devices()
    for d in pr.devices: d.use = True
    sc.cycles.device = "GPU"; sc.cycles.samples = 24; sc.cycles.use_denoising = True
    sc.render.resolution_x, sc.render.resolution_y = 900, 900
    sc.view_settings.view_transform = "AgX"
    w = bpy.data.worlds.new("w"); sc.world = w; w.use_nodes = True
    w.node_tree.nodes["Background"].inputs[0].default_value = (.012, .014, .02, 1)
    for loc, size, power in (((-5, 4, 7), 5, 700), ((6, 2, 5), 2.5, 380), ((0, -7, 4), 4, 220), ((0, 6, 2), 3, 260)):
        l = bpy.data.lights.new("a", "AREA"); l.size = size; l.energy = power
        o = bpy.data.objects.new("a", l); o.location = loc; COL.objects.link(o)
        o.rotation_euler = (-Vector(loc)).to_track_quat("-Z", "Y").to_euler()
    cam = bpy.data.cameras.new("c"); cam.lens = 70
    co = bpy.data.objects.new("c", cam); COL.objects.link(co); sc.camera = co
    co.location = (6.5, -11, 7) if EXPLODED else (2.6, -5.2, 10.5)
    target = Vector((0, 0, 1.0 if EXPLODED else 0))
    co.rotation_euler = (target - co.location).to_track_quat("-Z", "Y").to_euler()
    sc.render.filepath = PREVIEW
    bpy.ops.render.render(write_still=True)
