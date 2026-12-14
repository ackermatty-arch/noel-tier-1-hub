"""Naïs logo D: the ï from style C with a thinner stem, a tiny flame on top, pink dot and green balloon kept. Run: python3 nais/scripts/make_icon_d.py"""
import cairocffi as c, math, os
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
H = lambda h: tuple(int(h[i:i+2], 16)/255 for i in (1, 3, 5))
def icon(S=1024, rounded=False):
    s = c.ImageSurface(c.FORMAT_ARGB32, S, S); x = c.Context(s)
    if rounded:
        r = S*.225; x.new_sub_path(); [x.arc(cx, cy, r, a*math.pi/2, (a+1)*math.pi/2) for cx, cy, a in ((S-r, r, -1), (S-r, S-r, 0), (r, S-r, 1), (r, r, 2))]; x.close_path(); x.clip()
    g = c.LinearGradient(0, 0, S, S); g.add_color_stop_rgb(0, *H("#7B4FB3")); g.add_color_stop_rgb(1, *H("#2A1740")); x.set_source(g); x.paint()
    cx = S/2; w = S*.095; y1, y2 = S*.50, S*.84      # thinner white stem, a little shorter at the top to leave room for the flame
    rg = c.RadialGradient(cx, y1-S*.05, 0, cx, y1-S*.05, S*.2); rg.add_color_stop_rgba(0, 1, .85, .95, .45); rg.add_color_stop_rgba(1, 1, .85, .95, 0); x.set_source(rg); x.paint()
    x.set_source_rgb(1, 1, 1); x.new_sub_path(); x.arc(cx, y1+w/2, w/2, math.pi, 0); x.arc(cx, y2-w/2, w/2, 0, math.pi); x.close_path(); x.fill()
    # tiny flame (pale pink and white) on top of the stem
    fy = y1-S*.045
    fl = lambda k, col, dy=0: (x.set_source_rgb(*H(col)), x.move_to(cx, fy+dy-S*.06*k), x.curve_to(cx+S*.04*k, fy+dy-S*.015*k, cx+S*.032*k, fy+dy+S*.038*k, cx, fy+dy+S*.04*k), x.curve_to(cx-S*.032*k, fy+dy+S*.038*k, cx-S*.04*k, fy+dy-S*.015*k, cx, fy+dy-S*.06*k), x.fill())
    fl(1, "#FBE3F0"); fl(.55, "#FFFFFF", S*.008)
    # pink dot and green balloon, as in style C (a little higher to clear the flame)
    dy = S*.255
    x.set_source_rgb(*H("#D46FA3")); x.arc(cx-S*.082, dy, S*.058, 0, 7); x.fill()
    x.set_source_rgb(*H("#5FA58A")); x.save(); x.translate(cx+S*.085, dy-S*.01); x.scale(.9, 1.15); x.arc(0, 0, S*.06, 0, 7); x.restore(); x.fill()
    x.move_to(cx+S*.085, dy+S*.07); x.line_to(cx+S*.07, dy+S*.1); x.line_to(cx+S*.1, dy+S*.1); x.close_path(); x.fill()
    return s
icon().write_to_png(os.path.join(root, "AppIcon-1024.png")); icon().write_to_png(os.path.join(root, "icons", "AppIcon-D.png")); icon(512, True).write_to_png(os.path.join(root, "icons", "AppIcon-D-preview.png"))
