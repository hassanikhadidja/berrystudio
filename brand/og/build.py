"""Open Graph image, 1200 by 630, night ground, colour monogram, white name."""
import os
import re

OUT = os.path.dirname(os.path.abspath(__file__))
LOCKUP = r"C:\Users\VIP15JUIN26\Desktop\berrystudio\brand\logo\r7\final\bs-horizontal-color.svg"
NIGHT = "#0B0C12"
NAME = "#F4F4F5"
QUIET = "#C5CAD3"
W, H = 1200, 630

raw = open(LOCKUP, encoding="utf-8").read()
vb = [float(n) for n in re.search(r'viewBox="([^"]+)"', raw).group(1).replace(",", " ").split()]
body = re.search(r"<svg\b[^>]*>(.*)</svg>", raw, re.S).group(1)
body = re.sub(r"<title>.*?</title>", "", body, flags=re.S)
body = body.replace("#111111", NAME)

scale = 700 / vb[2]
drawn_w = vb[2] * scale
drawn_h = vb[3] * scale
text_size = 32
gap = 42
block_h = drawn_h + gap + text_size
top = (H - block_h) / 2
tx = (W - drawn_w) / 2 - vb[0] * scale
ty = top - vb[1] * scale
text_y = top + drawn_h + gap + text_size * 0.78

doc = f'''<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">
<rect width="{W}" height="{H}" fill="{NIGHT}"/>
<g transform="translate({tx:.2f} {ty:.2f}) scale({scale:.5f})">{body}</g>
<text x="{W / 2}" y="{text_y:.1f}" text-anchor="middle" fill="{QUIET}"
 font-family="Segoe UI, Bahnschrift, sans-serif" font-size="{text_size}" font-weight="600">Websites with a bit of flavor.</text>
</svg>
'''
path = os.path.join(OUT, "og.svg")
with open(path, "w", encoding="utf-8") as handle:
    handle.write(doc)
print(path)
