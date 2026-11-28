# 0.77 적 도트 묶기 (회차 107): assets/dot-src/{mobs,chiefs,gatekeepers,demonlord}/... → assets/dot/enemies/<묶음>.png + .json
# 묶음 = 폴더 이름(정예는 같은 묶음 안 'elite_' 키), 키 = 파일 이름에서 묶음 이름·번호를 뺀 동작 (예: elite_bat_move_2 → elite_move)
# json: 키 → [y0, 칸 폭, 칸 높이, 장 수, 발바닥 줄(그림이 있는 맨 아래 줄 + 1), 그림 윗줄]
import glob, json, os, re
from PIL import Image
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
out = os.path.join(ROOT, 'assets/dot/enemies'); os.makedirs(out, exist_ok=True)
SETS = {}
for grp in ['mobs', 'chiefs', 'gatekeepers']:
    for d in sorted(glob.glob(os.path.join(ROOT, f'assets/dot-src/{grp}/*/'))):
        SETS[os.path.basename(d.rstrip('/'))] = glob.glob(d + '**/*.png', recursive=True)
SETS['demonlord'] = glob.glob(os.path.join(ROOT, 'assets/dot-src/demonlord/*.png'))
for nm, files in SETS.items():
    fr = {}
    for f in files:
        b = os.path.basename(f)
        m = re.match(rf'(elite_)?{nm}_(.+)_(\d+)\.png$', b)
        if not m: continue
        fr.setdefault((m.group(1) or '') + m.group(2), []).append((int(m.group(3)), f))
    rows = []; W = 0; H = 0
    for k in sorted(fr):
        ims = [Image.open(f).convert('RGBA') for _, f in sorted(fr[k])]
        w, h = ims[0].size; foot = max((im.getbbox() or (0, 0, 0, h))[3] for im in ims); top = min((im.getbbox() or (0, 0, 0, 0))[1] for im in ims)
        rows.append((k, ims, w, h, foot, top)); W = max(W, w * len(ims)); H += h
    sheet = Image.new('RGBA', (W, H)); y = 0; meta = {}
    for k, ims, w, h, foot, top in rows:
        for i, im in enumerate(ims): sheet.paste(im, (i * w, y))
        meta[k] = [y, w, h, len(ims), foot, top]; y += h
    sheet.save(os.path.join(out, nm + '.png'), optimize=True)
    json.dump(meta, open(os.path.join(out, nm + '.json'), 'w'))
    print(nm, ' '.join(f'{k}:{v[3]}' for k, v in meta.items()), sheet.size)
