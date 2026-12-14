"""Naive logo I (from Jenn's drawing): thin candle, two level balloons overlapping (one behind the other), strings down to the candle, tiny confetti. Run: python3 nais/scripts/make_icon_i.py"""
import math, os, sys
import cairocffi as c
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from make_icon_e import base, dot, spark, H, PINK, GREEN, SKY, LILAC, WHITE, root
from make_icon_f import stem
from make_icon_h import chip

def balloon(x, S, bx, by, rx, ry, col, edge=None):
    x.save(); x.translate(bx*S, by*S); x.scale(rx*S, ry*S); x.arc(0, 0, 1, 0, 7); x.restore()
    x.set_source_rgb(*H(col)); 
    if edge: x.fill_preserve(); x.set_source_rgba(*H(edge), .9); x.set_line_width(S*.008); x.stroke()
    else: x.fill()
    # little knot
    kx, ky = bx*S, (by+ry)*S
    x.set_source_rgb(*H(col)); x.move_to(kx, ky-S*.004); x.line_to(kx-S*.013, ky+S*.022); x.line_to(kx+S*.013, ky+S*.022); x.close_path(); x.fill()
    # shine
    x.set_source_rgba(1, 1, 1, .35); x.save(); x.translate((bx-rx*.38)*S, (by-ry*.38)*S); x.scale(.45, 1); x.rotate(.3); x.arc(0, 0, S*.018, 0, 7); x.restore(); x.fill()

def string(x, S, x0, y0, x1, y1, side=1):
    x.set_source_rgba(1, 1, 1, .7); x.set_line_width(S*.006); x.set_line_cap(c.LINE_CAP_ROUND)
    x.move_to(x0*S, y0*S); x.curve_to((x0+side*.02)*S, (y0+.03)*S, (x1-side*.02)*S, (y1-.03)*S, x1*S, y1*S); x.stroke()

def make(S, rd, back, front, ry=.115, rx=.095, gap=.05, cy=.37, confetti=1):
    s, x = base(S, rd); stem(x, S, y1=.60, y2=.90, w=.07)
    lx, rxp = .5-gap, .5+gap; ky = cy+ry+.02
    string(x, S, lx, ky+.01, .485, .595, -1); string(x, S, rxp, ky+.01, .515, .595, 1)
    balloon(x, S, lx, cy, rx, ry, back)
    balloon(x, S, rxp, cy, rx, ry, front, edge="#3A2160")
    cols = [WHITE, PINK, SKY, LILAC, GREEN]
    spots = [(.31, .24, 0), (.69, .22, 1), (.50, .19, 2), (.26, .38, 3), (.74, .39, 4), (.40, .14, 5), (.61, .13, 6), (.34, .50, 7), (.67, .50, 8)]
    for n, (px, py, k) in enumerate(spots[:int(len(spots)*confetti)]):
        col = cols[n % 5]
        if n % 3 == 0: chip(x, S, px, py, .016, .008, (n*.9) % 3, col)
        elif n % 3 == 1: dot(x, S, px, py, .0065, col)
        else: spark(x, S, px, py, .014, col)
    return s
V = {"I1": lambda S, rd: make(S, rd, PINK, GREEN),
     "I2": lambda S, rd: make(S, rd, SKY, PINK),
     "I3": lambda S, rd: make(S, rd, PINK, GREEN, ry=.13, rx=.108, gap=.058, cy=.36, confetti=.6)}
if __name__ == "__main__":
    for k, f in V.items():
        f(1024, False).write_to_png(os.path.join(root, "icons", f"AppIcon-{k}.png")); f(512, True).write_to_png(os.path.join(root, "icons", f"AppIcon-{k}-preview.png"))
