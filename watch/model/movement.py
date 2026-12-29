"""The mechanism: ten project parts, the bridges that hold them, and everything between the dial and the caseback.

build(host) uses the mesh helpers of watch.py. It returns the plan that movement.js needs: axes, tooth counts, screws and jewels.
Every part has the place that it has in the closed movement. 1 unit = 1 cm, and the finished side faces +Z.
"""
import bpy, bmesh
import numpy as np
from math import pi, tau, sin, cos, atan2, hypot, radians
from mathutils import Matrix, Vector
from mathutils.geometry import delaunay_2d_cdt

# Heights. The case leaves room from -0.48 (caseback) to +0.045 (the small dials).
BASE, SUNK, DECK = -.362, -.328, -.290      # mainplate: underside, floor of a recess, top
LOW, HIGH = -.245, -.160                    # the two storeys of the train
SPAN = (-.135, -.085)                       # bridges
UPPER = -.060                               # wheels above the bridges
VAULT = (-.034, -.004)                      # the bridge above the chronograph wheel
COCK = (-.100, -.050)                       # balance cock


def polar(o, r, deg): return (o[0] + r * cos(radians(deg)), o[1] + r * sin(radians(deg)))
def toward(a, b): return atan2(b[1] - a[1], b[0] - a[0])


# ---------- the plan: every axis follows from tooth counts, so that all pairs mesh ----------
TEETH = dict(barrel=80, second=64, second_p=12, third=60, third_p=10, fourth=60, fourth_p=10, escape=15, escape_p=10,
             ratchet=48, crown=26, t1=19, t2=22, t3=22, driver=45, coupling=39, chrono=120, auto0=36, auto1=32, auto2=32, auto3=32)
MB, M2, M3, M4, MW, MC, MA = .0150, .0131, .0120, .0108, .0160, .34 * 2 / 120, .0125
def reach(m, a, b): return m * (TEETH[a] + TEETH[b]) / 2

AT = {}
AT["barrel"] = (-.46, .72)
AT["second"] = polar(AT["barrel"], reach(MB, "barrel", "second_p"), -119.5)
AT["third"] = polar(AT["second"], reach(M2, "second", "third_p"), -68)
AT["fourth"] = polar(AT["third"], reach(M3, "third", "fourth_p"), -28.4)
AT["escape"] = polar(AT["fourth"], reach(M4, "fourth", "escape_p"), -27)
LINE = -10.7                                # direction from the escape wheel through the fork to the balance
AT["fork"] = polar(AT["escape"], .26, LINE)
AT["balance"] = polar(AT["escape"], .54, LINE)
AT["ratchet"] = AT["barrel"]
AT["crown"] = polar(AT["ratchet"], reach(MW, "ratchet", "crown"), 15)
AT["t1"] = polar(AT["crown"], reach(MW, "crown", "t1"), -20)
AT["t2"] = polar(AT["t1"], reach(MW, "t1", "t2"), -45)
AT["t3"] = polar(AT["t2"], reach(MW, "t2", "t3"), -50)
AT["chrono"] = (0, 0)
AT["driver"] = AT["fourth"]
def _coupling():
    d, a, b = hypot(*AT["driver"]), reach(MC, "chrono", "coupling"), reach(MC, "driver", "coupling")
    x = (a * a - b * b + d * d) / (2 * d); h = (a * a - x * x) ** .5; u = (AT["driver"][0] / d, AT["driver"][1] / d)
    return (u[0] * x - u[1] * h, u[1] * x + u[0] * h)
AT["coupling"] = _coupling()
AT["column"] = (1.10, -.36)
AT["auto0"] = (0, 0)                        # turns with the rotor, below the chronograph wheel
for _a, _b, _d in (("auto0", "auto1", 46), ("auto1", "auto2", 52), ("auto2", "auto3", 112)): AT[_b] = polar(AT[_a], reach(MA, _a, _b), _d)
V_FEET = [(-.40, .26), (.40, .26)]


# ---------- shapes as distance fields: smooth outlines, true offsets for the bevels ----------
def disc(c, r): return lambda x, y: np.hypot(x - c[0], y - c[1]) - r
def stroke(pts, smooth=6):
    """A path with a width at each point: levers, fingers, cocks, springs."""
    p = np.array(pts, float)
    if len(p) > 2 and smooth:
        q = np.vstack([2 * p[0] - p[1], p, 2 * p[-1] - p[-2]]); out = []
        for i in range(1, len(q) - 2):
            for k in range(smooth):
                t = k / smooth; out.append(.5 * (2 * q[i] + (q[i + 1] - q[i - 1]) * t + (2 * q[i - 1] - 5 * q[i] + 4 * q[i + 1] - q[i + 2]) * t * t + (3 * q[i] - q[i - 1] - 3 * q[i + 1] + q[i + 2]) * t ** 3))
        p = np.array(out + [p[-1]])
    def f(x, y):
        d = np.full(np.shape(x), 9.)
        for a, b in zip(p, p[1:]):
            v = b[:2] - a[:2]; t = np.clip(((x - a[0]) * v[0] + (y - a[1]) * v[1]) / max(v @ v, 1e-12), 0, 1)
            d = np.minimum(d, np.hypot(x - a[0] - v[0] * t, y - a[1] - v[1] * t) - (a[2] + (b[2] - a[2]) * t))
        return d
    f.box = (p[:, 0].min(), p[:, 1].min(), p[:, 0].max(), p[:, 1].max(), p[:, 2].max()); return f
def polygon(pts, r=0):
    p = np.array(pts, float)
    def f(x, y):
        d = np.full(np.shape(x), 1e9); s = np.ones(np.shape(x))
        for a, b in zip(p, np.roll(p, -1, 0)):
            e = b - a; wx, wy = x - a[0], y - a[1]; t = np.clip((wx * e[0] + wy * e[1]) / (e @ e), 0, 1)
            d = np.minimum(d, (wx - e[0] * t) ** 2 + (wy - e[1] * t) ** 2)
            c1, c2, c3 = y >= a[1], y < b[1], e[0] * wy > e[1] * wx
            s = np.where((c1 & c2 & c3) | (~c1 & ~c2 & ~c3), -s, s)
        return s * np.sqrt(d) - r
    return f
def smin(a, b, k): h = np.clip(.5 + .5 * (b - a) / k, 0, 1); return b + (a - b) * h - k * h * (1 - h)
def join_f(k, *fs):
    def f(x, y):
        d = fs[0](x, y)
        for g in fs[1:]: d = smin(d, g(x, y), k)
        return d
    return f
