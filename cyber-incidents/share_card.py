#!/usr/bin/env python3
"""Redraw the chart in share-card.png from data.js (run after refresh.py; needs Pillow and Liberation Sans).
Header and legend pixels are kept as they are. Then raise ?v=N on share-card.png in index.html
(and in tools/social_cards.json if listed there) so chat apps fetch the new image."""
import json, math, os
from PIL import Image, ImageDraw, ImageFont
here = os.path.dirname(os.path.abspath(__file__))
D = json.loads(open(os.path.join(here, 'data.js'), encoding='utf-8').read().split('=', 1)[1].rstrip().rstrip(';'))
S = 4
card = os.path.join(here, 'share-card.png')
base = Image.open(card).convert('RGB')
big = base.resize((1200*S, 630*S), Image.LANCZOS)
g = ImageDraw.Draw(big)
box = (40, 220, 1160, 594)
g.rectangle([v*S for v in box], fill='#ffffff')
FONT = '/usr/share/fonts/truetype/liberation2/LiberationSans-Regular.ttf'
def text(x, y, t, size, anchor='ls'):
    g.text((x*S, y*S), t, font=ImageFont.truetype(FONT, size*S), fill='#747577', anchor=anchor)
months = D['months']; n = len(months)
end = ['January','February','March','April','May','June','July','August','September','October','November','December'][int(months[-1][5:]) - 1] + ' ' + months[-1][:4]
text(48, 242, f"Monthly level against each measure's 2025 average. January 2022 to {end}.", 18)
top = max(v / D['base'][k] for k in ['vuln','ai','ransom','kev','breach'] for v in D[k] if v is not None)
hi = max(8, 4 * math.ceil(top / 4))
X0, X1, Y0 = 102, 1146, 553
x = lambda m: X0 + (X1 - X0) * m / n
y = lambda v: Y0 - 290 * v / hi
for i in range(5):
    t = hi * i // 4
    g.line([X0*S, y(t)*S, X1*S, y(t)*S], fill='#e6e7eb', width=int(1.5*S))
    text(92, y(t) + 7, f'{t}\u00d7', 20, 'rs')
for k in range(math.ceil(n / 12)):
    if n - k*12 >= 3: text(x(k*12 + min(12, n - k*12) / 2), 581, str(2022 + k), 21, 'ms')
for k, col, w in [('breach','#1f7f8f',3.5), ('kev','#7d57a8',3.5), ('ransom','#d9820f',3.5), ('ai','#17181e',6), ('vuln','#d73a42',6)]:
    pts = []
    for i, v in enumerate(D[k]):
        if v is None: continue
        v /= D['base'][k]
        pts += [(x(i), y(v)), (x(i+1), y(v))] if k == 'breach' else [(x(i+.5), y(v))]
    p = [(a*S, b*S) for a, b in pts]
    g.line(p, fill=col, width=int(w*S), joint='curve')
    r = w*S/2
    for a, b in (p[0], p[-1]): g.ellipse([a-r, b-r, a+r, b+r], fill=col)
base.paste(big.resize((1200, 630), Image.LANCZOS).crop(box), box[:2])
base.save(card, optimize=True)
