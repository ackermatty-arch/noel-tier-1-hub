"""Naive logo E: ribbon ideas. Flame kept, pink dot + green balloon just above it, curly ribbons above. Run: python3 nais/scripts/make_icon_e.py"""
import cairocffi as c, math, os
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
H = lambda h: tuple(int(h[i:i+2], 16)/255 for i in (1, 3, 5))
PINK, GREEN, SKY, LILAC, WHITE = "#D46FA3", "#5FA58A", "#6FB3E8", "#CDB4F5", "#FFFFFF"

def base(S, rounded):
    s = c.ImageSurface(c.FORMAT_ARGB32, S, S); x = c.Context(s)
    if rounded:
        r = S*.225; x.new_sub_path(); [x.arc(cx, cy, r, a*math.pi/2, (a+1)*math.pi/2) for cx, cy, a in ((S-r, r, -1), (S-r, S-r, 0), (r, S-r, 1), (r, r, 2))]; x.close_path(); x.clip()
    g = c.LinearGradient(0, 0, S, S); g.add_color_stop_rgb(0, *H("#7B4FB3")); g.add_color_stop_rgb(1, *H("#2A1740")); x.set_source(g); x.paint()
    return s, x

def candle(x, S, y1=.56, y2=.88):
    cx = S/2; w = S*.095; y1, y2 = S*y1, S*y2
    rg = c.RadialGradient(cx, y1-S*.05, 0, cx, y1-S*.05, S*.2); rg.add_color_stop_rgba(0, 1, .85, .95, .45); rg.add_color_stop_rgba(1, 1, .85, .95, 0); x.set_source(rg); x.paint()
    x.set_source_rgb(1, 1, 1); x.new_sub_path(); x.arc(cx, y1+w/2, w/2, math.pi, 0); x.arc(cx, y2-w/2, w/2, 0, math.pi); x.close_path(); x.fill()
    fy = y1-S*.045
    fl = lambda k, col, dy=0: (x.set_source_rgb(*H(col)), x.move_to(cx, fy+dy-S*.06*k), x.curve_to(cx+S*.04*k, fy+dy-S*.015*k, cx+S*.032*k, fy+dy+S*.038*k, cx, fy+dy+S*.04*k), x.curve_to(cx-S*.032*k, fy+dy+S*.038*k, cx-S*.04*k, fy+dy-S*.015*k, cx, fy+dy-S*.06*k), x.fill())
    fl(1, "#FBE3F0"); fl(.55, "#FFFFFF", S*.008)
    return fy - S*.06     # top of the flame

def balloons(x, S, dy, spread=.085, r=.058):
    cx = S/2
    x.set_source_rgb(*H(PINK)); x.arc(cx-S*spread, dy, S*r, 0, 7); x.fill()
    x.set_source_rgb(*H(GREEN)); x.save(); x.translate(cx+S*spread, dy-S*.008); x.scale(.9, 1.15); x.arc(0, 0, S*(r+.002), 0, 7); x.restore(); x.fill()
    bx, by = cx+S*spread, dy+S*.07
    x.move_to(bx, by); x.line_to(bx-S*.014, by+S*.03); x.line_to(bx+S*.014, by+S*.03); x.close_path(); x.fill()

def ribbon(x, S, p0, p1, amp, waves, w, col, hi=True, phase=0):
    """a curly streamer from p0 to p1: a sine wave across the line, tapering width"""
    (x0, y0), (x1, y1) = [(a*S, b*S) for a, b in (p0, p1)]
    L = math.hypot(x1-x0, y1-y0); ux, uy = (x1-x0)/L, (y1-y0)/L; nx, ny = -uy, ux
    pts = []
    for k in range(61):
        t = k/60; o = math.sin(t*waves*2*math.pi+phase)*amp*S*(1-.25*t)
        pts.append((x0+ux*L*t+nx*o, y0+uy*L*t+ny*o))
    def stroke(width, colr, alpha=1):
        x.set_line_cap(c.LINE_CAP_ROUND); x.set_line_join(c.LINE_JOIN_ROUND); x.set_line_width(width)
        x.set_source_rgba(*H(colr), alpha); x.move_to(*pts[0]); [x.line_to(*q) for q in pts[1:]]; x.stroke()
    stroke(S*w, col)
    if hi: stroke(S*w*.28, WHITE, .45)

