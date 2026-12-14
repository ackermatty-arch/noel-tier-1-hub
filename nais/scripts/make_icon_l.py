"""Naive logo L: K1 with a flat-bottomed candle that comes to a point at the top, and no strings. Run: python3 nais/scripts/make_icon_l.py"""
import math, os, sys
import cairocffi as c
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from make_icon_k import canvas, pearl, compass, dotg, H, INK, root

def pointed(x, S, w=.07, top=.585, shoulder=.645, bottom=.90):
    cx = S/2; hw = w*S/2
    x.set_source_rgb(*H(INK)); x.move_to(cx, top*S)
    x.curve_to(cx+hw*.25, (top+.025)*S, cx+hw, (shoulder-.03)*S, cx+hw, shoulder*S)
    x.line_to(cx+hw, bottom*S); x.line_to(cx-hw, bottom*S); x.line_to(cx-hw, shoulder*S)
    x.curve_to(cx-hw, (shoulder-.03)*S, cx-hw*.25, (top+.025)*S, cx, top*S); x.close_path(); x.fill()

def L(S, rd):
    s, x = canvas(S, rd); pointed(x, S)
    pearl(x, S, .455, .445, .075, .092); pearl(x, S, .545, .445, .075, .092)
    compass(x, S, .50, .20, .06); compass(x, S, .32, .27, .035, "#C4A66A"); compass(x, S, .70, .25, .04); compass(x, S, .40, .14, .022); compass(x, S, .62, .13, .025, "#C4A66A")
    dotg(x, S, .24, .18, .004); dotg(x, S, .78, .19, .004); dotg(x, S, .50, .31, .004)
    return s
if __name__ == "__main__":
    L(1024, False).write_to_png(os.path.join(root, "icons", "AppIcon-L.png")); L(512, True).write_to_png(os.path.join(root, "icons", "AppIcon-L-preview.png"))
