// 0.80 새 그림체 인물 도트 화면 점검 (회차 111): 인물 8명·흰 형체를 새 그림체(v2)·옛 도트(v1)로 같은 장면 캡처, 페이지 오류·묶음 준비 확인
// 사용: NODE_PATH=$(npm root -g) node dev/vdot111.js [출력 폴더]
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), http = require('http');
const ROOT = path.resolve(__dirname, '..'), PORT = +(process.env.PORT || 48412), OUT = process.argv[2] || '/tmp/vdot111';
fs.mkdirSync(OUT, { recursive: true });
const SERVER = http.createServer((q, s) => { const u = decodeURIComponent((q.url || '/').split('?')[0]), f = path.join(ROOT, u); if (/\.(png|woff2|webmanifest)$/.test(u) && fs.existsSync(f)) return s.end(fs.readFileSync(f)); s.setHeader('content-type', 'text/html; charset=utf-8'); s.end(fs.readFileSync(path.join(ROOT, 'index.html'))); });
(async () => {
  await new Promise(r => SERVER.listen(PORT, '127.0.0.1', r));
  const b = await chromium.launch({ args: ['--disable-gpu'] }), p = await (await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(`http://127.0.0.1:${PORT}/`); await p.waitForTimeout(1500);
  const ready = await p.evaluate(() => ({ v2: Object.keys(DOT76.S2).filter(j => DOT76.S2[j].ok), v1: Object.keys(DOT76.S1).filter(j => DOT76.S1[j].ok), def: DOT76.v2() }));
  console.log('묶음 준비', JSON.stringify(ready));
  await p.evaluate(() => {
    window.T = {};
    T.settle = () => { let g = 0; while (STATE.mode !== 'play' && g++ < 20) { if (STATE.mode === 'talk') { if (typeof dlgTap === 'function') dlgTap(); else STATE.mode = 'play'; } else if (STATE.mode === 'select' && G.sel) pickCard(0); else STATE.mode = 'play'; } hideUI(); };
    T.fresh = (job, mode) => { SETTINGS.dot76 = mode; STATE.dev.speed = 0; SETTINGS.dlgAuto = true; STATE.dev.auto = false; STATE.dev.god = true; newRun(); STATE.mode = 'play'; hideUI(); G.sel = null; G.storyOn = true;
      for (let i = 0; i < 60; i++) { T.settle(); step(1 / 60); }
      if (job) { applyHero60(job); T.settle(); for (let i = 0; i < 900 && ((G.h47 && G.h47.cine) || STATE.mode !== 'play'); i++) { T.settle(); step(1 / 60); } }
      G.enemies.length = 0; G.fx.length = 0; for (const w of G.p.weapons) w.t = 1e9; for (let i = 0; i < 90; i++) { T.settle(); step(1 / 60); } G.fx.length = 0; };
  });
  const jobs = ['', 'berserker', 'rogue', 'archer', 'engineer', 'pyromancer', 'necromancer', 'priest', 'druid'];
  for (const mode of ['v2', 'v1']) for (const j of jobs) {
    for (const [nm, setup] of [['idle', ''], ['walk', 'G.p.moving = true; INPUT.active = true; INPUT.dx = 1; INPUT.dy = 0; INPUT.mag = 1;']]) {
      await p.evaluate(([j, mode, setup]) => { T.fresh(j, mode); if (setup) { eval(setup); for (let i = 0; i < 10; i++) step(1 / 60); } render(); }, [j, mode, setup]);
      await p.screenshot({ path: path.join(OUT, `${mode}_${j || 'blank'}_${nm}.png`), clip: { x: 195 - 60, y: 422 - 80, width: 120, height: 130 } });
      await p.evaluate(() => { INPUT.active = false; });
    }
  }
  // 드루이드 곰 (변신 뒤)
  for (const mode of ['v2', 'v1']) { await p.evaluate(mode => { T.fresh('druid', mode); shift68(); for (let i = 0; i < 30; i++) step(1 / 60); render(); }, mode); await p.screenshot({ path: path.join(OUT, `${mode}_druid_bear.png`), clip: { x: 195 - 60, y: 422 - 80, width: 120, height: 130 } }); }
  console.log('페이지 오류', errs.length, errs.slice(0, 3));
  await b.close(); SERVER.close();
})();
