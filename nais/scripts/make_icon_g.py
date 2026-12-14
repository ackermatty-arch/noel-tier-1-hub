"""Naive logo G: the i in Naïs. Thin candle, pink circle and green balloon as the two dots, tiny curly ribbons rising straight up. Run: python3 nais/scripts/make_icon_g.py"""
import math, os, sys
import cairocffi as c
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from make_icon_e import base, ribbon, dot, H, PINK, GREEN, SKY, LILAC, WHITE, root
from make_icon_f import stem

def curl(x, S, px, py0, py1, col, amp=.016, waves=2, w=.02, r=.03, hi=True):
    """vertical streamer from (px,py0) up to py1 that ends in a little curl"""
    pts = []; n = 50; cx0 = px*S
    top = py1*S + r*S*1.6                    # where the straight part ends and the curl begins
    for k in range(n+1):
        t = k/n; y = py0*S + (top-py0*S)*t
        pts.append((cx0 + math.sin(t*waves*2*math.pi)*amp*S*(1-t*.5), y))
    ex = pts[-1][0]
    for k in range(1, 41):                    # spiral, curling to the right
        a = k/40*1.5*2*math.pi; rr = r*S*(1-k/40*.6)
        pts.append((ex + math.sin(a)*rr, top - r*S - (-math.cos(a))*rr + rr*0 ))
    x.set_line_cap(c.LINE_CAP_ROUND); x.set_line_join(c.LINE_JOIN_ROUND)
    for wd, colr, al in ((S*w, col, 1), (S*w*.28, WHITE, .45) if hi else (0, col, 0)):
        if not wd: continue
        x.set_line_width(wd); x.set_source_rgba(*H(colr), al); x.move_to(*pts[0]); [x.line_to(*q) for q in pts[1:]]; x.stroke()

def dots(x, S, y=.395):
    cx = S/2
    x.set_source_rgb(*H(PINK)); x.arc(cx-S*.085, y*S, S*.06, 0, 7); x.fill()
    x.set_source_rgb(*H(GREEN)); x.save(); x.translate(cx+S*.088, (y-.01)*S); x.scale(.9, 1.15); x.arc(0, 0, S*.062, 0, 7); x.restore(); x.fill()
    bx, by = cx+S*.088, (y-.01)*S + S*.062*1.15
    x.move_to(bx, by-S*.004); x.line_to(bx-S*.013, by+S*.026); x.line_to(bx+S*.013, by+S*.026); x.close_path(); x.fill()

def G1(S, rd):   # gentle wavy ribbons straight up
    s, x = base(S, rd); stem(x, S, y1=.55); dots(x, S)
    ribbon(x, S, (.415, .31), (.415, .10), .018, 2.5, .02, SKY, phase=0)
    ribbon(x, S, (.588, .30), (.588, .08), .018, 2.5, .02, LILAC, phase=math.pi)
    return s
def G2(S, rd):   # straight up, ending in a little curl
    s, x = base(S, rd); stem(x, S, y1=.55); dots(x, S)
    curl(x, S, .415, .31, .10, SKY); curl(x, S, .588, .30, .08, LILAC)
    return s
def G3(S, rd):   # curl ribbons plus a few confetti dots
    s, x = base(S, rd); stem(x, S, y1=.55); dots(x, S)
    curl(x, S, .415, .31, .12, PINK, amp=.014); curl(x, S, .588, .30, .10, SKY, amp=.014)
    for px, py, r, col in ((.30, .18, .009, LILAC), (.70, .20, .009, GREEN), (.50, .10, .008, WHITE)): dot(x, S, px, py, r, col)
    return s
if __name__ == "__main__":
    for k, f in {"G1": G1, "G2": G2, "G3": G3}.items():
        f(1024, False).write_to_png(os.path.join(root, "icons", f"AppIcon-{k}.png")); f(512, True).write_to_png(os.path.join(root, "icons", f"AppIcon-{k}-preview.png"))
