# 0.79 들판 도트 묶기 (회차 109): assets/dot-src/{objects,field,gates,castle} → assets/dot/world/<묶음>.png + .json
# 묶음 = objects 하위 폴더 이름(chest·gem·…) + tile + deco + gates + castle
# 키 = 파일 이름에서 묶음 이름·번호를 뺀 동작 (예: chest_shine_2 → shine 2장째), 타일·장식은 파일마다 키 1개(번호까지 키)
# json: 키 → [y0, 칸 폭, 칸 높이, 장 수, 발바닥 줄(그림이 있는 맨 아래 줄 + 1), 그림 윗줄]
# GPT 재작업본이 오면 같은 이름으로 덮어쓴 뒤 이 스크립트만 다시 실행
import glob, json, os, re
from PIL import Image
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SRC = os.path.join(ROOT, 'assets/dot-src')
out = os.path.join(ROOT, 'assets/dot/world'); os.makedirs(out, exist_ok=True)
SETS = {}   # 묶음 → [(키, 장 번호, 파일)]
def add(nm, key, n, f): SETS.setdefault(nm, []).append((key, n, f))
for d in sorted(glob.glob(os.path.join(SRC, 'objects/*/'))):
    nm = os.path.basename(d.rstrip('/'))
    for f in glob.glob(d + '*.png'):
        m = re.match(rf'{nm}_(.+)_(\d+)\.png$', os.path.basename(f))
        if m: add(nm, m.group(1), int(m.group(2)), f)
for f in glob.glob(os.path.join(SRC, 'field/*.png')):
    m = re.match(r'(tile|deco)_(.+_\d+)\.png$', os.path.basename(f))
    if m: add(m.group(1), m.group(2), 1, f)
for f in glob.glob(os.path.join(SRC, 'gates/*/*.png')):
    m = re.match(r'gate_(.+)_(\d+)\.png$', os.path.basename(f))
    if m: add('gates', m.group(1), int(m.group(2)), f)
for f in glob.glob(os.path.join(SRC, 'castle/*.png')):
    m = re.match(r'castle_(.+)_(\d+)\.png$', os.path.basename(f))
    if m: add('castle', m.group(1), int(m.group(2)), f)
for nm, items in sorted(SETS.items()):
    fr = {}
    for k, n, f in items: fr.setdefault(k, []).append((n, f))
    rows = []; W = 0; H = 0
    for k in sorted(fr):
        ims = [Image.open(f).convert('RGBA') for _, f in sorted(fr[k])]
        w, h = ims[0].size
        foot = max((im.getbbox() or (0, 0, 0, h))[3] for im in ims); top = min((im.getbbox() or (0, 0, 0, 0))[1] for im in ims)
        rows.append((k, ims, w, h, foot, top)); W = max(W, w * len(ims)); H += h
    sheet = Image.new('RGBA', (W, H)); y = 0; meta = {}
    for k, ims, w, h, foot, top in rows:
        for i, im in enumerate(ims): sheet.paste(im, (i * w, y))
        meta[k] = [y, w, h, len(ims), foot, top]; y += h
    sheet.save(os.path.join(out, nm + '.png'), optimize=True)
    json.dump(meta, open(os.path.join(out, nm + '.json'), 'w'))
    print(nm, ' '.join(f'{k}:{v[3]}' for k, v in meta.items()), sheet.size)
