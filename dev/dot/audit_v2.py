"""assets/dot-v2 규격 점검 (회차 112). 사용: python3 -I dev/dot/audit_v2.py > 결과"""
import os, sys, json
from PIL import Image
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'assets')
V2, SRC = os.path.join(R, 'dot-v2'), os.path.join(R, 'dot-src')
SKIP = ('preview', 'compare', 'tiles_2x2')
def pngs(d):
    if not os.path.isdir(d): return None
    return sorted(f for f in os.listdir(d) if f.endswith('.png') and not f.startswith(SKIP))
def info(p):
    im = Image.open(p); mode = im.mode; im = im.convert('RGBA'); w, h = im.size
    px = im.load(); al = set(); cols = set(); minx = miny = 10**9; maxx = maxy = -1; trans = 0
    for y in range(h):
        for x in range(w):
            r, g, b, a = px[x, y]; al.add(a)
            if a == 0: trans += 1; continue
            if a == 255: cols.add((r, g, b))
            minx = min(minx, x); maxx = max(maxx, x); miny = min(miny, y); maxy = max(maxy, y)
    semi = sorted(a for a in al if a not in (0, 255))
    marg = min(minx, miny, w-1-maxx, h-1-maxy) if maxx >= 0 else None
    mag = sum(1 for (r,g,b) in cols if r > 180 and b > 150 and g < 110)
    return dict(w=w, h=h, mode=mode, colors=len(cols), semi=len(semi), trans=trans, foot=maxy, margin=marg, magenta=mag)
out = []
for root, dirs, files in os.walk(V2):
    dirs.sort(); rel = os.path.relpath(root, V2)
    if rel.startswith('_style'): continue
    v = pngs(root)
    if not v and not any(f.endswith('.md') for f in files): continue
    s = pngs(os.path.join(SRC, rel)) or []
    row = dict(dir=rel, n=len(v or []), src=len(s), missing=[f for f in s if f not in (v or [])],
               extra=[f for f in (v or []) if f not in s] if s else [],
               preview=os.path.exists(os.path.join(root, 'preview.png')),
               note=os.path.exists(os.path.join(root, 'note.md')), files={})
    for f in v or []:
        row['files'][f] = info(os.path.join(root, f))
        sp = os.path.join(SRC, rel, f)
        if os.path.exists(sp):
            w, h = Image.open(sp).size; row['files'][f]['src'] = [w, h]
    out.append(row)
json.dump(out, sys.stdout, ensure_ascii=False)
