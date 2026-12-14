"""Naïs final logo: a candle with a flame, and a balloon beside it. Run: python3 nais/scripts/make_candle_icon.py"""
import cairocffi as c, math, os
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
H = lambda h: tuple(int(h[i:i+2], 16)/255 for i in (1, 3, 5))
def rrect(x, X, Y, w, h, r):
    x.new_sub_path(); x.arc(X+w-r, Y+r, r, -math.pi/2, 0); x.arc(X+w-r, Y+h-r, r, 0, math.pi/2); x.arc(X+r, Y+h-r, r, math.pi/2, math.pi); x.arc(X+r, Y+r, r, math.pi, 1.5*math.pi); x.close_path()
def icon(S=1024, rounded=False):
    s = c.ImageSurface(c.FORMAT_ARGB32, S, S); x = c.Context(s)
    if rounded:
        r = S*.225; x.new_sub_path(); [x.arc(cx, cy, r, a*math.pi/2, (a+1)*math.pi/2) for cx, cy, a in ((S-r, r, -1), (S-r, S-r, 0), (r, S-r, 1), (r, r, 2))]; x.close_path(); x.clip()
    g = c.LinearGradient(0, 0, S, S); g.add_color_stop_rgb(0, *H("#7B4FB3")); g.add_color_stop_rgb(1, *H("#2A1740")); x.set_source(g); x.paint()
    # soft glow behind the flame
    cx, fy = S*.5, S*.49
    rg = c.RadialGradient(cx, fy, 0, cx, fy, S*.26); rg.add_color_stop_rgba(0, 1, .85, .95, .5); rg.add_color_stop_rgba(1, 1, .85, .95, 0); x.set_source(rg); x.paint()
    # balloon (string first, so the balloon sits on top)
    bx, by, rx, ry = S*.44, S*.26, S*.115, S*.14
    x.set_source_rgb(*H("#CDB6EE")); x.set_line_width(S*.014); x.set_line_join(c.LINE_JOIN_ROUND); x.set_line_cap(c.LINE_CAP_ROUND)
    x.save(); x.translate(bx, by); x.scale(rx, ry); gg = c.RadialGradient(-.3, -.35, .05, 0, 0, 1.1); gg.add_color_stop_rgb(0, *H("#F2A6CB")); gg.add_color_stop_rgb(1, *H("#C2487F")); x.set_source(gg); x.arc(0, 0, 1, 0, 7); x.fill(); x.restore()
    x.set_source_rgb(*H("#C2487F")); x.move_to(bx, by+ry-S*.004); x.line_to(bx-S*.016, by+ry+S*.024); x.line_to(bx+S*.016, by+ry+S*.024); x.close_path(); x.fill()
    x.set_source_rgba(1, 1, 1, .45); x.save(); x.translate(bx-rx*.38, by-ry*.42); x.rotate(-.6); x.scale(rx*.16, ry*.3); x.arc(0, 0, 1, 0, 7); x.fill(); x.restore()
    # candle
    cw, top, bot = S*.15, S*.54, S*.88
    x.set_source_rgb(1, 1, 1); rrect(x, cx-cw/2, top, cw, bot-top, cw*.22); x.fill()
    x.set_source_rgba(*H("#CDB6EE"), .75); x.new_sub_path(); x.move_to(cx-cw/2, top+S*.035); x.curve_to(cx-cw*.2, top+S*.055, cx-cw*.1, top+S*.11, cx-cw*.25, top+S*.13); x.curve_to(cx-cw*.4, top+S*.14, cx-cw/2, top+S*.12, cx-cw/2, top+S*.1); x.close_path(); x.fill()
    # wick and flame (pale pink and white, no orange or gold)
    fl = lambda k, col: (x.set_source_rgb(*H(col)), x.move_to(0, -S*.115*k), x.curve_to(S*.075*k, -S*.03*k, S*.06*k, S*.07*k, 0, S*.075*k), x.curve_to(-S*.06*k, S*.07*k, -S*.075*k, -S*.03*k, 0, -S*.115*k), x.fill())
    x.save(); x.translate(cx+S*.01+S*.075*.7*math.sin(math.radians(60)), top-S*.04-S*.075*.7*math.cos(math.radians(60))+S*.012); x.rotate(math.radians(60)); fl(.7, "#FBE3F0"); fl(.43, "#FFFFFF"); x.restore()
    x.set_source_rgb(*H("#3A2556")); x.set_line_width(S*.014); x.move_to(cx, top); x.line_to(cx+S*.01, top-S*.04); x.stroke()
    return s
if __name__ == "__main__":
    icon().write_to_png(os.path.join(root, "AppIcon-1024.png")); icon().write_to_png(os.path.join(root, "icons", "AppIcon-candle.png")); icon(512, True).write_to_png(os.path.join(root, "icons", "AppIcon-candle-preview.png"))
