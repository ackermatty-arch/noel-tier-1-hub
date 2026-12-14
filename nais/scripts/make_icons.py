"""Naïs icon variants: a big "ï" (the two dots over the i are the trema in the name). Run: python3 nais/scripts/make_icons.py"""
import cairocffi as c, math, os
out = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "icons"); os.makedirs(out, exist_ok=True)
H = lambda h: tuple(int(h[i:i+2], 16)/255 for i in (1, 3, 5))
TH = {"plum": ("Plum & Lilac", "#2A1740", "#7B4FB3", "#CDB6EE", "#5FA58A", "#D46FA3"), "lilac": ("Soft Lavender", "#3B2C57", "#9A7BD0", "#D8CBF2", "#7CC0A4", "#E58CB8"),
      "rose": ("Rose & Berry", "#3A1426", "#B03A6F", "#F2BCD3", "#6DAE9A", "#8A7BC0"), "teal": ("Teal & Sea", "#12333A", "#2E8B8B", "#A8DCD3", "#8C7BC0", "#4E86B8"),
      "sky": ("Slate & Sky", "#1E2A3A", "#4A78B5", "#B9D2EE", "#5FA58A", "#C46A9B"), "sage": ("Sage & Moss", "#23352B", "#5F8F6B", "#B9D8BE", "#9A7BB8", "#5F86A8")}
def sparkle(x, cx, cy, r):
    x.move_to(cx, cy-r); x.curve_to(cx+r*.12, cy-r*.12, cx+r*.12, cy-r*.12, cx+r, cy); x.curve_to(cx+r*.12, cy+r*.12, cx+r*.12, cy+r*.12, cx, cy+r)
    x.curve_to(cx-r*.12, cy+r*.12, cx-r*.12, cy+r*.12, cx-r, cy); x.curve_to(cx-r*.12, cy-r*.12, cx-r*.12, cy-r*.12, cx, cy-r); x.fill()
def icon(tid, style="A", rounded=False, S=1024):
    n, ink, sec, hl, a1, a2 = TH[tid]; s = c.ImageSurface(c.FORMAT_ARGB32, S, S); x = c.Context(s)
    if rounded:
        r = S*.225; x.new_sub_path(); [x.arc(cx, cy, r, a*math.pi/2, (a+1)*math.pi/2) for cx, cy, a in ((S-r, r, -1), (S-r, S-r, 0), (r, S-r, 1), (r, r, 2))]; x.close_path(); x.clip()
    g = c.LinearGradient(0, 0, S, S); g.add_color_stop_rgb(0, *H(sec)); g.add_color_stop_rgb(1, *H(ink)); x.set_source(g); x.paint()
    x.set_source_rgb(1, 1, 1); w = S*.15; x1, y1, y2 = S/2, S*.43, S*.82   # stem of the i
    x.new_sub_path(); x.arc(x1, y1+w/2, w/2, math.pi, 0); x.arc(x1, y2-w/2, w/2, 0, math.pi); x.close_path(); x.fill()
    dy = S*.28
    if style == "A": [(x.set_source_rgb(*H(col)), x.arc(S/2+dx, dy, S*.058, 0, 7), x.fill()) for dx, col in ((-S*.082, hl), (S*.082, "#FFFFFF"))]
    elif style == "B": x.set_source_rgb(*H(hl)); sparkle(x, S/2-S*.1, dy, S*.085); x.set_source_rgb(*H(a1)); x.arc(S/2+S*.085, dy+S*.012, S*.058, 0, 7); x.fill()
    else:
        x.set_source_rgb(*H(a2)); x.arc(S/2-S*.082, dy, S*.058, 0, 7); x.fill(); x.set_source_rgb(*H(a1)); x.save(); x.translate(S/2+S*.085, dy-S*.01); x.scale(.9, 1.15); x.arc(0, 0, S*.06, 0, 7); x.restore(); x.fill()
        x.set_source_rgb(*H(a1)); x.move_to(S/2+S*.085, dy+S*.07); x.line_to(S/2+S*.07, dy+S*.1); x.line_to(S/2+S*.1, dy+S*.1); x.close_path(); x.fill()
    return s
names = []
for tid in TH:
    icon(tid, "A").write_to_png(f"{out}/AppIcon-{tid}.png"); names.append((tid, "A"))
for st in "BC": icon("plum", st).write_to_png(f"{out}/AppIcon-plum-{st}.png"); names.append(("plum", st))
cell = 340; W = cell*4; Hh = cell*2 + 40; sheet = c.ImageSurface(c.FORMAT_ARGB32, W, Hh); x = c.Context(sheet); x.set_source_rgb(.97, .96, .98); x.paint()
for i, (tid, st) in enumerate(names):
    ic = icon(tid, st, True, 1024); cx, cy = (i % 4)*cell+30, (i//4)*(cell+20)+20; x.save(); x.translate(cx, cy); x.scale(280/1024, 280/1024); x.set_source_surface(ic); x.paint(); x.restore()
    x.set_source_rgb(.2, .15, .3); x.set_font_size(15); x.move_to(cx, cy+300); x.show_text(TH[tid][0] + ("" if st == "A" else f" (style {st})"))
sheet.write_to_png(f"{out}/icon-options.png")
