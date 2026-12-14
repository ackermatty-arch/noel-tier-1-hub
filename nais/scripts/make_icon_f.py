"""Naive logo F: thin candle, no flame, green balloon just above it on the right, small squiggles and dots to its left. Run: python3 nais/scripts/make_icon_f.py"""
import math, os, sys
import cairocffi as c
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from make_icon_e import base, ribbon, dot, spark, H, PINK, GREEN, SKY, LILAC, WHITE, root

def stem(x, S, y1=.54, y2=.88, w=.062):
    cx = S/2; w *= S; y1 *= S; y2 *= S
    x.set_source_rgb(1, 1, 1); x.new_sub_path(); x.arc(cx, y1+w/2, w/2, math.pi, 0); x.arc(cx, y2-w/2, w/2, 0, math.pi); x.close_path(); x.fill()

def balloon(x, S, bx, by, r=.068):
    x.set_source_rgb(*H(GREEN)); x.save(); x.translate(bx*S, by*S); x.scale(.9, 1.15); x.arc(0, 0, S*r, 0, 7); x.restore(); x.fill()
    kx, ky = bx*S, by*S+S*r*1.15
    x.move_to(kx, ky-S*.004); x.line_to(kx-S*.014, ky+S*.026); x.line_to(kx+S*.014, ky+S*.026); x.close_path(); x.fill()
    x.set_source_rgba(1, 1, 1, .35); x.save(); x.translate(bx*S-S*.02, by*S-S*.03); x.scale(.5, 1); x.arc(0, 0, S*.016, 0, 7); x.restore(); x.fill()

def F1(S, rd):
    s, x = base(S, rd); stem(x, S); balloon(x, S, .565, .405)
    ribbon(x, S, (.31, .42), (.45, .31), .02, 1.5, .017, PINK)
    ribbon(x, S, (.33, .30), (.45, .22), .016, 1.4, .015, SKY, phase=math.pi)
    ribbon(x, S, (.22, .35), (.30, .27), .014, 1.2, .014, LILAC)
    for px, py, r, col in ((.28, .43, .011, GREEN), (.40, .44, .009, LILAC), (.27, .22, .009, PINK), (.38, .17, .008, WHITE), (.48, .38, .008, SKY)): dot(x, S, px, py, r, col)
    return s
def F2(S, rd):  # squiggles stacked closer, one sparkle
    s, x = base(S, rd); stem(x, S); balloon(x, S, .565, .405)
    ribbon(x, S, (.30, .44), (.46, .40), .018, 2, .017, SKY)
    ribbon(x, S, (.30, .34), (.46, .30), .018, 2, .017, PINK, phase=math.pi)
    ribbon(x, S, (.32, .24), (.46, .21), .015, 1.6, .015, LILAC)
    for px, py, r, col in ((.25, .39, .01, GREEN), (.24, .28, .009, LILAC), (.37, .16, .009, PINK), (.47, .46, .008, WHITE)): dot(x, S, px, py, r, col)
    spark(x, S, .27, .17, .024)
    return s

if __name__ == "__main__":
    for k, f in {"F1": F1, "F2": F2}.items():
        f(1024, False).write_to_png(os.path.join(root, "icons", f"AppIcon-{k}.png")); f(512, True).write_to_png(os.path.join(root, "icons", f"AppIcon-{k}-preview.png"))