def spark(x, S, px, py, r, col=WHITE, a=.9):
    cx, cy = px*S, py*S; r *= S
    x.set_source_rgba(*H(col), a); x.move_to(cx, cy-r)
    for q in range(4):
        ang = q*math.pi/2
        x.curve_to(cx+math.sin(ang)*r*.12+0, cy, cx, cy, cx, cy)  # placeholder to keep path valid
    x.new_path()
    x.move_to(cx, cy-r); x.curve_to(cx+r*.12, cy-r*.12, cx+r*.12, cy-r*.12, cx+r, cy); x.curve_to(cx+r*.12, cy+r*.12, cx+r*.12, cy+r*.12, cx, cy+r)
    x.curve_to(cx-r*.12, cy+r*.12, cx-r*.12, cy+r*.12, cx-r, cy); x.curve_to(cx-r*.12, cy-r*.12, cx-r*.12, cy-r*.12, cx, cy-r); x.fill()

def dot(x, S, px, py, r, col, a=1):
    x.set_source_rgba(*H(col), a); x.arc(px*S, py*S, r*S, 0, 7); x.fill()

def A(S, rd):   # three ribbons rising from the balloons
    s, x = base(S, rd); candle(x, S); balloons(x, S, S*.40)
    ribbon(x, S, (.40, .30), (.28, .10), .03, 1.5, .026, PINK)
    ribbon(x, S, (.50, .28), (.50, .07), .03, 1.5, .026, SKY, phase=math.pi)
    ribbon(x, S, (.60, .30), (.72, .10), .03, 1.5, .026, LILAC)
    return s
def B(S, rd):   # a burst: ribbons fanning out wide, sparkles between
    s, x = base(S, rd); candle(x, S); balloons(x, S, S*.40)
    ribbon(x, S, (.37, .33), (.14, .22), .025, 1.8, .024, SKY)
    ribbon(x, S, (.42, .29), (.30, .07), .028, 1.6, .024, PINK)
    ribbon(x, S, (.58, .29), (.70, .07), .028, 1.6, .024, LILAC, phase=math.pi)
    ribbon(x, S, (.63, .33), (.86, .22), .025, 1.8, .024, GREEN, phase=math.pi)
    spark(x, S, .50, .12, .035); spark(x, S, .20, .40, .022); spark(x, S, .80, .40, .022); dot(x, S, .50, .24, .012, WHITE, .8)
    return s
def C(S, rd):   # swirls: two big curls framing the balloons like a crown, confetti dots
    s, x = base(S, rd); candle(x, S); balloons(x, S, S*.42)
    ribbon(x, S, (.30, .36), (.26, .08), .05, 2, .028, PINK)
    ribbon(x, S, (.70, .36), (.74, .08), .05, 2, .028, SKY, phase=math.pi)
    ribbon(x, S, (.44, .24), (.56, .10), .03, 1.2, .02, LILAC)
    for px, py, r, col in ((.40, .12, .014, GREEN), (.62, .20, .012, PINK), (.18, .25, .012, LILAC), (.84, .26, .014, GREEN), (.47, .06, .01, WHITE)): dot(x, S, px, py, r, col)
    return s
def D(S, rd):   # chunky glossy ribbons like the reference, with sparkles
    s, x = base(S, rd); candle(x, S); balloons(x, S, S*.41)
    ribbon(x, S, (.33, .32), (.18, .09), .045, 1.2, .04, PINK)
    ribbon(x, S, (.55, .27), (.46, .05), .04, 1.2, .04, SKY, phase=math.pi)
    ribbon(x, S, (.68, .30), (.84, .10), .045, 1.2, .04, LILAC)
    spark(x, S, .30, .06, .03); spark(x, S, .84, .30, .03, "#FBE3F0"); spark(x, S, .62, .10, .02); dot(x, S, .16, .30, .016, GREEN)
    return s

V = {"A": A, "B": B, "C": C, "D": D}
if __name__ == "__main__":
    os.makedirs(os.path.join(root, "icons"), exist_ok=True)
    for k, f in V.items():
        f(1024, False).write_to_png(os.path.join(root, "icons", f"AppIcon-E{k}.png"))
        f(512, True).write_to_png(os.path.join(root, "icons", f"AppIcon-E{k}-preview.png"))