def cut_f(f, k, *gs):
    def h(x, y):
        d = f(x, y)
        for g in gs: d = -smin(-d, g(x, y), k)
        return d
    return h
def both_f(k, f, g): return lambda x, y: -smin(-f(x, y), -g(x, y), k)

def area(lp): q = np.array(lp); n = np.roll(q, -1, 0); return .5 * float(np.sum(q[:, 0] * n[:, 1] - n[:, 0] * q[:, 1]))
def ccw(lp): return lp if area(lp) > 0 else lp[::-1]
def grad(f, x, y, e=1e-4):
    gx, gy = (f(x + e, y) - f(x - e, y)) / (2 * e), (f(x, y + e) - f(x, y - e)) / (2 * e); return gx, gy, np.maximum(gx * gx + gy * gy, 1e-6)

def thin(lp, tol):
    """Douglas-Peucker on a closed loop."""
    p = np.array(lp); far = int(np.argmax(np.hypot(*(p - p[0]).T))); keep = {0, far}; work = [(0, far), (far, len(p))]
    while work:
        a, b = work.pop()
        if b - a < 2: continue
        s, e = p[a], p[b % len(p)]; v = e - s; q = p[a + 1:b] - s; L = np.hypot(*v)
        d = np.abs(q[:, 0] * v[1] - q[:, 1] * v[0]) / L if L > 1e-9 else np.hypot(*q.T)
        i = int(np.argmax(d))
        if d[i] > tol: keep.add(a + 1 + i); work += [(a, a + 1 + i), (a + 1 + i, b)]
    return [tuple(p[i]) for i in sorted(keep)]

def contour(f, box=(-1.6, -1.6, 1.6, 1.6), h=.012, tol=.0006):
    """The closed loops where f is zero. The longest loop comes first, the others are its holes."""
    xs, ys = np.arange(box[0], box[2] + h, h), np.arange(box[1], box[3] + h, h); X, Y = np.meshgrid(xs, ys, indexing="ij")
    V = f(X, Y); V = np.where(V == 0, 1e-9, V); I = V < 0
    mixed = np.argwhere((I[:-1, :-1] != I[1:, :-1]) | (I[:-1, :-1] != I[:-1, 1:]) | (I[1:, 1:] != I[1:, :-1]) | (I[1:, 1:] != I[:-1, 1:]))
    at, link = {}, {}
    def cross(a, b):
        key = (a, b) if a < b else (b, a)
        if key not in at:
            va, vb = V[key[0]], V[key[1]]; t = va / (va - vb); at[key] = (xs[key[0][0]] + (xs[key[1][0]] - xs[key[0][0]]) * t, ys[key[0][1]] + (ys[key[1][1]] - ys[key[0][1]]) * t)
        return key
    for i, j in mixed:
        i, j = int(i), int(j); c = [(i, j), (i + 1, j), (i + 1, j + 1), (i, j + 1)]
        ks = [cross(c[k], c[(k + 1) % 4]) for k in range(4) if I[c[k]] != I[c[(k + 1) % 4]]]
        for k in range(0, len(ks), 2): link.setdefault(ks[k], []).append(ks[k + 1]); link.setdefault(ks[k + 1], []).append(ks[k])
    loops, left = [], set(link)
    while left:
        s = min(left); lp, prev, cur = [], None, s
        while True:
            lp.append(at[cur]); left.discard(cur); nxt = [k for k in link[cur] if k != prev and (k in left or k == s and len(lp) > 2)]
            if not nxt or nxt[0] == s: break
            prev, cur = cur, nxt[0]
        if len(lp) > 5: loops.append(lp)
    out = []
    for lp in loops:
        x, y = np.array(lp).T
        for _ in range(3): v = f(x, y); gx, gy, g2 = grad(f, x, y); x, y = x - v * gx / g2, y - v * gy / g2
        out.append(ccw(thin(list(zip(x.tolist(), y.tolist())), tol)))
    return sorted(out, key=lambda q: -abs(area(q)))


def inside(P, loop):
    a = np.array(loop); b = np.roll(a, -1, 0); P = np.asarray(P, float); hit = np.zeros(len(P), bool)
    for s in range(0, len(P), 4000):
        x, y = P[s:s + 4000, 0:1], P[s:s + 4000, 1:2]; up = (a[:, 1] > y) != (b[:, 1] > y)
        with np.errstate(divide="ignore", invalid="ignore"): xc = (b[:, 0] - a[:, 0]) * (y - a[:, 1]) / (b[:, 1] - a[:, 1]) + a[:, 0]
        hit[s:s + 4000] = (up & (x < xc)).sum(1) % 2 == 1
    return hit


