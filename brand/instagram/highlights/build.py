"""Instagram highlight covers, 1080 square, drawn for the circle crop."""
import math
import os
import re
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

OUT = os.path.dirname(os.path.abspath(__file__))
NIGHT = "#0B0C12"
INK = "#F4F4F5"
SIZE = 1080
C = SIZE / 2

SYMBOL = r"C:\Users\VIP15JUIN26\Desktop\berrystudio\brand\logo\r7\final\bs-symbol.svg"


def rrect(x, y, w, h, r):
    return (
        f"M {x + r:.1f} {y:.1f} H {x + w - r:.1f} "
        f"A {r:.1f} {r:.1f} 0 0 1 {x + w:.1f} {y + r:.1f} "
        f"V {y + h - r:.1f} A {r:.1f} {r:.1f} 0 0 1 {x + w - r:.1f} {y + h:.1f} "
        f"H {x + r:.1f} A {r:.1f} {r:.1f} 0 0 1 {x:.1f} {y + h - r:.1f} "
        f"V {y + r:.1f} A {r:.1f} {r:.1f} 0 0 1 {x + r:.1f} {y:.1f} Z"
    )


def star(cx, cy, outer, inner):
    pts = []
    for i in range(10):
        ang = -math.pi / 2 + i * math.pi / 5
        radius = outer if i % 2 == 0 else inner
        pts.append((cx + radius * math.cos(ang), cy + radius * math.sin(ang)))
    return "M " + " L ".join(f"{x:.1f} {y:.1f}" for x, y in pts) + " Z"


def cover(name, art):
    doc = (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {SIZE} {SIZE}" '
        f'width="{SIZE}" height="{SIZE}">'
        f'<rect width="{SIZE}" height="{SIZE}" fill="{NIGHT}"/>'
        f"{art}</svg>"
    )
    path = os.path.join(OUT, name + ".svg")
    with open(path, "w", encoding="utf-8") as handle:
        handle.write(doc)
    return path


def window():
    outer = rrect(C - 210, C - 210, 420, 420, 48)
    inner = rrect(C - 132, C - 132, 264, 264, 28)
    return f'<path fill="{INK}" fill-rule="evenodd" d="{outer} {inner}"/>'


def services():
    s, gap = 168, 36
    block = s * 2 + gap
    x0 = C - block / 2
    y0 = C - block / 2
    parts = []
    n = 0
    for row in range(2):
        for col in range(2):
            x = x0 + col * (s + gap)
            y = y0 + row * (s + gap)
            parts.append(f'<rect x="{x:.1f}" y="{y:.1f}" width="{s}" height="{s}" rx="28" fill="{INK}"/>')
            n += 1
    return "".join(parts)


def reviews():
    return f'<path fill="{INK}" d="{star(C, C + 8, 230, 96)}"/>'


def question():
    font = instantiateVariableFont(TTFont(r"C:\Windows\Fonts\bahnschrift.ttf"), {"wght": 680})
    gs = font.getGlyphSet()
    cmap = font.getBestCmap()
    pen_b = BoundsPen(gs)
    gs[cmap[ord("H")]].draw(pen_b)
    cap = pen_b.bounds[3]
    scale = 520 / cap
    pen = SVGPathPen(gs)
    TransformPen(pen, (scale, 0, 0, -scale, 0, 0))
    gs[cmap[ord("?")]].draw(TransformPen(pen, (scale, 0, 0, -scale, 0, 0)))
    bounds = BoundsPen(gs)
    gs[cmap[ord("?")]].draw(bounds)
    x0, y0, x1, y1 = bounds.bounds
    glyph_w = (x1 - x0) * scale
    glyph_h = (y1 - y0) * scale
    # glyph y-up: top is y1. After flip around 0, top sits at -y1*scale.
    tx = C - (x0 * scale + glyph_w / 2)
    ty = C - (-y1 * scale + glyph_h / 2)
    return (
        f'<g transform="translate({tx:.1f} {ty:.1f})">'
        f'<path fill="{INK}" fill-rule="evenodd" d="{pen.getCommands()}"/></g>'
    )


def arrow():
    # One arrow. The shaft runs into the head so there is no gap.
    shaft = "M 46 330 L 300 76 L 352 128 L 98 382 Z"
    head = "M 176 36 H 364 V 224 H 292 V 148 H 176 Z"
    return (
        f'<g transform="translate({C - 200:.1f} {C - 200:.1f})">'
        f'<path fill="{INK}" d="{shaft}"/>'
        f'<path fill="{INK}" d="{head}"/></g>'
    )


