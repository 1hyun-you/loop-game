// 0.76 인물 도트 묶음 → 결합본용 데이터 (회차 106) — 원본 묶기: python3 dev/dot/pack_heroes.py / 0.80 새 그림체: python3 dev/dot/pack_heroes.py v2 → DOT_HERO_DATA2 (회차 111)
const fs = require('node:fs'), path = require('node:path');
function pack(sub) {
  const dir = path.resolve(__dirname, '../assets/dot/' + sub), D = {}; if (!fs.existsSync(dir)) return D;
  for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.json'))) {
    const j = f.replace('.json', '');
    D[j] = { src: 'data:image/png;base64,' + fs.readFileSync(path.join(dir, j + '.png')).toString('base64'), map: JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')) };
  }
  return D;
}
process.stdout.write('const DOT_HERO_DATA = ' + JSON.stringify(pack('heroes')) + ';\nconst DOT_HERO_DATA2 = ' + JSON.stringify(pack('heroes2')) + ';\n');
