# 0.76 인물 도트 묶기 (회차 106) / 0.80: 인자 v2 = 새 그림체 assets/dot-v2 → assets/dot/heroes2 (회차 111): assets/dot-src/<인물>/gpt_dot/<인물>_<동작>_<방향>_<번호>.png → assets/dot/heroes/<인물>.png + .json
# 동작 키 = '<동작>_<방향>' (드루이드는 '<형태>_<동작>_<방향>'), 한 줄 = 한 동작, 칸 크기는 그 동작 그림 크기(64 또는 80)
import glob, json, os, re, sys
from PIL import Image
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
JOBS = ['blank', 'berserker', 'rogue', 'archer', 'engineer', 'pyromancer', 'necromancer', 'priest', 'druid']
V2 = len(sys.argv) > 1 and sys.argv[1] == 'v2'; SRC = 'assets/dot-v2' if V2 else 'assets/dot-src'
out = os.path.join(ROOT, 'assets/dot/heroes2' if V2 else 'assets/dot/heroes'); os.makedirs(out, exist_ok=True)
for j in JOBS:
    fr = {}
    for f in glob.glob(os.path.join(ROOT, f'{SRC}/{j}/gpt_dot/{j}_*.png')):
        m = re.match(rf'{j}_(.+)_(\d+)\.png$', os.path.basename(f))
        if not m or 'preview' in f: continue
        fr.setdefault(m.group(1), []).append((int(m.group(2)), f))
    keys = sorted(fr); W = 0; H = 0; rows = []
    for k in keys:
        ims = [Image.open(f).convert('RGBA') for _, f in sorted(fr[k])]
        w, h = ims[0].size; rows.append((k, ims, w, h)); W = max(W, w * len(ims)); H += h
    sheet = Image.new('RGBA', (W, H)); y = 0; meta = {}
    for k, ims, w, h in rows:
        for i, im in enumerate(ims): sheet.paste(im, (i * w, y))
        meta[k] = [y, w, h, len(ims)]; y += h
    sheet.save(os.path.join(out, j + '.png'), optimize=True)
    json.dump(meta, open(os.path.join(out, j + '.json'), 'w'))
    print(j, len(keys), 'keys', sheet.size)
