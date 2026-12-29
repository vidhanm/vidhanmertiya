"""Draws the eight frames of the caseback animation: four steps, then the wrist comes up.
Run:  python3 watch/model/figure.py <out.png>     (one row, 8 frames, 256 px each)"""
import sys, zlib, struct
import numpy as np
N, S = 8, 256
yy, xx = np.mgrid[0:S * 3, 0:S * 3].astype(float)
X = (xx / (S * 3) - .5) * 2.5; Y = -(yy / (S * 3) - .5) * 2.5

def cap(a, b, ra, rb):
    a, b = np.array(a, float), np.array(b, float); d = b - a
    t = np.clip(((X - a[0]) * d[0] + (Y - a[1]) * d[1]) / (d @ d + 1e-9), 0, 1)
    return np.hypot(X - a[0] - t * d[0], Y - a[1] - t * d[1]) - (ra + (rb - ra) * t)

def smin(a, b, k):
    h = np.clip(.5 + .5 * (b - a) / k, 0, 1); return b * (1 - h) + a * h - k * h * (1 - h)

pol = lambda o, ang, l: (o[0] + l * np.sin(ang), o[1] - l * np.cos(ang))

def figure(hipL, kneeL, hipR, kneeR, armF, elbF, armB, elbB, lean=.05, nod=0., bob=0.):
    hip = (0, -.02 + bob); neck = (hip[0] + .60 * np.sin(lean), hip[1] + .60 * np.cos(lean))
    parts = []
    for h, k in ((hipL, kneeL), (hipR, kneeR)):
        kn = pol(hip, h, .46); an = pol(kn, h - k, .47); toe = pol(an, h - k + 1.35, .17)
        leg = smin(cap(hip, kn, .128, .095), cap(kn, an, .095, .066), .03)
        parts.append(smin(leg, cap(an, toe, .046, .030), .03))
    torso = smin(cap(hip, neck, .118, .128), cap((neck[0] - .02, neck[1] - .10), (neck[0] + .03, neck[1] - .24), .150, .140), .08)
    torso = smin(torso, cap((hip[0] - .02, hip[1] + .06), (hip[0] - .035, hip[1] - .13), .125, .128), .05)
    head = (neck[0] + .055 + .05 * nod, neck[1] + .285 - .03 * nod)
    skull = smin(cap((head[0] - .025, head[1] + .035), (head[0] + .02, head[1] + .02), .108, .098), cap((head[0] + .015, head[1] - .02), (head[0] + .055 + .02 * nod, head[1] - .085 - .02 * nod), .072, .048), .04)
    skull = smin(skull, cap((head[0] - .075, head[1] + .05), (head[0] + .045, head[1] + .105), .072, .048), .03)
    nose = cap((head[0] + .10, head[1] - .005 - .04 * nod), (head[0] + .128, head[1] - .032 - .05 * nod), .016, .012)
    skull = smin(smin(skull, nose, .02), cap((neck[0], neck[1] + .02), (head[0] - .01, head[1] - .06), .062, .058), .03)
    parts += [torso, skull]
    sh = (neck[0] - .01, neck[1] - .055); hand = None
    for a, e in ((armB, elbB), (armF, elbF)):
        el = pol(sh, a, .33); ha = pol(el, a + e, .30)
        parts.append(smin(smin(cap(sh, el, .082, .060), cap(el, ha, .058, .042), .02), cap(ha, pol(ha, a + e, .07), .046, .036), .02)); hand = pol(el, a + e, .24)
    return np.min(np.stack(parts), 0), hand

W = [dict(hipL=.50, kneeL=.10, hipR=-.42, kneeR=.28, armF=-.42, elbF=.30, armB=.40, elbB=.45, bob=-.035),
     dict(hipL=.20, kneeL=.08, hipR=.10, kneeR=1.00, armF=-.12, elbF=.28, armB=.12, elbB=.35, bob=.012),
     dict(hipL=-.42, kneeL=.28, hipR=.50, kneeR=.10, armF=.40, elbF=.45, armB=-.42, elbB=.30, bob=-.035),
     dict(hipL=.10, kneeL=1.00, hipR=.20, kneeR=.08, armF=.10, elbF=.35, armB=-.12, elbB=.28, bob=.012),
     dict(hipL=.10, kneeL=.05, hipR=-.12, kneeR=.05, armF=.25, elbF=1.10, armB=-.05, elbB=.2, nod=.2),
     dict(hipL=.10, kneeL=.05, hipR=-.12, kneeR=.05, armF=.55, elbF=1.75, armB=-.05, elbB=.2, nod=.7),
     dict(hipL=.10, kneeL=.05, hipR=-.12, kneeR=.05, armF=.62, elbF=1.92, armB=-.05, elbB=.2, nod=1.),
     dict(hipL=.10, kneeL=.05, hipR=-.12, kneeR=.05, armF=.62, elbF=1.92, armB=-.05, elbB=.2, nod=1.)]
row = []
for i, w in enumerate(W):
    d, hand = figure(**w); px = 2.5 / (S * 3)
    ink = np.clip(.5 - d / px / 2, 0, 1)
    spark = np.zeros_like(ink)
    if i >= 6:
        r = np.hypot(X - hand[0], Y - hand[1]); spark = np.clip((.052 if i == 6 else .085) / (r + .03) - .55, 0, 1)
        cross = np.maximum(np.exp(-np.abs(X - hand[0]) * 70) * np.exp(-np.abs(Y - hand[1]) * 9), np.exp(-np.abs(Y - hand[1]) * 70) * np.exp(-np.abs(X - hand[0]) * 9))
        if i == 7: spark = np.maximum(spark, cross)
    im = np.stack([1 - ink, spark, np.zeros_like(ink)], -1)
    row.append(im.reshape(S, 3, S, 3, 3).mean((1, 3)))
img = (np.concatenate(row, 1) * 255 + .5).astype(np.uint8); h, w, _ = img.shape
raw = b"".join(b"\0" + img[y].tobytes() for y in range(h))
ch = lambda t, d: struct.pack(">I", len(d)) + t + d + struct.pack(">I", zlib.crc32(t + d))
open(sys.argv[1], "wb").write(b"\x89PNG\r\n\x1a\n" + ch(b"IHDR", struct.pack(">IIBBBBB", w, h, 8, 2, 0, 0, 0)) + ch(b"IDAT", zlib.compress(raw, 9)) + ch(b"IEND", b""))
