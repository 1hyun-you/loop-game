// 0.78 도적 이펙트 화면 점검: 굽기 완료·장면 캡처·화면 밖 연성 미발동·페이지 오류 (회차 108)
// 사용: NODE_PATH=$(npm root -g) node dev/vpfx78.js [출력 폴더]
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), http = require('http');
const ROOT = path.resolve(__dirname, '..'), PORT = +(process.env.PORT || 48378), OUT = process.argv[2] || '/tmp/vpfx78';
fs.mkdirSync(OUT, { recursive: true });
const SERVER = http.createServer((q, s) => { const u = decodeURIComponent((q.url || '/').split('?')[0]), f = path.join(ROOT, u); if (/\.(png|woff2|webmanifest)$/.test(u) && fs.existsSync(f)) return s.end(fs.readFileSync(f)); s.setHeader('content-type', 'text/html; charset=utf-8'); s.end(fs.readFileSync(path.join(ROOT, 'index.html'))); });
(async () => {
  await new Promise(r => SERVER.listen(PORT, '127.0.0.1', r));
  const b = await chromium.launch({ args: ['--disable-gpu'] }), p = await (await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(`http://127.0.0.1:${PORT}/`); await p.waitForTimeout(1500);
  await p.evaluate(() => {
    window.T = {};
    const settle = () => { let g = 0; while (STATE.mode !== 'play' && g++ < 20) { if (STATE.mode === 'talk') { if (typeof dlgTap === 'function') dlgTap(); else STATE.mode = 'play'; } else if (STATE.mode === 'select' && G.sel) { if (G.sel.kind === 'keep') keepOk60(); else pickCard(0); } else { hideUI(); G.sel = null; STATE.mode = 'play'; } } };
    const K = Object.keys(TOUGH60).filter(k => ENEMIES[k]);
    T.cine = () => { for (let i = 0; i < 900 && ((G.h47 && G.h47.cine) || STATE.mode !== 'play'); i++) { settle(); step(1 / 60); } };
    T.fresh = () => { STATE.dev.speed = 0; SETTINGS.dlgAuto = true; STATE.dev.auto = false; STATE.dev.god = true; newRun(); STATE.mode = 'play'; hideUI(); G.sel = null; G.storyOn = true; for (let i = 0; i < 60; i++) { settle(); step(1 / 60); }
      G.p.weapons = G.p.weapons.filter(w => w.id === 'dagger'); applyHero60('rogue'); settle(); T.cine(); for (let f = 0; f < 4000 && Object.values(PFX72.state).some(s => s.st === 'q' || s.st === 'b'); f++) PFX72.bake(4); };
    T.fix = pts => { G.enemies.length = 0; for (const [dx, dy] of pts) { const e = makeEnemy(K[0], G.p.x + dx, G.p.y + dy); if (e) { e.spd = 0; e.hp = e.mhp = e.maxHp = 1e7; } } };
    T.fuse = id => { G.p.weapons.push({ id, lvl: 5, t: 0.2 }); applyFuse60(id); settle(); T.cine(); for (const w of G.p.weapons) w.t = 1e9; for (let i = 0; i < 360; i++) { settle(); step(1 / 60); } G.fx.length = 0; };   // 연성 획득 연출이 끝날 때까지
    T.quiet = () => { for (const w of G.p.weapons) w.t = 1e9; for (let i = 0; i < 120; i++) step(1 / 60); G.fx.length = 0; };
    T.go = id => { for (const w of G.p.weapons) if (!id || w.id === id || (id === 'dagger' && w.base)) w.t = 0.01; };
  });
  const bake = await p.evaluate(() => { T.fresh(); return Object.fromEntries(R78KEYS.map(k => [k, PFX72.state[k] && PFX72.state[k].st])); });
  const badB = Object.entries(bake).filter(([, v]) => v !== 'ok'); console.log('굽기', badB.length ? 'FAIL ' + JSON.stringify(badB) : 'ok ' + Object.keys(bake).length + '종');
  const shot = async nm => { await p.evaluate(() => render()); await p.screenshot({ path: path.join(OUT, nm + '.png') }); };
  const scene = async (nm, setup, times) => { if (process.env.ONLY && !nm.includes(process.env.ONLY)) return; await p.evaluate(setup); for (const [i, t] of times.entries()) { await p.evaluate(t => { const t0 = G.time; let g = 0; while (G.time - t0 < t && g++ < 4000) step(1 / 240); }, t); await shot(nm + '_' + i); } console.log(nm, await p.evaluate(() => PFX72.count())); };
  const ring = [[70, -20], [60, 40], [-70, 30], [20, -80], [-40, -60]];
  await scene('a_dagger_crit', `T.fresh(); R60C.crit = 1; T.quiet(); T.fix(${JSON.stringify(ring)}); T.go('dagger');`, [0.03, 0.17, 0.25]);
  await scene('b_flurry', `T.fresh(); R60C.crit = 0; const w = baseW(); w.br = 'A'; w.aw = 'A'; w.lvl = 5; w.rn = 5; T.quiet(); T.fix(${JSON.stringify(ring)}); T.go('dagger');`, [0.12, 0.2]);
  await scene('c_rift', `T.fresh(); R60C.crit = 1; const w = baseW(); w.br = 'B'; w.aw = 'B'; w.lvl = 5; w.rn = 4; T.quiet(); T.fix([[90, 0], [110, 30], [70, -30]]); T.go('dagger');`, [0.05, 0.3, 1.0]);
  await scene('d_awA_X', `T.fresh(); applyAw60('A'); T.cine(); R60C.crit = 1; T.quiet(); T.fix([[80, 0], [60, 50]]); T.go('dagger');`, [0.38, 0.12]);
  await scene('e_awB_wound', `T.fresh(); applyAw60('B'); T.cine(); R60C.crit = 1; T.quiet(); T.fix([[80, 0], [60, 50], [-60, 40]]); T.go('dagger');`, [0.4, 0.75]);
  await scene('f_issen', `T.fresh(); applyAw60('B'); T.cine(); R60C.crit = 0; T.quiet(); T.fix([[120, -40], [90, 30], [-80, 60], [40, -130], [150, 10]]); G.p.ult = JOB_CFG.ultNeed; useUlt();`, [0.05, 0.3, 0.15]);
  await scene('g_stealth', `T.fresh(); R60C.crit = 0; T.quiet(); T.fix(${JSON.stringify(ring)}); G.p.ult = JOB_CFG.ultNeed; useUlt(); for (let i = 0; i < 60; i++) { G.p.x += 1.5; step(1 / 60); }`, [0.1, 1.65]);
  await scene('h_clone', `T.fresh(); applyAw60('A'); T.cine(); R60C.crit = 0; T.quiet(); T.fix(${JSON.stringify(ring)}); G.p.ult = JOB_CFG.ultNeed; useUlt(); T.go('dagger');`, [0.3, 0.6]);
  const F = [['cleave', [[90, 0], [-60, 90], [80, 40]]], ['arrow', [[150, 10], [200, -20]]], ['turret', [[60, 0], [-50, 40]]], ['fireball', [[120, 30], [90, -40]]], ['lamp', [[100, 20], [60, -50]]], ['bell', [[70, 10], [-50, 60], [20, -90]]], ['thorn', [[110, 0], [150, 40], [130, -40]]]];
  for (const [id, pts] of F) await scene('i_' + id, `T.fresh(); R60C.crit = 1; T.fuse('${id}'); T.quiet(); T.fix(${JSON.stringify(pts)}); T.go('${id}');`, id === 'turret' ? [0.15, 2.0] : id === 'fireball' ? [0.18, 0.55] : id === 'bell' ? [0.12, 0.45] : [0.12, 0.3]);
  await scene('j_log_burst', `T.fresh(); R60C.crit = 0; T.fuse('turret'); T.quiet(); T.fix([[60, 0]]); T.go('turret'); for (let i = 0; i < 30; i++) step(1/60); const l = G.r62.logs[0]; if (l) l.t = 7.99;`, [0.05, 0.12]);
  // 화면 밖(사거리 안) 적만 있으면 연성이 발동하지 않아야 함 (광전사 0.75 결정 동일 적용, 숨죽인 파문은 반경 140이라 항상 화면 안)
  const vis = await p.evaluate(() => { const r = {}; for (const id of ['cleave', 'arrow', 'fireball', 'lamp']) { T.fresh(); T.fuse(id); G.enemies.length = 0; const e = makeEnemy(Object.keys(TOUGH60).filter(k => ENEMIES[k])[0], G.p.x, G.p.y + VIEW.cameraH * 0.6 + 30); if (e) { e.spd = 0; e.hp = e.maxHp = 1e7; } const w = G.p.weapons.find(x => x.id === id); r[id] = FUSE60.rogue[id].fire(w, wStats(w)); } return r; });
  const vOk = Object.values(vis).every(v => v === false); console.log('화면 밖 적만 있을 때 미발동', vOk ? 'ok' : 'FAIL', JSON.stringify(vis));
  console.log('페이지 오류', errs.length, errs.slice(0, 3));
  await b.close(); SERVER.close();
})();
