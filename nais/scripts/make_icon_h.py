"""Naive logo H: the i in Naïs with a party-popper burst: swooping tapered streamers with curled tips, confetti and sparkles. Run: python3 nais/scripts/make_icon_h.py"""
import math, os, sys
import cairocffi as c
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from make_icon_e import base, dot, spark, H, PINK, GREEN, SKY, LILAC, WHITE, root
from make_icon_f import stem
from make_icon_g import dots

def bez(p0, p1, p2, p3, n=40):
    out = []
    for k in range(n+1):
        t = k/n; u = 1-t
        out.append((u**3*p0[0]+3*u*u*t*p1[0]+3*u*t*t*p2[0]+t**3*p3[0], u**3*p0[1]+3*u*u*t*p1[1]+3*u*t*t*p2[1]+t**3*p3[1]))
    return out

def streamer(x, S, p0, p1, p2, p3, col, w=.034, dirn=1, r=.035, turns=1.1, taper=.55):
    P = [(a*S, b*S) for a, b in (p0, p1, p2, p3)]
    pts = bez(*P)
    tx, ty = P[3][0]-P[2][0], P[3][1]-P[2][1]; L = math.hypot(tx, ty); tx, ty = tx/L, ty/L
    nx, ny = -ty*dirn, tx*dirn; R = r*S
    cx, cy = P[3][0]+nx*R, P[3][1]+ny*R; a0 = math.atan2(P[3][1]-cy, P[3][0]-cx)
    for k in range(1, 41):
        a = a0 + dirn*k/40*turns*2*math.pi; rr = R*(1-k/40*.65)
        pts.append((cx+math.cos(a)*rr, cy+math.sin(a)*rr))
    x.set_line_cap(c.LINE_CAP_ROUND); x.set_line_join(c.LINE_JOIN_ROUND)
    n = len(pts)
    for layer, (scale, colr, al) in enumerate(((1, col, 1), (.26, WHITE, .5))):
        x.set_source_rgba(*H(colr), al)
        for k in range(n-1):
            t = k/(n-1); x.set_line_width(S*w*scale*(1-taper*t)); x.move_to(*pts[k]); x.line_to(*pts[k+1]); x.stroke()

def chip(x, S, px, py, w, h, ang, col, a=1):
    x.save(); x.translate(px*S, py*S); x.rotate(ang); x.set_source_rgba(*H(col), a); x.rectangle(-w*S/2, -h*S/2, w*S, h*S); x.fill(); x.restore()

def H1(S, rd):   # fan of five streamers + confetti
    s, x = base(S, rd); stem(x, S, y1=.56); dots(x, S, .41)
    streamer(x, S, (.44, .34), (.36, .26), (.30, .18), (.22, .15), PINK, dirn=-1)
    streamer(x, S, (.47, .32), (.44, .22), (.40, .14), (.37, .06), SKY, dirn=-1, w=.03)
    streamer(x, S, (.53, .32), (.56, .20), (.64, .14), (.64, .06), LILAC, dirn=1, w=.03)
    streamer(x, S, (.58, .34), (.66, .26), (.72, .19), (.80, .16), PINK, dirn=1)
    streamer(x, S, (.64, .40), (.72, .36), (.80, .36), (.86, .31), SKY, dirn=1, w=.026, r=.025)
    streamer(x, S, (.36, .40), (.28, .36), (.20, .36), (.14, .31), LILAC, dirn=-1, w=.026, r=.025)
    chip(x, S, .30, .28, .03, .014, .6, GREEN); chip(x, S, .70, .27, .03, .014, -.5, PINK); chip(x, S, .50, .14, .028, .013, .3, WHITE, .9)
    dot(x, S, .20, .26, .011, WHITE, .9); dot(x, S, .82, .26, .011, LILAC); dot(x, S, .50, .24, .009, SKY)
    spark(x, S, .50, .07, .03); spark(x, S, .12, .20, .02); spark(x, S, .88, .20, .02)
    return s
def H2(S, rd):   # three big glossy streamers, like the reference
    s, x = base(S, rd); stem(x, S, y1=.56); dots(x, S, .41)
    streamer(x, S, (.43, .34), (.30, .28), (.22, .16), (.30, .08), PINK, w=.05, dirn=1, r=.045, turns=1.2)
    streamer(x, S, (.50, .31), (.46, .20), (.54, .12), (.52, .05), SKY, w=.045, dirn=1, r=.04)
    streamer(x, S, (.57, .34), (.70, .28), (.78, .16), (.70, .08), LILAC, w=.05, dirn=-1, r=.045, turns=1.2)
    chip(x, S, .20, .34, .035, .016, .8, GREEN); chip(x, S, .82, .34, .035, .016, -.7, PINK); chip(x, S, .38, .10, .03, .014, -.4, WHITE, .9)
    dot(x, S, .16, .24, .013, SKY); dot(x, S, .86, .24, .013, WHITE, .9); dot(x, S, .62, .10, .011, PINK)
    spark(x, S, .12, .12, .03); spark(x, S, .88, .12, .03); spark(x, S, .50, .22, .02)
    return s
def H3(S, rd):   # burst straight up and out from the dots, more confetti
    s, x = base(S, rd); stem(x, S, y1=.56); dots(x, S, .41)
    streamer(x, S, (.40, .36), (.30, .30), (.20, .26), (.14, .17), SKY, w=.03, dirn=-1, r=.03)
    streamer(x, S, (.45, .33), (.36, .22), (.30, .12), (.34, .05), PINK, w=.034, dirn=1, r=.03)
    streamer(x, S, (.55, .33), (.64, .22), (.70, .12), (.66, .05), LILAC, w=.034, dirn=-1, r=.03)
    streamer(x, S, (.60, .36), (.70, .30), (.80, .26), (.86, .17), GREEN, w=.03, dirn=1, r=.03)
    for px, py, w_, h_, a_, col in ((.26, .22, .03, .014, .5, PINK), (.74, .21, .03, .014, -.4, SKY), (.50, .16, .03, .014, .9, GREEN), (.20, .36, .028, .013, -.5, LILAC), (.80, .36, .028, .013, .4, WHITE), (.42, .10, .026, .012, .2, WHITE)): chip(x, S, px, py, w_, h_, a_, col)
    for px, py, r_, col in ((.18, .28, .011, WHITE), (.82, .28, .011, PINK), (.58, .10, .01, SKY), (.30, .08, .01, GREEN), (.70, .14, .009, WHITE), (.50, .26, .009, LILAC)): dot(x, S, px, py, r_, col)
    spark(x, S, .50, .08, .034); spark(x, S, .13, .12, .022); spark(x, S, .88, .10, .022)
    return s
if __name__ == "__main__":
    for k, f in {"H1": H1, "H2": H2, "H3": H3}.items():
        f(1024, False).write_to_png(os.path.join(root, "icons", f"AppIcon-{k}.png")); f(512, True).write_to_png(os.path.join(root, "icons", f"AppIcon-{k}-preview.png"))
