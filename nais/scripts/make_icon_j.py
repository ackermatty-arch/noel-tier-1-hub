"""Naive logo J: smaller overlapping balloons on a thin candle, with a flowing confetti spray above (wide ribbons, triangles, stars, strips). Run: python3 nais/scripts/make_icon_j.py"""
import math, os, sys
import cairocffi as c
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from make_icon_e import base, dot, H, PINK, GREEN, SKY, LILAC, WHITE, root
from make_icon_f import stem
from make_icon_h import chip, bez

def flat(x, S, p0, p1, p2, p3, col, w=.03):
    """a flat ribbon: filled shape, thickest in the middle, pointed ends"""
    P = [(a*S, b*S) for a, b in (p0, p1, p2, p3)]; pts = bez(*P, n=50); L, R = [], []
    for k, (px, py) in enumerate(pts):
        a, b = pts[max(k-1, 0)], pts[min(k+1, len(pts)-1)]; tx, ty = b[0]-a[0], b[1]-a[1]; d = math.hypot(tx, ty) or 1; nx, ny = -ty/d, tx/d
        t = k/(len(pts)-1); hw = S*w*(.12+.88*math.sin(math.pi*t)**.8)/2
        L.append((px+nx*hw, py+ny*hw)); R.append((px-nx*hw, py-ny*hw))
    x.set_source_rgb(*H(col)); x.move_to(*L[0]); [x.line_to(*q) for q in L[1:]]; [x.line_to(*q) for q in reversed(R)]; x.close_path(); x.fill()

def tri(x, S, px, py, r, ang, col):
    x.save(); x.translate(px*S, py*S); x.rotate(ang); x.set_source_rgb(*H(col)); x.move_to(0, -r*S); x.line_to(r*S*.8, r*S*.7); x.line_to(-r*S*.8, r*S*.7); x.close_path(); x.fill(); x.restore()
def star(x, S, px, py, r, ang, col):
    x.save(); x.translate(px*S, py*S); x.rotate(ang); x.set_source_rgb(*H(col))
    for k in range(10):
        a = -math.pi/2 + k*math.pi/5; rr = r*S*(1 if k % 2 == 0 else .45); (x.move_to if k == 0 else x.line_to)(math.cos(a)*rr, math.sin(a)*rr)
    x.close_path(); x.fill(); x.restore()

def balloons(x, S, back, front, cy=.43, rx=.068, ry=.083, gap=.036):
    for bx, col, edge in ((.5-gap, back, None), (.5+gap, front, "#3A2160")):
        x.save(); x.translate(bx*S, cy*S); x.scale(rx*S, ry*S); x.arc(0, 0, 1, 0, 7); x.restore()
        x.set_source_rgb(*H(col))
        if edge: x.fill_preserve(); x.set_source_rgba(*H(edge), .9); x.set_line_width(S*.007); x.stroke()
        else: x.fill()
        kx, ky = bx*S, (cy+ry)*S; x.set_source_rgb(*H(col)); x.move_to(kx, ky-S*.003); x.line_to(kx-S*.01, ky+S*.018); x.line_to(kx+S*.01, ky+S*.018); x.close_path(); x.fill()
        x.set_source_rgba(1, 1, 1, .35); x.save(); x.translate((bx-rx*.38)*S, (cy-ry*.38)*S); x.scale(.45, 1); x.rotate(.3); x.arc(0, 0, S*.013, 0, 7); x.restore(); x.fill()
    x.set_source_rgba(1, 1, 1, .7); x.set_line_width(S*.005); x.set_line_cap(c.LINE_CAP_ROUND)
    for bx, sd in ((.5-gap, -1), (.5+gap, 1)):
        x.move_to(bx*S, (cy+ry+.018)*S); x.curve_to((bx+sd*.015)*S, (cy+ry+.045)*S, (bx-sd*.015)*S, (cy+ry+.06)*S, (.5+sd*.012)*S, .60*S); x.stroke()

