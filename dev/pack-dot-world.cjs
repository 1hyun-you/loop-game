// 0.79 들판 도트 묶음 → 결합본용 데이터 (회차 109) — 원본 묶기: python3 dev/dot/pack_world.py
const fs = require('node:fs'), path = require('node:path');
const dir = path.resolve(__dirname, '../assets/dot/world'), D = {};
for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.json'))) {
  const j = f.replace('.json', '');
  D[j] = { src: 'data:image/png;base64,' + fs.readFileSync(path.join(dir, j + '.png')).toString('base64'), map: JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')) };
}
process.stdout.write('const DOT_WORLD_DATA = ' + JSON.stringify(D) + ';\n');