def build(host):
    H = host; circle, revolve, group, finish, offset = H.circle, H.revolve, H.group, H.finish, H.offset
    move = group("movement", (0, 0, 0), H.ROOT)
    screws, jewels, units = [], [], []

    # ---------- solids ----------
    def cap(loops, z, step, extra):
        pts, edges = [], []
        for lp in loops: k = len(pts); pts += lp; edges += [(k + i, k + (i + 1) % len(lp)) for i in range(len(lp))]
        ok = lambda P: inside(P, loops[0]) & ~np.any([inside(P, h) for h in loops[1:]] or [np.zeros(len(P), bool)], axis=0)
        if step:
            m = np.array(loops[0]); g = np.array([((i + (j % 2) * .5) * step, j * step * .866) for i in range(int(m[:, 0].min() / step) - 2, int(m[:, 0].max() / step) + 2) for j in range(int(m[:, 1].min() / step / .866) - 1, int(m[:, 1].max() / step / .866) + 2)] + list(extra))
            g = g[ok(g)]; edge = np.array(pts)
            if len(g): g = g[[np.min(np.hypot(edge[:, 0] - p[0], edge[:, 1] - p[1])) > step * .4 for p in g]]; pts = pts + [tuple(p) for p in g]
        vs, _e, fs, *_ = delaunay_2d_cdt([Vector(p) for p in pts], edges, [], 0, 1e-7)
        mid = ok(np.array([((vs[a].x + vs[b].x + vs[c].x) / 3, (vs[a].y + vs[b].y + vs[c].y) / 3) for a, b, c in fs]))
        return [(v.x, v.y, z) for v in vs], [f for f, k in zip(fs, mid) if k]

    def slab(name, loops, z0, z1, mat, bevel=.008, under=.003, f=None, step=None, extra=(), loc=(0, 0, 0)):
        """A plate with a polished bevel. The first loop is the outline, the others are holes."""
        loops = [ccw(list(lp)) for lp in loops]; verts, faces = [], []
        def inset(lp, b, hole):
            if f: x, y = np.array(lp).T; gx, gy, g2 = grad(f, x, y); s = b / np.sqrt(g2); return list(zip((x - gx * s).tolist(), (y - gy * s).tolist()))
            return offset(lp, b if hole else -b)
        tops, lows = [], []
        for i, lp in enumerate(loops):
            a, d, n = inset(lp, bevel, i > 0), inset(lp, under, i > 0), len(lp); tops.append(a); lows.append(d)
            rings = [[(x, y, z1) for x, y in a], [(x, y, z1 - bevel) for x, y in lp], [(x, y, z0 + under) for x, y in lp], [(x, y, z0) for x, y in d]]
            k = len(verts); verts += [v for r in rings for v in r]
            faces += [(k + r * n + j, k + r * n + (j + 1) % n, k + (r + 1) * n + (j + 1) % n, k + (r + 1) * n + j) for r in range(3) for j in range(n)]
        for lps, z, s in ((tops, z1, step), (lows, z0, None)):
            v, t = cap(lps, z, s, extra if s else ()); k = len(verts); verts += v; faces += [tuple(k + i for i in q) for q in t]
        me = bpy.data.meshes.new(name); me.from_pydata(verts, [], faces)
        bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=2e-6); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(me); bm.free()
        return finish(me, name, [mat], None, loc)

    def shape(name, f, z0, z1, mat, bevel=.010, holes=(), box=None, h=.012, step=None, **kw):
        """A slab from a distance field, with round holes (x, y, r) that keep their own bevel."""
        if box is None and hasattr(f, "box"): b = f.box; box = (b[0] - b[4] - .03, b[1] - b[4] - .03, b[2] + b[4] + .03, b[3] + b[4] + .03)
        g = (lambda x, y: np.maximum.reduce([f(x, y)] + [q[2] - np.hypot(x - q[0], y - q[1]) for q in holes])) if holes else f
        lps = contour(f, box or (-1.6, -1.6, 1.6, 1.6), h) + [circle(q[2], 40, q[0], q[1]) for q in holes]
        return slab(name, lps, z0, z1, mat, bevel, f=g, step=step, **kw)

    def turned(prof, mat="steel_polished", n=28, r=.003, loc=(0, 0, 0)):
        """A lathe part from bottom to top: (z, radius)."""
        return revolve("t", [(.0001, prof[0][0], mat)] + [(q, z, mat) for z, q in prof] + [(.0001, prof[-1][0], mat)], n=n, r=r, loc=loc)

    def teeth(z, r, m, add=.95, ded=1.2, fat=.235, tip=5):
        """Rounded teeth of clockwork. Tooth 0 stands at angle 0."""
        p = tau / z; half = [(.36, -ded), (.285, -ded * .86), (fat, -.05), (fat * .82, add * .45), (fat * .5, add * .85), (fat * .16, add)]
        if tip < 5: half = [(.40, -ded), (fat, 0), (fat * .30, add)]
        side = [(-a, q) for a, q in half] + [(a, q) for a, q in half[::-1]]
        return [((r + q * m) * cos((i + a) * p), (r + q * m) * sin((i + a) * p)) for i in range(z) for a, q in side]

    def spokes(hub, rim, n, half, bend=0, split=0, taper=.35):
        """The windows of a wheel: straight, curved or forked arms."""
        def f(x, y):
            r, a = np.hypot(x, y), np.arctan2(y, x); t = np.clip((r - hub) / (rim - hub), 0, 1.2); a = a - bend * t ** 1.4
            da = ((a * n / tau + .5) % 1 - .5) * tau / n; d = np.minimum(np.abs(da - split * t), np.abs(da + split * t)) * r
            return cut_f(lambda *_: np.maximum(hub - r, r - rim), .022, lambda *_: d - half * (1 + taper * (.5 - t) * 2))(x, y)
        return contour(f, (-rim - .03, -rim - .03, rim + .03, rim + .03), max(.004, rim / 70), .0005)

    def ribbon(r0, r1, turns, h, thick, mat, n=54, power=1., phase=0, lift=0):
        """A spiral spring on edge."""
        k = int(turns * n); verts, faces = [], []
        for i in range(k + 1):
            t = i / k; a, r = phase + turns * tau * t, r0 + (r1 - r0) * t ** power
            verts += [((r + s * thick / 2) * cos(a), (r + s * thick / 2) * sin(a), z) for s, z in ((-1, -h / 2), (1, -h / 2), (1, h / 2), (-1, h / 2))]
        for i in range(k): faces += [(4 * i + j, 4 * i + (j + 1) % 4, 4 * i + 4 + (j + 1) % 4, 4 * i + 4 + j) for j in range(4)]
        faces += [(3, 2, 1, 0), tuple(4 * k + j for j in range(4))]
        me = bpy.data.meshes.new("ribbon"); me.from_pydata(verts, [], faces)
        bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(me); bm.free()
        return finish(me, "ribbon", [mat], None, (0, 0, lift), angle=50)

    def at(o, x=0, y=0, z=0, rz=0): o.location = (o.location.x + x, o.location.y + y, o.location.z + z); o.rotation_euler.z += rz; return o
    def pinion(z, m, z0, z1, mat="steel_polished"):
        r = z * m / 2; return slab("p", [teeth(z, r, m, add=.9, ded=1.15, fat=.20)], z0, z1, mat, bevel=.0025, under=.0025)
    def arbor(z0, z1, body=.026, pivot=.010, seat=None):
        """A staff with a thin pivot at each end and a seat for the wheel."""
        p = [(z0, pivot), (z0 + .018, pivot), (z0 + .018, body)]
        if seat: p += [(seat[0], body), (seat[0], seat[2]), (seat[1], seat[2]), (seat[1], body)]
        return turned(p + [(z1 - .018, body), (z1 - .018, pivot), (z1, pivot)])
    def sunk_screw(unit, x, y, z, s=1., kind="blued", rz=None): screws.append(dict(unit=unit, x=x, y=y, z=z, s=s, blued=kind == "blued", a=(x * 7.3 + y * 11.1) % pi if rz is None else rz))
    def jewel(unit, x, y, z, s=1., gold=True): jewels.append(dict(unit=unit, x=x, y=y, z=z, s=s, gold=gold))
    def unit(name): units.append(name); return group("u_" + name, (0, 0, 0), move)
    def put(name, obs, u=None): return H.join(name + "_mesh", obs, u or unit(name))
    info = [None] * 10
    def project(i, name, obs, xy, z, r, root, face):
        """A clickable part. `root` is the outer radius of the ring with the name, `face` the height of that ring."""
        u = unit(name); g = group(f"gear_{i}", (*xy, z), u); H.join(f"gear_{i}_mesh", obs, g)
        info[i] = dict(unit=name, x=xy[0], y=xy[1], z=z, r=r, root=root, face=face); return g

    # ---------- mainplate ----------
    wells = [(AT["barrel"], .630), (AT["balance"], .462), (AT["third"], .395), (AT["escape"], .262), (AT["fork"], .17)]
    well = join_f(.05, *[disc(c, r) for c, r in wells])
    keyway = stroke([(.74, 0, .105), (1.7, 0, .105)], 0)
    seeds = [p for k in ("barrel", "second", "third", "fourth", "escape", "balance") for d in (.09, .13, .2, .3) for p in circle(d, 20, *AT[k])]
    arc = lambda q, a, b, w: stroke([polar((0, 0), q, a + (b - a) * i / 6) + (w,) for i in range(7)], 0)
    windows = [arc(1.0, 233, 255, .088), arc(.50, -26, 0, .078), arc(1.0, 26, 42, .075)]  # the rotor shows through them
    top = cut_f(disc((0, 0), 1.528), .03, well, keyway, *windows)
    span_screws = [polar((0, 0), 1.33, a) for a in (171, 205, 232, 259)]
    main_screws = [(-1.17, .80), (.22, 1.31), (.82, 1.02), (1.22, .47), (1.37, -.28)]
    posts = span_screws + main_screws + [(.03, -1.27)]
    rim = [polar((0, 0), 1.43, a) for a in (120, 190, 218, 283, 336, 14)]
    obs = [shape("base", cut_f(disc((0, 0), 1.55), .005, *windows), BASE, SUNK, "plate", .010, step=.055, extra=seeds),
           shape("deck", top, SUNK, DECK, "plate", .014, [(x, y, .056) for x, y in rim], step=.055, extra=seeds)]
    for x, y in posts: obs.append(revolve("post", [(.092, SUNK, "plate"), (.092, -.150, "plate"), (.082, -.136, "plate"), (.030, -.136, "plate"), (.030, -.20, "plate")], n=32, r=.004, loc=(x, y, 0)))
    for x, y in rim: sunk_screw("mainplate", x, y, DECK - .024, .80, "steel")
    for k, s in (("second", 1), ("third", 1), ("fourth", 1), ("escape", .9), ("fork", .8), ("balance", 1.15), ("auto1", .8), ("auto2", .8), ("auto3", .8)):
        z = SUNK if min(hypot(AT[k][0] - c[0], AT[k][1] - c[1]) - r for c, r in wells) < 0 else DECK
        jewel("mainplate", *AT[k], z + .008, s)
    obs.append(revolve("boss", [(.11, SUNK, "steel_polished"), (.11, SUNK + .006, "steel_polished"), (.05, SUNK + .010, "steel_polished"), (.0001, SUNK + .010, "steel_polished")], n=40, r=.003, loc=(*AT["barrel"], 0)))
    m = H.join("mainplate", obs, None); u = unit("mainplate"); m.parent = u

    # ---------- 0: mainspring barrel ----------
    r = MB * 80 / 2; z0 = LOW
    lid = [circle(.548, 120)] + spokes(.150, .468, 3, .052, bend=.55, taper=.1)
    project(0, "barrel", [
        slab("g", [teeth(80, r, MB), circle(.50, 96)], -.014, .014, "brass", .004, .003),
        revolve("drum", [(.0001, -.036, "brass"), (.548, -.036, "brass"), (.553, -.031, "brass"), (.553, .046, "brass"), (.538, .046, "brass"), (.538, -.026, "steel_polished"), (.0001, -.026, "steel_polished")], n=120, r=.003),
        slab("lid", lid, .044, .058, "snail", .005, .002),
        ribbon(.105, .525, 10, .060, .0085, "spring", power=.82, lift=.008),
        turned([(-.060, .030), (-.036, .030), (-.036, .10), (.040, .10), (.040, .085), (.066, .085), (.066, .045), (.108, .045), (.108, .040)]),
        slab("sq", [H.rect(.062, .062, .006)], .106, .195, "steel_polished", .003)], AT["barrel"], z0, r + .02, .543, .0585)

    # ---------- going train ----------
    def wheel(z, r, m, th, windows, mat, bevel=.005): return slab("w", [teeth(z, r, m)] + windows, -th / 2, th / 2, mat, bevel, .003)
    ring_holes = lambda n, rr, hole, extra=0: [circle(hole, 28, rr * cos(tau * (i + .5) / n), rr * sin(tau * (i + .5) / n)) for i in range(n)]
    r = M2 * 64 / 2; top_z = SPAN[0] + .03 - HIGH
    project(9, "second", [wheel(64, r, M2, .028, ring_holes(7, .232, .072) + [circle(.020, 20)], "brass"),
        turned([(.012, .098), (.018, .098), (.018, .070), (.022, .070)], "rhodium", 48), pinion(12, MB, LOW - HIGH - .028, -.030), arbor(SUNK - HIGH + .01, top_z, .030, .012)], AT["second"], HIGH, r + .02, .392, .0146)
    r = M3 * 60 / 2
    project(5, "third", [wheel(60, r, M3, .024, spokes(.075, .278, 5, .017), "brass"),
        turned([(-.020, .055), (.020, .055)]), pinion(10, M2, .045, .106), arbor(SUNK - LOW + .01, SPAN[0] + .03 - LOW, .024, .011)], AT["third"], LOW, r + .02, .340, .0126)
    r = M4 * 60 / 2
    project(7, "fourth", [wheel(60, r, M4, .022, spokes(.070, .246, 3, .012, split=.30, taper=0), "rhodium"),
        turned([(-.016, .050), (.016, .050)], "brass"), pinion(10, M3, LOW - HIGH - .030, -.022), arbor(SUNK - HIGH + .01, UPPER + .012 - HIGH, .022, .013)], AT["fourth"], HIGH, r + .02, .304, .0116)

    # ---------- escapement ----------
    tooth = [(-9.5, .168), (-6.6, .182), (-4.7, .212), (-5.2, .2305), (-4.4, .2325), (0, .2245), (-.4, .216), (-3.6, .182), (-3.0, .168), (2, .166), (8, .166), (13, .166)]
    club = [(q * cos(radians(i * 24 + a)), q * sin(radians(i * 24 + a))) for i in range(15) for a, q in tooth]
    hub = [circle(.024, 20)]
    project(3, "escape", [slab("w", [club] + spokes(.118, .152, 5, .008, taper=0) + hub, -.011, .011, "rhodium", .004, .003),
        turned([(-.018, .040), (.018, .040)], "brass"), pinion(10, M4, .058, .108), arbor(SUNK - LOW + .01, SPAN[0] + .03 - LOW, .022, .010)], AT["escape"], LOW, .245, .115, .0115)

    d = radians(LINE); u = unit("fork"); g = group("fork", (*AT["fork"], LOW), u)
    body = join_f(.022, stroke([(-.034, .150, .013), (-.012, .100, .016), (.004, .045, .018), (0, 0, .020)]), stroke([(-.034, -.150, .013), (-.012, -.100, .016), (.004, -.045, .018), (0, 0, .020)]),
                  stroke([(0, 0, .020), (.10, 0, .012), (.175, 0, .013)]), stroke([(.172, 0, .012), (.192, .020, .010), (.224, .024, .006)]), stroke([(.172, 0, .012), (.192, -.020, .010), (.224, -.024, .006)]))
    obs = [shape("f", body, -.012, .012, "steel_polished", .004, [(0, 0, .010)], (-.10, -.20, .26, .20), .0035), arbor(SUNK - LOW + .01, .055, .016, .008)]
    for s in (1, -1):  # a ruby touches the circle of the tooth tips, 30 degrees from the line of centres
        a = radians(30 * s); q = H.rbox("stone", (.066, .020, .022), "ruby", r=.0025, seg=1)
        q.location = (-.26 + .258 * cos(a), .258 * sin(a), .001); q.rotation_euler.z = a - radians(13); obs.append(q)
    o = H.join("fork_mesh", obs, g); g.rotation_euler.z = 0; o.data.transform(Matrix.Rotation(d, 4, "Z"))

    # ---------- 1: balance ----------
    r = .420; jewel_a = radians(LINE + 180)
    obs = [slab("rim", [circle(r, 150)] + spokes(.060, .358, 4, .017, bend=.42, taper=.25), -.017, .017, "balance", .006, .005)]
    for i in range(12):
        a = tau * (i + .5) / 12 + .2; w = turned([(0, .009), (.012, .009), (.012, .0165), (.034, .0165), (.034, .013), (.037, .013)], "gold_part", 18, .0015)
        w.data.transform(Matrix.Translation((.361 * cos(a), .361 * sin(a), 0)) @ Matrix.Rotation(a, 4, "Z") @ Matrix.Rotation(-pi / 2, 4, "Y")); obs.append(w)
    obs += [arbor(SUNK - HIGH + .01, COCK[0] + .025 - HIGH, .022, .009, (.012, .024, .050)), revolve("roller", [(.0001, -.050, "steel_polished"), (.088, -.050, "steel_polished"), (.088, -.040, "steel_polished"), (.0001, -.040, "steel_polished")], n=48, r=.002),
            turned([(-.064, .008), (-.050, .008)], "ruby", 14, 0, (.070 * cos(jewel_a), .070 * sin(jewel_a), -.012)), turned([(.024, .034), (.052, .034)], "brass")]
    g = project(1, "balance", obs, AT["balance"], HIGH, r + .015, .4165, .0176)
    ribbon_o = ribbon(.040, .215, 9.5, .020, .0032, "hairspring", n=64, phase=radians(LINE), lift=.040); H.join("hairspring", [ribbon_o], g)

    # ---------- the main bridge ----------
    B, C = AT["barrel"], AT["column"]
    outline = polygon([(-1.34, .70), (-1.02, .52), (-.66, .34), (-.55, .10), (-.46, -.12), (-.24, -.27), (.10, -.31), (.40, -.385), (.62, -.300), (.80, -.31), (.90, -.45), (1.02, -.535), (1.18, -.535), (1.6, -.40), (1.6, .9), (1.0, 1.6), (-.6, 1.7), (-1.6, 1.1)], .015)
    spot = lambda k, q: (AT[k][0], AT[k][1], q)
    f = cut_f(both_f(.03, outline, disc((0, 0), 1.475)), .04, stroke([(.76, 0, .098), (1.7, 0, .098)], 0), disc((-.97, 1.32), .13), disc((.52, .24), .001))
    put("bridge", [shape("b", f, *SPAN, "bridge", .016, [(x, y, .066) for x, y in main_screws] + [spot("chrono", .058), spot("ratchet", .070), (-.46, .30, .040)], step=.06,
                         extra=[p for k, q in (("ratchet", .40), ("crown", .22), ("t1", .165), ("t2", .19), ("t3", .19), ("chrono", .35), ("column", .215)) for d in (-.03, .004, .03) for p in circle(q + d, 40, *AT[k])])])
    for x, y in main_screws: sunk_screw("bridge", x, y, SPAN[1] - .030)
    jewel("bridge", 0, 0, SPAN[1] - .006)
    # ---------- three fingers for the train ----------
    fingers = join_f(.10, stroke([polar((0, 0), 1.335, a) + (.125,) for a in range(170, 264, 6)], 0),
                     stroke([(-1.26, -.02, .11), (-1.02, .04, .080), AT["second"] + (.098,)]), stroke([(-1.10, -.70, .12), (-.86, -.48, .078), AT["third"] + (.098,)]), stroke([(-.52, -1.18, .12), (-.36, -.84, .076), AT["fourth"] + (.098,)]))
    put("train_bridge", [shape("tb", fingers, *SPAN, "bridge", .016, [(x, y, .066) for x, y in span_screws] + [spot(k, .062) for k in ("second", "third", "fourth")], step=.06)])
    for x, y in span_screws: sunk_screw("train_bridge", x, y, SPAN[1] - .030)
    for k in ("second", "third", "fourth"):
        jewel("train_bridge", *AT[k], SPAN[1] - .006)
        for i in range(3) if k != "fourth" else (): sunk_screw("train_bridge", *polar(AT[k], .079, 120 * i + 40), SPAN[1] - .004, .26)
    # ---------- cocks ----------
    finger = stroke([(.03, -1.29, .075), (.03, -1.20, .085), (.075, -.95, .050), AT["escape"] + (.072,)])
    put("escape_cock", [shape("ec", finger, *SPAN, "bridge", .013, [(.03, -1.27, .062), spot("escape", .054)], h=.008, step=.05)])
    sunk_screw("escape_cock", .03, -1.27, SPAN[1] - .030, .94); jewel("escape_cock", *AT["escape"], SPAN[1] - .006, .86)
    F = AT["fork"]; hold = stroke([(.375, -.40, .052), (.375, -.47, .040), (.355, -.62, .026), F + (.040,)])
    put("fork_cock", [shape("fc", hold, -.206, -.194, "steel_polished", .004, [(.375, -.41, .034), (*F, .030)], h=.006), slab("ff", [circle(.050, 32, .375, -.41), circle(.024, 20, .375, -.41)], DECK, -.206, "steel_polished", .003)])
    sunk_screw("fork_cock", .375, -.41, -.207, .52); jewel("fork_cock", *F, -.199, .48)

    A = AT["balance"]; foot = [(1.205, -.705), (1.130, -.895)]
    arm = join_f(.05, stroke([(1.215, -.70, .082), (1.205, -.81, .092), (1.115, -.915, .080)]), stroke([(1.17, -.80, .10), (.98, -.765, .072), (.80, -.765, .058), A + (.092,)]))
    step_f = stroke([(1.215, -.70, .076), (1.205, -.82, .080), (1.110, -.925, .064)])
    obs = [shape("bc", arm, *COCK, "bridge", .016, [(x, y, .060) for x, y in foot] + [(*A, .062)], (.4, -1.15, 1.45, -.5), .008, step=.05), shape("bf", step_f, DECK, COCK[0] + .001, "plate", .004, h=.010)]
    obs.append(at(turned([(-.133, .011), (-.108, .011), (-.108, .026), (-.098, .026)], "gold_part", 20), *polar(A, .215, 4)))  # stud
    put("balance_cock", obs)
    for x, y in foot: sunk_screw("balance_cock", x, y, COCK[1] - .030, .9)
    index = join_f(.012, lambda x, y: np.abs(np.hypot(x, y) - .088) - .012, stroke([(.088, 0, .012), (.16, .004, .009), (.235, 0, .005)]), stroke([(-.088, 0, .010), (-.150, 0, .008)]))
    reg = [at(shape("ix", index, 0, .012, "steel_polished", .004, box=(-.18, -.13, .26, .13), h=.004), *A, COCK[1], radians(48))]
    neck = stroke([(1.085, -.700, .026), (1.00, -.668, .013), (.90, -.640, .010), (.80, -.645, .010), (.745, -.690, .009), (.770, -.735, .008), (.800, -.722, .006)])
    reg.append(shape("nk", neck, COCK[1], COCK[1] + .011, "steel_polished", .004, h=.004))
    put("regulator", reg); jewel("regulator", *A, COCK[1] + .010, 1.05); sunk_screw("regulator", 1.085, -.700, COCK[1] + .006, .40)

    # ---------- winding: ratchet, crown wheel, three transmission wheels, click ----------
    r = MW * 48 / 2
    project(8, "ratchet", [slab("w", [teeth(48, r, MW, add=.9)], -.016, .016, "snail", .006, .004), revolve("sink", [(.118, .0155, "steel_polished"), (.118, .018, "steel_polished"), (.100, .018, "steel_polished"), (.090, .020, "steel_polished"), (.0001, .020, "steel_polished")], n=60, r=.002)], AT["ratchet"], UPPER, r + .02, .352, .0166)
    sunk_screw("ratchet", *AT["ratchet"], UPPER + .012, 1.25); screws[-1]["spin"] = 8
    r = MW * 26 / 2
    beads = [revolve("bead", [(.0055, 0, "gold_part"), (.0045, .003, "gold_part"), (.0001, .0048, "gold_part")], n=8, r=0, loc=(.106 * cos(tau * i / 44), .106 * sin(tau * i / 44), .0165)) for i in range(44)]
    project(2, "crown", [slab("w", [teeth(26, r, MW, add=.9)], -.017, .017, "gold_snail", .006, .004),
        revolve("lip", [(.186, .0165, "gold_part"), (.184, .020, "gold_part"), (.180, .020, "gold_part"), (.178, .0165, "gold_part")], n=72, r=.001),
        revolve("core", [(.092, .0165, "steel_polished"), (.092, .021, "steel_polished"), (.074, .021, "steel_polished"), (.068, .0185, "steel_polished"), (.0001, .0185, "steel_polished")], n=48, r=.002)] + beads, AT["crown"], UPPER, r + .02, .176, .0176)
    for s in (-1, 1): sunk_screw("crown", *polar(AT["crown"], .034 * s, 30), UPPER + .008, .44); screws[-1]["spin"] = 2
    for k in ("t1", "t2", "t3"):
        r = MW * TEETH[k] / 2; u = unit(k); g = group(k, (*AT[k], UPPER), u)
        H.join(k + "_mesh", [slab("w", [teeth(TEETH[k], r, MW, add=.9)] + (ring_holes(6, .098, .024) if k != "t1" else []), -.012, .012, "steel_polished" if k == "t2" else "snail", .004, .003), turned([(.012, .056), (.018, .056), (.018, .050)], n=36)], g)
        sunk_screw(k, *AT[k], UPPER + .012, .66, "steel")
    click = stroke([(-.965, 1.015, .042), (-.90, .985, .034), (-.845, .950, .018), (-.808, .926, .006)])
    u = unit("click"); g = group("click", (-.965, 1.015, UPPER), u)
    o = H.join("click_mesh", [shape("ck", click, -.012, .012, "steel_polished", .005, h=.004)], g); o.data.transform(Matrix.Translation((.965, -1.015, 0)))
    sunk_screw("click", -.965, 1.015, UPPER + .010, .52)
    bow = stroke([(-.50, 1.285, .030), (-.58, 1.275, .012), (-.72, 1.225, .007), (-.84, 1.135, .006), (-.895, 1.035, .006)])
    put("click_spring", [shape("cs", bow, UPPER - .012, UPPER + .008, "steel_polished", .003, h=.004)]); sunk_screw("click_spring", -.50, 1.285, UPPER + .006, .44)

    # ---------- chronograph ----------
    r = .34; heart = join_f(.03, stroke([(0, 0, .040), (.022, .030, .036)], 0), stroke([(0, 0, .040), (.022, -.030, .036)], 0), stroke([(0, 0, .030), (-.062, 0, .012)], 0))
    project(6, "chrono", [slab("w", [teeth(120, r, MC, tip=3)] + spokes(.075, .272, 6, .0085, bend=.95, taper=.2) + [circle(.012, 16)], -.009, .009, "brass", .0035, .002), shape("heart", heart, .009, .019, "steel_polished", .0025, h=.003),
        turned([(-.040, .010), (-.022, .010), (-.022, .030), (.0, .030)]), turned([(.019, .017), (.026, .017), (.026, .009), (.048, .009)])], AT["chrono"], UPPER, r + .02, .331, .0096)
    for k, win in (("driver", spokes(.036, .100, 4, .009)), ("coupling", spokes(.034, .084, 3, .009))):
        r = MC * TEETH[k] / 2; u = unit(k); g = group(k, (*AT[k], UPPER), u)
        H.join(k + "_mesh", [slab("w", [teeth(TEETH[k], r, MC, tip=3)] + win, -.008, .008, "brass" if k == "driver" else "rhodium", .003, .002), turned([(-.018, .020), (.010, .020), (.010, .012), (.016, .012)], n=20)], g)
    v = join_f(.05, stroke([V_FEET[0] + (.066,), (-.24, .150, .036), (-.10, .055, .034), (0, 0, .070)]), stroke([V_FEET[1] + (.066,), (.24, .150, .036), (.10, .055, .034), (0, 0, .070)]))
    obs = [shape("v", v, *VAULT, "bridge", .012, [(x, y, .044) for x, y in V_FEET] + [(0, 0, .046)], (-.52, -.12, .52, .38), .006, step=.05)]
    obs += [slab("vf", [circle(.054, 32, x, y), circle(.022, 16, x, y)], SPAN[1], VAULT[0], "steel_polished", .003) for x, y in V_FEET]
    put("chrono_bridge", obs)
    for x, y in V_FEET: sunk_screw("chrono_bridge", x, y, VAULT[1] - .020, .66)
    jewel("chrono_bridge", 0, 0, VAULT[1] - .005, .72)

    saw = [(q * cos(tau * (i + a) / 18), q * sin(tau * (i + a) / 18)) for i in range(18) for a, q in ((0, .188), (.35, .196), (.70, .206), (.93, .212), (.985, .210))]
    obs = [slab("base", [saw], -.017, -.003, "snail", .004, .002), turned([(-.003, .060), (.006, .060), (.006, .052)], n=40)]
    for i in range(6):
        a0, a1 = tau * (i - .27) / 6, tau * (i + .27) / 6; arc = lambda q, s: [(q * cos(a0 + (a1 - a0) * t / 6), q * sin(a0 + (a1 - a0) * t / 6)) for t in (range(7) if s else range(6, -1, -1))]
        obs.append(slab("pillar", [arc(.124, 1) + arc(.074, 0)], -.004, .046, "steel_polished", .005, .001))
    project(4, "column", obs, C, UPPER, .225, .184, -.0024); sunk_screw("column", *C, UPPER + .004, .92); screws[-1]["spin"] = 4

    K = AT["coupling"]; lift = UPPER + .012
    long = stroke([K + (.040,), (.12, -.470, .024), (.27, -.405, .026), (.42, -.330, .044), (.58, -.300, .026), (.76, -.345, .020), (.88, -.375, .016), (.955, -.365, .007)])
    u = unit("coupling_lever"); g = group("coupling_lever", (.42, -.330, 0), u)
    o = H.join("coupling_lever_mesh", [shape("cl", long, lift, lift + .020, "steel_brushed_part", .006, [(*K, .026)], h=.005)], g); o.data.transform(Matrix.Translation((-.42, .330, 0)))
    sunk_screw("coupling_lever", .42, -.330, lift + .017, .56); jewel("coupling_lever", *K, lift + .017, .42)
    put("lever_post", [turned([(SPAN[1], .034), (lift, .034)], loc=(.42, -.330, 0)), turned([(SPAN[1], .040), (UPPER, .040)], loc=(.63, -.165, 0))])
    brake = stroke([(.356, -.040, .012), (.40, -.080, .020), (.50, -.120, .020), (.63, -.165, .042), (.78, -.190, .024), (.90, -.235, .015), (.985, -.300, .006)])
    u = unit("brake"); g = group("brake", (.63, -.165, 0), u)
    o = H.join("brake_mesh", [shape("bk", brake, UPPER, UPPER + .020, "steel_brushed_part", .006, h=.005)], g); o.data.transform(Matrix.Translation((-.63, .165, 0)))
    sunk_screw("brake", .63, -.165, UPPER + .017, .54)
    push = stroke([(1.415, -.165, .020), (1.375, -.170, .026), (1.33, -.140, .034), (1.25, -.120, .016), (1.17, -.130, .012), (1.12, -.146, .005)])
    wire = stroke([(.84, -.128, .024), (.78, -.118, .010), (.70, -.085, .006), (.60, -.026, .0055), (.50, -.016, .0055), (.445, -.040, .0055)])
    put("levers", [shape("pu", push, UPPER - .012, UPPER + .010, "steel_brushed_part", .006, h=.005), shape("wi", wire, UPPER - .012, UPPER + .004, "steel_polished", .003, h=.004)])
    sunk_screw("levers", 1.33, -.140, UPPER + .007, .50); sunk_screw("levers", .84, -.128, UPPER + .002, .36)

    # ---------- keyless works: stem, winding pinion, sliding pinion, levers ----------
    def along(o, x, z=-.10): o.data.transform(Matrix.Translation((x, 0, z)) @ Matrix.Rotation(pi / 2, 4, "Y")); return o
    stem = along(turned([(0, .012), (.06, .012), (.06, .024), (.40, .024), (.40, .034), (.46, .034), (.46, .020), (.50, .020), (.50, .034), (.60, .034)] + [(.60 + .012 * i + d, q) for i in range(16) for d, q in ((0, .030), (.006, .023))], n=20, r=.0015), .74)
    slide = [along(slab("sp", [teeth(14, .052, .0074, tip=3)], 0, .040, "steel_polished", .004, .004), .985), along(turned([(0, .044), (.022, .044), (.022, .056), (.034, .056)], n=28), 1.025), along(slab("sp", [teeth(14, .052, .0074, tip=3)], 0, .022, "steel_polished", .003, .003), 1.058)]
    wind = [along(slab("wp", [teeth(16, .045, .0056, tip=3)], 0, .060, "steel_polished", .006, .006), .82), along(turned([(0, .042), (.028, .042), (.028, .038)], n=28), .88)]
    lever = lambda n, p, z: shape(n, stroke(p), z, z + .022, "steel_brushed_part", .006, h=.006)
    yoke = lever("yk", [(1.036, .040, .010), (1.04, .10, .018), (1.08, .20, .024), (1.06, .33, .036), (.98, .42, .016), (.92, .52, .008)], -.186)
    sett = lever("sl", [(1.22, .030, .012), (1.235, .10, .024), (1.30, .20, .040), (1.245, .31, .020), (1.16, .37, .010)], -.186)
    setw = [slab("sw", [teeth(18, .099, .011)] + ring_holes(5, .058, .016) + [circle(.016, 16)], -.012, .012, "brass", .004, .003, loc=(.98, -.175, -.205)), turned([(DECK, .024), (-.190, .024)], loc=(.98, -.175, 0))]
    put("keyless", [stem] + slide + wind + [yoke, sett] + setw)
    sunk_screw("keyless", 1.06, .33, -.168, .48); sunk_screw("keyless", 1.30, .20, -.168, .52)

    # ---------- rotor ----------
    u = unit("rotor"); g = group("rotor", (0, 0, -.44), u)
    R, X = (lambda x, y: np.hypot(x, y)), .10
    half = lambda x, y: y - X
    mass = both_f(.04, lambda x, y: np.abs(R(x, y) - 1.305) - .165, half)
    slots = [stroke([polar((0, 0), .93, a + q) + (.034,) for q in range(-20, 21, 5)], 0) for a in (-145, -90, -35)] + [stroke([polar((0, 0), .55, a + q) + (.026,) for q in range(-24, 25, 6)], 0) for a in (-125, -55)]
    web = cut_f(join_f(.08, disc((0, 0), .30), both_f(.04, lambda x, y: R(x, y) - 1.18, half)), .02, *slots)
    obs = [shape("mass", mass, -.030, .032, "rotor", .014, [(*polar((0, 0), 1.16 + .03, a), .012) for a in ()], step=.08), shape("web", web, -.012, .008, "rotor_web", .006, [(0, 0, .205)], step=.08),
           revolve("race", [(.205, -.020, "gold_part"), (.205, .018, "gold_part"), (.172, .018, "gold_part"), (.160, .008, "gold_part"), (.160, -.020, "gold_part"), (.205, -.020, "gold_part")], n=64, r=.003),
           revolve("inner", [(.0001, -.020, "steel_polished"), (.108, -.020, "steel_polished"), (.108, .008, "steel_polished"), (.098, .018, "steel_polished"), (.0001, .018, "steel_polished")], n=56, r=.003)]
    for i in range(9): obs.append(turned([(-.022, .004), (-.016, .017), (0, .024), (.016, .017), (.022, .004)], "ruby", 14, 0, (.134 * cos(tau * i / 9), .134 * sin(tau * i / 9), -.002)))
    H.join("rotor_mesh", obs, g)
    for i in range(3): sunk_screw("rotor", *polar((0, 0), .058, 120 * i), -.44 + .010, .44)

    # ---------- automatic winding: the rotor turns two reversers, and they turn a reduction wheel ----------
    u = unit("winding")
    for k, z, win, mat in (("auto0", 36, spokes(.070, .175, 5, .013, bend=-.5), "rhodium"), ("auto1", 32, ring_holes(6, .105, .030), "violet"), ("auto2", 32, ring_holes(6, .105, .030), "violet"), ("auto3", 32, spokes(.055, .148, 4, .013), "brass")):
        r = MA * z / 2; g = group(k, (*AT[k], LOW), u); obs = [slab("w", [teeth(z, r, MA)] + win, -.012, .012, mat, .005, .003), arbor(SUNK - LOW + .01, SPAN[0] + .02 - LOW, .020, .010), turned([(.012, .052), (.018, .052), (.018, .044)], n=36)]
        if mat == "violet":  # the clicks of a reverser: a small steel star above the coloured wheel
            star = lambda x, y: np.hypot(x, y) - (.085 + .026 * np.cos(3 * np.arctan2(y, x)))
            obs.append(shape("star", star, .020, .032, "steel_polished", .004, box=(-.14, -.14, .14, .14), h=.004))
        H.join(k + "_mesh", obs, g)

    # ---------- shared small parts: one drawing each ----------
    side = [(.060 * cos(t), .060 * sin(t)) for t in [radians(7) + i * radians(166) / 14 for i in range(15)]]
    halves = []
    for s in (0, pi): halves.append(at(slab("sc", [side], .016, .034, "blued", .005, .0005), rz=s))
    thread = [(.0001, -.135)] + [(q, -.130 + .010 * i + d) for i in range(9) for d, q in ((0, .022), (.005, .028))] + [(.024, -.038), (.024, -.002), (.060, 0), (.060, .016), (.0001, .016)]
    H.join("proto_screw", halves + [revolve("sh", [(q, z, "blued") for q, z in thread], n=20, r=0)], None)
    H.join("proto_jewel", [revolve("ch", [(.034, -.040, "gold_part"), (.0605, -.040, "gold_part"), (.0605, .002, "gold_part"), (.057, .006, "gold_part"), (.050, .006, "gold_part"), (.041, -.004, "gold_part"), (.036, -.006, "gold_part")], n=36, r=.0015),
                           revolve("rb", [(.0385, -.040, "ruby"), (.0385, -.008, "ruby"), (.033, .000, "ruby"), (.026, .002, "ruby"), (.016, -.005, "ruby"), (.010, -.014, "ruby"), (.0085, -.036, "ruby")], n=32, r=.002)], None)
    for n in ("proto_screw", "proto_jewel"): bpy.data.objects[n].parent = move
    flat = {k: [round(v[0], 6), round(v[1], 6)] for k, v in AT.items()}
    return dict(projects=info, at=flat, teeth=TEETH, line=radians(LINE), units=units, screws=screws, jewels=jewels)