def J1(S, rd):   # three flowing ribbons over a spray of confetti
    s, x = base(S, rd); stem(x, S, y1=.60, y2=.90, w=.07); balloons(x, S, PINK, GREEN)
    flat(x, S, (.30, .34), (.18, .24), (.36, .20), (.26, .06), SKY, w=.036)
    flat(x, S, (.52, .32), (.42, .22), (.60, .14), (.50, .04), PINK, w=.036)
    flat(x, S, (.72, .34), (.62, .22), (.84, .18), (.74, .06), LILAC, w=.036)
    for px, py, r, a, col in ((.20, .34, .018, .3, WHITE), (.40, .12, .018, -.4, GREEN), (.62, .07, .018, .5, WHITE), (.84, .30, .02, -.2, PINK), (.30, .15, .016, 1, LILAC)): tri(x, S, px, py, r, a, col)
    for px, py, r, a, col in ((.13, .16, .024, .2, WHITE), (.86, .12, .024, -.2, GREEN), (.62, .28, .02, .3, SKY), (.40, .30, .018, 0, PINK)): star(x, S, px, py, r, a, col)
    for px, py, a, col in ((.35, .06, .6, PINK), (.58, .24, -.7, WHITE), (.22, .26, .9, GREEN), (.78, .22, -.5, SKY), (.46, .16, .4, LILAC), (.90, .26, .8, WHITE)): chip(x, S, px, py, .024, .010, a, col)
    return s
def J2(S, rd):   # fewer, bigger pieces
    s, x = base(S, rd); stem(x, S, y1=.60, y2=.90, w=.07); balloons(x, S, PINK, GREEN)
    flat(x, S, (.28, .36), (.16, .26), (.38, .18), (.24, .05), PINK, w=.045)
    flat(x, S, (.72, .36), (.84, .26), (.62, .18), (.76, .05), SKY, w=.045)
    star(x, S, .50, .16, .035, 0, WHITE); star(x, S, .38, .08, .02, .3, LILAC); star(x, S, .62, .26, .022, -.2, GREEN)
    tri(x, S, .14, .20, .02, .3, GREEN); tri(x, S, .88, .20, .02, -.3, PINK); tri(x, S, .50, .06, .016, .2, SKY)
    for px, py, a, col in ((.40, .28, .6, WHITE), (.60, .10, -.6, PINK), (.30, .14, 1, SKY), (.70, .16, .3, LILAC)): chip(x, S, px, py, .026, .011, a, col)
    return s
def J3(S, rd):   # dense small confetti, thin ribbons
    s, x = base(S, rd); stem(x, S, y1=.60, y2=.90, w=.07); balloons(x, S, PINK, GREEN, rx=.062, ry=.077)
    flat(x, S, (.34, .34), (.24, .26), (.42, .18), (.32, .08), LILAC, w=.026)
    flat(x, S, (.66, .34), (.58, .24), (.76, .16), (.68, .06), SKY, w=.026)
    import random; rnd = random.Random(4); cols = [WHITE, PINK, SKY, LILAC, GREEN]
    for n in range(26):
        px, py = .14+rnd.random()*.72, .05+rnd.random()*.27
        if abs(px-.5) < .02: continue
        k = n % 4; col = cols[n % 5]
        if k == 0: chip(x, S, px, py, .02, .009, rnd.random()*3, col)
        elif k == 1: tri(x, S, px, py, .013, rnd.random()*6, col)
        elif k == 2: star(x, S, px, py, .015, rnd.random(), col)
        else: dot(x, S, px, py, .006, col)
    return s
if __name__ == "__main__":
    for k, f in {"J1": J1, "J2": J2, "J3": J3}.items():
        f(1024, False).write_to_png(os.path.join(root, "icons", f"AppIcon-{k}.png")); f(512, True).write_to_png(os.path.join(root, "icons", f"AppIcon-{k}-preview.png"))