def projects():
    # A folder. The tab is rounded only on top and runs into the body.
    body_w, body_h, body_r = 460, 320, 44
    tab_w, tab_h, tab_r = 200, 72, 28
    overlap = 36
    total_h = body_h + tab_h - overlap
    left = C - body_w / 2
    top = C - total_h / 2
    body_y = top + tab_h - overlap
    tab = (
        f"M {left:.1f} {body_y + overlap:.1f} "
        f"V {top + tab_r:.1f} "
        f"A {tab_r:.1f} {tab_r:.1f} 0 0 1 {left + tab_r:.1f} {top:.1f} "
        f"H {left + tab_w - tab_r:.1f} "
        f"A {tab_r:.1f} {tab_r:.1f} 0 0 1 {left + tab_w:.1f} {top + tab_r:.1f} "
        f"V {body_y + overlap:.1f} Z"
    )
    return (
        f'<rect x="{left:.1f}" y="{body_y:.1f}" width="{body_w}" height="{body_h}" rx="{body_r}" fill="{INK}"/>'
        f'<path fill="{INK}" d="{tab}"/>'
    )


def websites():
    # A screen on a stand, one piece.
    sw, sh, sr = 480, 310, 40
    nw, nh = 56, 52
    bw, bh, br = 210, 40, 14
    total = sh + nh + bh - 16
    top = C - total / 2
    return (
        f'<rect x="{C - sw / 2:.1f}" y="{top:.1f}" width="{sw}" height="{sh}" rx="{sr}" fill="{INK}"/>'
        f'<rect x="{C - nw / 2:.1f}" y="{top + sh - 8:.1f}" width="{nw}" height="{nh}" fill="{INK}"/>'
        f'<rect x="{C - bw / 2:.1f}" y="{top + sh + nh - 16:.1f}" width="{bw}" height="{bh}" rx="{br}" fill="{INK}"/>'
    )


def code_mark():
    font = instantiateVariableFont(TTFont(r"C:\Windows\Fonts\bahnschrift.ttf"), {"wght": 680})
    gs = font.getGlyphSet()
    cmap = font.getBestCmap()
    cap_pen = BoundsPen(gs)
    gs[cmap[ord("H")]].draw(cap_pen)
    scale = 300 / cap_pen.bounds[3]
    commands = []
    cursor = 0.0
    boxes = []
    for ch in "</>":
        glyph = gs[cmap[ord(ch)]]
        pen = SVGPathPen(gs)
        glyph.draw(TransformPen(pen, (scale, 0, 0, -scale, cursor, 0)))
        commands.append(pen.getCommands())
        bounds = BoundsPen(gs)
        glyph.draw(bounds)
        x0, y0, x1, y1 = bounds.bounds
        boxes.append((cursor + x0 * scale, -y1 * scale, cursor + x1 * scale, -y0 * scale))
        cursor += glyph.width * scale + 18
    left = min(b[0] for b in boxes)
    top = min(b[1] for b in boxes)
    right = max(b[2] for b in boxes)
    bottom = max(b[3] for b in boxes)
    tx = C - (left + right) / 2
    ty = C - (top + bottom) / 2
    return (
        f'<g transform="translate({tx:.1f} {ty:.1f})">'
        f'<path fill="{INK}" fill-rule="evenodd" d="{" ".join(commands)}"/></g>'
    )


def about():
    raw = open(SYMBOL, encoding="utf-8").read()
    match = re.search(r'viewBox="([^"]+)"', raw)
    vb = [float(n) for n in match.group(1).replace(",", " ").split()]
    body = re.search(r"<svg\b[^>]*>(.*)</svg>", raw, re.S).group(1)
    body = re.sub(r"<title>.*?</title>", "", body, flags=re.S)
    body = body.replace("#111111", INK).replace("#111", INK)
    target = 620
    scale = target / vb[2]
    drawn_h = vb[3] * scale
    tx = C - target / 2 - vb[0] * scale
    ty = C - drawn_h / 2 - vb[1] * scale
    return f'<g transform="translate({tx:.1f} {ty:.1f}) scale({scale:.4f})">{body}</g>'


covers = [
    ("01-work", window()),
    ("02-about", about()),
    ("03-services", services()),
    ("04-reviews", reviews()),
    ("05-faq", question()),
    ("06-contact", arrow()),
    ("07-projects", projects()),
    ("08-websites", websites()),
    ("09-freecodes", code_mark()),
]

for name, art in covers:
    cover(name, art)
    print(name)

# A row, each cover shown in the circle Instagram uses.
cell = 280
pad = 36
row_w = pad + len(covers) * (cell + pad)
scale = cell / SIZE
row = [
    f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {row_w} {cell + pad * 2}" '
    f'width="{row_w}" height="{cell + pad * 2}">',
    '<rect width="100%" height="100%" fill="#f3f3f1"/>',
]
for i, (_, art) in enumerate(covers):
    x = pad + i * (cell + pad)
    y = pad
    row.append(
        f'<g transform="translate({x} {y}) scale({scale:.5f})">'
        f'<rect width="{SIZE}" height="{SIZE}" fill="{NIGHT}"/>{art}</g>'
    )
row.append("</svg>")
with open(os.path.join(OUT, "preview.svg"), "w", encoding="utf-8") as handle:
    handle.write("\n".join(row))
print("preview")
