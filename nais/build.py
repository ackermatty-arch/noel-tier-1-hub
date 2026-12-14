"""Build nais/index.html: the whole Naïs app as ONE file (fonts, styles, scripts inside).
Run from the repo root:   python3 nais/build.py
Fonts (Cinzel, Lora, SIL Open Font License) are copied from the Noël app's index.html so nothing is fetched online.
"""
import os, re
here = os.path.dirname(os.path.abspath(__file__))
rd = lambda *p: open(os.path.join(here, *p), encoding="utf-8").read()

fonts_src = os.path.join(here, "..", "index.html")
fonts_cache = os.path.join(here, "src", "fonts.css")
if os.path.exists(fonts_src):
    s = open(fonts_src, encoding="utf-8").read()
    want = [("Cinzel", "600", "normal"), ("Lora", "400", "normal"), ("Lora", "600", "normal"), ("Lora", "400", "italic")]
    out = []
    for fam, w, st in want:
        m = re.search(r"@font-face\{font-family:'%s';font-style:%s;font-weight:%s;[^}]*\}" % (fam, st, w), s)
        assert m, (fam, w, st)
        out.append(m.group(0))
    open(fonts_cache, "w", encoding="utf-8").write("\n".join(out))
fonts = open(fonts_cache, encoding="utf-8").read()

t = rd("src", "template.html")
for tag, val in (("FONTS", fonts), ("CSS", rd("src", "style.css"))):
    t = t.replace("/*@%s@*/" % tag, val, 1)
for tag, f in (("VAULT", "vault.js"), ("NATIVE", "native.js"), ("LOCK", "lock.js"), ("DATA", "data.js"), ("MEALS", "meals-data.js"), ("DISH", "recipes-data.js"), ("QUIZ", "quiz-data.js"), ("PDFS", "pdfs-data.js"), ("HW", "halloween-data.js"), ("SONGS", "songs.js"), ("CARDART", "cards-art.js"), ("CARDS", "cards.js"), ("APP", "app.js")):
    t = t.replace("/*@%s@*/" % tag, rd("src", f).replace("</script>", "<\\/script>"), 1)
open(os.path.join(here, "index.html"), "w", encoding="utf-8").write(t)
print("nais/index.html written,", round(len(t) / 1024), "KB")
