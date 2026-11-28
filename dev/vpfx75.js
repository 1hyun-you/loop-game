// 0.75 광전사 이펙트 마무리 화면 점검: 투기살 검기 3개·피의 갈증·대지 분쇄 정원·칼무덤 돔·화면 안 대상 (회차 106)
// 사용: NODE_PATH=$(npm root -g) node dev/vpfx75.js [출력 폴더]
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), http = require('http');
const ROOT = path.resolve(__dirname, '..'), PORT = +(process.env.PORT || 48375), OUT = process.argv[2] || '/tmp/vpfx75';
fs.mkdirSync(OUT, { recursive: true });
const SERVER = http.createServer((q, s) => { const u = decodeURIComponent((q.url || '/').split('?')[0]), f = path.join(ROOT, u); if (/\.(png|woff2|webmanifest)$/.test(u) && fs.existsSync(f)) return s.end(fs.readFileSync(f)); s.setHeader('content-type', 'text/html; charset=utf-8'); s.end(fs.readFileSync(path.join(ROOT, 'index.html'))); });
(async () => {
  await new Promise(r => SERVER.listen(PORT, '127.0.0.1', r));
  const b = await chromium.launch({ args: ['--disable-gpu'] }), p = await (await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(`http://127.0.0.1:${PORT}/`); await p.waitForTimeout(1500);
  await p.evaluate(() => {
    window.T72 = {};
    const settle = () => { let g = 0; while (STATE.mode !== 'play' && g++ < 20) { if (STATE.mode === 'talk') { if (typeof dlgTap === 'function') dlgTap(); else STATE.mode = 'play'; } else if (STATE.mode === 'select' && G.sel) pickCard(0); else { hideUI(); G.sel = null; STATE.mode = 'play'; } } };
    const T = Object.keys(TOUGH60).filter(k => ENEMIES[k]).slice(0, 3);
    T72.crowd = (n = 12, R = 60) => { for (let i = 0; i < n; i++) { const a = i / n * 6.283, r = R + (i % 3) * 40; makeEnemy(T[i % T.length], G.p.x + Math.cos(a) * r, G.p.y + Math.sin(a) * r); } };
    T72.run = sec => { for (let i = 0; i < Math.round(sec * 60); i++) { settle(); step(1 / 60); if (G.result) { G.result = null; G.endT = 0; } } render(); };
    T72.fresh = () => { STATE.dev.speed = 0; SETTINGS.dlgAuto = true; STATE.dev.auto = false; STATE.dev.god = true; newRun(); STATE.mode = 'play'; hideUI(); G.sel = null; G.storyOn = true; T72.run(1); applyHero60('berserker'); settle(); for (let f = 0; f < 3000 && Object.values(PFX72.state).some(s => s.st === 'q' || s.st === 'b'); f++) PFX72.bake(4); };
    T72.settle = settle; T72.clear = () => { let g = 0; while (g++ < 3000 && ((G.h47 && G.h47.cine) || STATE.mode !== 'play')) { settle(); step(1 / 60); } };
  });
  // 1. 굽기: 4ms씩 나눠 구워 전부 끝나는지, 걸린 프레임 수
  const bake = await p.evaluate(() => { T72.fresh(); let f = 0; const t0 = performance.now(); while (f < 3000 && Object.values(PFX72.state).some(s => s.st === 'q' || s.st === 'b')) { PFX72.bake(4); f++; } return { frames: f, ms: Math.round(performance.now() - t0), st: Object.fromEntries(Object.entries(PFX72.state).map(([k, s]) => [k, s.st + (s.cv ? ' ' + s.cv.width + 'x' + s.cv.height : '')])) }; });
  console.log('굽기', JSON.stringify(bake));
  const shot = async (nm) => { await p.evaluate(() => render()); await p.screenshot({ path: path.join(OUT, nm + '.png') }); };
  const scene = async (nm, setup, times) => { await p.evaluate(setup); for (const [i, t] of times.entries()) { await p.evaluate(t => T72.run(t), t); console.log(' ', await LG()); await shot(nm + '_' + i); } };
  const F = ids => `T72.fresh(); for (const id of ${JSON.stringify(ids)}) { G.p.weapons.push({ id, lvl: 5, t: 0.2 }); applyFuse60(id); T72.settle(); }`;
  const FIX = (pts) => `G.enemies.length = 0; const T = Object.keys(TOUGH60).filter(k => ENEMIES[k]); for (const [dx, dy] of ${JSON.stringify(pts)}) { const e = makeEnemy(T[0], G.p.x + dx, G.p.y + dy); if (e) { e.spd = 0; e.hp = e.maxHp = 1e7; } }`;
  const only = id => `T72.fresh(); G.p.weapons.push({ id: '${id}', lvl: 5, t: 0.2 }); applyFuse60('${id}'); T72.settle(); for (const w of G.p.weapons) w.t = 1e9; T72.clear(); for (const w of G.p.weapons) if (w.id === '${id}') w.t = 0.2;`;
  const hold = `T72.clear(); for (const w of G.p.weapons) w.t = 1e9; for (const e of G.enemies) { e.spd = 0; e.frz = 99; } for (let i = 0; i < 180; i++) step(1 / 60); G.fx.length = 0;`;
  const shotAt = async (nm, setup, times) => { await p.evaluate(setup); await p.evaluate(() => { STATE.dev.speed = 0; }); const LG = () => p.evaluate(() => JSON.stringify({  n: PFX72.count(), t: +G.time.toFixed(2), cine: !!(G.h47 && G.h47.cine), mode: STATE.mode, job: G.p.job, b: (G.b60 && G.b60.bolts.length) })); console.log(nm, await LG());  for (const [i, t] of times.entries()) { await p.evaluate(t => { const t0 = G.time; let g = 0; while (G.time - t0 < t && g++ < 2000) { step(1 / 240); } render(); }, t); console.log(' ', await LG()); await shot(nm + '_' + i); } };
  await shotAt('a_bolt', new Function(only('arrow') + FIX([[170, -30], [150, 40], [200, 10], [-140, 80]]) + hold + "; const w = G.p.weapons.find(x => x.id === 'arrow'); boltFire60(w, wStats(w), 24, 1);"), [0.08, 0.1]);
  await shotAt('b_giant', new Function(only('arrow') + FIX([[170, -30], [150, 40], [200, 10]]) + hold + "; giantBolt60(G.p.weapons.find(x => x.id === 'arrow'));"), [0.1, 0.1]);
  await shotAt('c_drain', new Function(only('lamp') + FIX([[90, -30], [-60, 50], [40, 110]]) + hold + "; const w = G.p.weapons.find(x => x.id === 'lamp'); fDrain60(w, wStats(w));"), [0.05]);
  await shotAt('d_slam', () => { T72.fresh(); T72.crowd(12, 90); for (const w of G.p.weapons) w.t = 1e9; G.p.ult = JOB_CFG.ultNeed; useUlt(); }, [0.42, 0.25]);
  await shotAt('e_grave', new Function(only('turret') + FIX([[60, 0], [-80, 40], [20, 90]]) + '; T72.run(1.2);' + hold), [0.05, 0]);
  await p.evaluate(() => { for (const g of G.b60.graves) { g.pop = 0.3; g.bu = 9; } }); await shot('e_grave_pop');
  await shotAt('f_grave_rage', new Function(only('turret') + FIX([[60, 0], [-80, 40]]) + '; T72.run(1.2); G.b60.fury = 99; furyGain60(5);' + hold), [1.0]);
  // 화면 안 대상: 화면 밖(사거리 안) 적만 있으면 연성이 발동하지 않아야 함
  const vis = await p.evaluate(new Function(`const r = {}; for (const id of ['dagger','arrow','turret','fireball','lamp','bell','thorn']) { ${'T72.fresh();'} G.p.weapons.push({ id, lvl: 5, t: 0.2 }); applyFuse60(id); T72.settle(); G.enemies.length = 0; const T = Object.keys(TOUGH60).filter(k => ENEMIES[k]); const e = makeEnemy(T[0], G.p.x, G.p.y + VIEW.cameraH * 0.6 + 30); if (e) { e.spd = 0; e.hp = e.maxHp = 1e7; } const f = FUSE60.berserker[id], w = G.p.weapons.find(x => x.id === id); r[id] = f.fire(w, wStats(w)); } return r;`));
  console.log('화면 밖 적만 있을 때 발동 결과(false = 미발동)', JSON.stringify(vis), 'cameraH', await p.evaluate(() => VIEW.cameraH));
  console.log('굽기 상태', JSON.stringify(await p.evaluate(() => Object.fromEntries(['wave', 'quake', 'dome', 'domeOn', 'drain'].map(k => [k, PFX72.state[k] && PFX72.state[k].st])))));
  console.log('페이지 오류', errs.length, errs.slice(0, 3));
  await b.close(); SERVER.close();
})();
