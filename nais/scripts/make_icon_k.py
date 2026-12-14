"""Naive logo K: classy match for Noel and Noema. White square with gold keyline, black candle, pearl balloon(s), tiny compass stars. Run: python3 nais/scripts/make_icon_k.py"""
import math, os
import cairocffi as c
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
H = lambda h: tuple(int(h[i:i+2], 16)/255 for i in (1, 3, 5))
GOLD, INK, PEARL_HI, PEARL_LO, CREAM = "#C4A66A", "#141414", "#FBF8F0", "#B9A67C", "#FFFFFF"

def canvas(S, rd, dark=False):
    s = c.ImageSurface(c.FORMAT_ARGB32, S, S); x = c.Context(s)
    if rd:
        r = S*.12; x.new_sub_path(); [x.arc(cx, cy, r, a*math.pi/2, (a+1)*math.pi/2) for cx, cy, a in ((S-r, r, -1), (S-r, S-r, 0), (r, S-r, 1), (r, r, 2))]; x.close_path(); x.clip()
    x.set_source_rgb(*H("#161616" if dark else CREAM)); x.paint()
    x.set_source_rgb(*H(GOLD)); x.set_line_width(S*.008); x.rectangle(S*.04, S*.04, S*.92, S*.92); x.stroke()
    return s, x

def candle(x, S, y1=.60, y2=.90, w=.07, col=INK):
    cx = S/2; w *= S; y1 *= S; y2 *= S
    x.set_source_rgb(*H(col)); x.new_sub_path(); x.arc(cx, y1+w/2, w/2, math.pi, 0); x.arc(cx, y2-w/2, w/2, 0, math.pi); x.close_path(); x.fill()

def pearl(x, S, bx, by, rx, ry, ring=False, edge=True):
    x.save(); x.translate(bx*S, by*S); x.scale(rx*S, ry*S)
    g = c.RadialGradient(-.35, -.4, .05, 0, 0, 1.15); g.add_color_stop_rgb(0, *H(PEARL_HI)); g.add_color_stop_rgb(.55, *H("#DCCFAE")); g.add_color_stop_rgb(1, *H(PEARL_LO))
    x.arc(0, 0, 1, 0, 7); x.set_source(g); x.fill_preserve(); x.restore()
    if edge: x.set_source_rgba(*H(GOLD), .8); x.set_line_width(S*.004); x.stroke()
    else: x.new_path()
    kx, ky = bx*S, (by+ry)*S; x.set_source_rgb(*H(PEARL_LO)); x.move_to(kx, ky-S*.003); x.line_to(kx-S*.01, ky+S*.018); x.line_to(kx+S*.01, ky+S*.018); x.close_path(); x.fill()
    if ring:
        x.set_source_rgba(*H(GOLD), .9); x.set_line_width(S*.006); x.save(); x.translate(bx*S, by*S); x.scale((rx+.022)*S, (ry+.022)*S); x.arc(0, 0, 1, 0, 7); x.restore(); x.stroke()

def string(x, S, bx, by, side):
    x.set_source_rgba(*H(INK), .8); x.set_line_width(S*.004); x.set_line_cap(c.LINE_CAP_ROUND)
    x.move_to(bx*S, by*S); x.curve_to((bx+side*.015)*S, (by+.03)*S, (.5-side*.0)*S, (.58-.02)*S, (.5+side*.008)*S, .60*S); x.stroke()

def compass(x, S, px, py, r, col=INK, rot=0):
    """tiny compass star: four long points and four short ones, like the Noel star"""
    x.save(); x.translate(px*S, py*S); x.rotate(rot)
    for k, (len_, wd, cc) in enumerate(((1, .16, INK), (.62, .12, GOLD))):
        x.set_source_rgb(*H(GOLD if col == GOLD and k == 0 else cc))
        for q in range(4):
            a = q*math.pi/2 + (math.pi/4 if k else 0); x.save(); x.rotate(a)
            x.move_to(0, -r*S*len_); x.line_to(r*S*wd, 0); x.line_to(-r*S*wd, 0); x.close_path(); x.fill(); x.restore()
    x.restore()

def dotg(x, S, px, py, r, col=GOLD): x.set_source_rgb(*H(col)); x.arc(px*S, py*S, r*S, 0, 7); x.fill()

def K1(S, rd):   # two overlapping pearl balloons
    s, x = canvas(S, rd); candle(x, S)
    string(x, S, .45, .52, -1); string(x, S, .55, .52, 1)
    pearl(x, S, .455, .40, .075, .092); pearl(x, S, .545, .40, .075, .092)
    compass(x, S, .50, .17, .06); compass(x, S, .32, .24, .035, GOLD); compass(x, S, .70, .22, .04); compass(x, S, .40, .11, .022); compass(x, S, .62, .10, .025, GOLD)
    dotg(x, S, .24, .15, .004); dotg(x, S, .78, .16, .004); dotg(x, S, .50, .28, .004)
    return s
def K2(S, rd):   # a single pearl balloon with a gold ring, like the Noema logo
    s, x = canvas(S, rd); candle(x, S)
    string(x, S, .5, .53, 1)
    pearl(x, S, .5, .39, .09, .108, ring=True)
    compass(x, S, .50, .13, .055); compass(x, S, .30, .22, .035, GOLD); compass(x, S, .70, .20, .035, GOLD); compass(x, S, .38, .09, .02); compass(x, S, .64, .08, .02)
    return s
def K3(S, rd):   # the ï: two pearl dots side by side above the candle, stars above
    s, x = canvas(S, rd); candle(x, S, y1=.56)
    pearl(x, S, .43, .40, .07, .07, edge=True); pearl(x, S, .57, .40, .07, .085)
    compass(x, S, .50, .17, .055); compass(x, S, .30, .20, .03, GOLD); compass(x, S, .72, .18, .03, GOLD); compass(x, S, .40, .09, .02); compass(x, S, .60, .08, .02)
    return s
V = {"K1": K1, "K2": K2, "K3": K3}
if __name__ == "__main__":
    for k, f in V.items():
        f(1024, False).write_to_png(os.path.join(root, "icons", f"AppIcon-{k}.png")); f(512, True).write_to_png(os.path.join(root, "icons", f"AppIcon-{k}-preview.png"))
