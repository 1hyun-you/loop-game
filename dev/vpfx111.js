// 회차 111 6명 이펙트 화면 점검 (도적 vpfx78과 같은 틀, 인물 공용)
// 사용: NODE_PATH=$(npm root -g) node dev/vpfx111.js <인물 id> <키 목록 변수 이름> [출력 폴더]
//   굽기 완료·장면 캡처(전용 무기 발현·각성, 궁극기 3종, 연성 7종)·화면 밖 적만 있을 때 연성 미발동·페이지 오류
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), http = require('http');
const ROOT = path.resolve(__dirname, '..'), PORT = +(process.env.PORT || 48411), HERO = process.argv[2], KEYS = process.argv[3], OUT = process.argv[4] || '/tmp/vpfx111/' + HERO;
fs.mkdirSync(OUT, { recursive: true });
const SERVER = http.createServer((q, s) => { const u = decodeURIComponent((q.url || '/').split('?')[0]), f = path.join(ROOT, u); if (/\.(png|woff2|webmanifest)$/.test(u) && fs.existsSync(f)) return s.end(fs.readFileSync(f)); s.setHeader('content-type', 'text/html; charset=utf-8'); s.end(fs.readFileSync(path.join(ROOT, 'index.html'))); });
(async () => {
  await new Promise(r => SERVER.listen(PORT, '127.0.0.1', r));
  const b = await chromium.launch({ args: ['--disable-gpu'] }), p = await (await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(`http://127.0.0.1:${PORT}/`); await p.waitForTimeout(1500);
  await p.evaluate(([HERO, KEYS]) => {
    window.T = { HERO, KEYS: eval(KEYS) };
    const settle = () => { let g = 0; while (STATE.mode !== 'play' && g++ < 20) { if (STATE.mode === 'talk') { if (typeof dlgTap === 'function') dlgTap(); else STATE.mode = 'play'; } else if (STATE.mode === 'select' && G.sel) { if (G.sel.kind === 'keep' && typeof pickKeep60 === 'function') pickKeep60(0); else pickCard(0); } else STATE.mode = 'play'; } hideUI(); };
    T.settle = settle;
    const K = Object.keys(TOUGH60).filter(k => ENEMIES[k]);
    T.cine = () => { for (let i = 0; i < 900 && ((G.h47 && G.h47.cine) || STATE.mode !== 'play'); i++) { settle(); step(1 / 60); } };
    T.fresh = () => { STATE.dev.speed = 0; SETTINGS.dlgAuto = true; STATE.dev.auto = false; STATE.dev.god = true; newRun(); STATE.mode = 'play'; hideUI(); G.sel = null; G.storyOn = true; for (let i = 0; i < 60; i++) { settle(); step(1 / 60); }
      const W = HERO60[HERO].wpn; G.p.weapons = G.p.weapons.filter(w => w.id === W); applyHero60(HERO); settle(); T.cine(); for (let f = 0; f < 6000 && Object.values(PFX72.state).some(s => s.st === 'q' || s.st === 'b'); f++) PFX72.bake(4); };
    T.fix = (pts, mv) => { G.enemies.length = 0; for (const [dx, dy] of pts) { const e = makeEnemy(K[0], G.p.x + dx, G.p.y + dy); if (e) { if (!mv) e.spd = 0; e.hp = e.mhp = e.maxHp = 1e7; } } };
    T.fuse = id => { G.p.weapons.push({ id, lvl: 5, t: 0.2 }); applyFuse60(id); settle(); T.cine(); for (const w of G.p.weapons) w.t = 1e9; for (let i = 0; i < 360; i++) { settle(); step(1 / 60); } G.fx.length = 0; };
    T.quiet = () => { for (const w of G.p.weapons) w.t = 1e9; for (let i = 0; i < 120; i++) step(1 / 60); G.fx.length = 0; };
    T.go = id => { for (const w of G.p.weapons) if (!id || w.id === id || (id === 'base' && w.base)) w.t = 0.01; };
    T.base = (br, aw) => { const w = baseW(); w.br = br || null; w.aw = aw || null; w.lvl = 5; w.rn = 0; if (typeof recalc === 'function') recalc(); };
    T.ult = k => { if (k) { applyAw60(k); T.cine(); } T.quiet(); G.p.ult = JOB_CFG.ultNeed; useUlt(); };
  }, [HERO, KEYS]);
  const bake = await p.evaluate(() => { T.fresh(); return Object.fromEntries(T.KEYS.map(k => [k, PFX72.state[k] && PFX72.state[k].st])); });
  const badB = Object.entries(bake).filter(([, v]) => v !== 'ok'); console.log('굽기', badB.length ? 'FAIL ' + JSON.stringify(badB) : 'ok ' + Object.keys(bake).length + '종');
  const shot = async nm => { await p.evaluate(() => { T.settle(); render(); }); await p.screenshot({ path: path.join(OUT, nm + '.png') }); };
  const scene = async (nm, setup, times) => { if (process.env.ONLY && !nm.includes(process.env.ONLY)) return; try { await p.evaluate(setup); for (const [i, t] of times.entries()) { await p.evaluate(t => { const t0 = G.time; let g = 0; while (G.time - t0 < t && g++ < 4000) { T.settle(); step(1 / 240); } }, t); await shot(nm + '_' + i); } console.log(nm, await p.evaluate(() => PFX72.count())); } catch (e) { console.log(nm, 'ERR', e.message.slice(0, 200)); errs.push(nm + ': ' + e.message.slice(0, 200)); } };
  const ring = [[70, -20], [60, 40], [-70, 30], [20, -80], [-40, -60], [110, 10]];
  const extra = process.env.EXTRA || '';
  for (const [nm, br, aw] of [['a_base', '', ''], ['b_brA', 'A', ''], ['c_awA', 'A', 'A'], ['d_brB', 'B', ''], ['e_awB', 'B', 'B']])
    await scene(nm, `T.fresh(); ${extra} T.base('${br}', '${aw}'); T.quiet(); T.fix(${JSON.stringify(ring)}); for (let i = 0; i < 6; i++) { T.go('base'); for (let j = 0; j < 90; j++) step(1/60); } T.go('base');`, [0.12, 0.35, 0.9]);
  for (const k of ['', 'A', 'B']) await scene('f_ult' + (k || '0'), `T.fresh(); ${extra} T.ult('${k}'); T.fix(${JSON.stringify(ring)}, 1);`, [0.2, 0.6, 1.6]);
  for (const k of ['A', 'B']) await scene('g_job' + k, `T.fresh(); ${extra} applyAw60('${k}'); T.cine(); T.quiet(); T.fix(${JSON.stringify(ring)}); for (let i = 0; i < 4; i++) { T.go('base'); for (let j = 0; j < 60; j++) step(1/60); } T.go('base');`, [0.2, 0.6]);
  const ids = ['cleave', 'dagger', 'arrow', 'turret', 'fireball', 'lamp', 'bell', 'thorn'].filter(id => id !== (process.env.WPN || ''));
  const pts = { cleave: [[90, 0], [-60, 90], [80, 40]], dagger: ring, arrow: [[150, 10], [200, -20], [120, 60]], turret: [[60, 0], [-50, 40], [90, -30]], fireball: [[120, 30], [90, -40]], lamp: [[100, 20], [60, -50]], bell: [[70, 10], [-50, 60], [20, -90]], thorn: [[110, 0], [150, 40], [130, -40]] };
  for (const id of ids) await scene('i_' + id, `T.fresh(); ${extra} if (FUSE60[T.HERO][${JSON.stringify(id)}]) { T.fuse('${id}'); T.quiet(); T.fix(${JSON.stringify(pts[id])}); T.go('${id}'); }`, [0.15, 0.45, 1.5]);
  // 화면 밖(사거리 안) 적만 있으면 연성이 발동하지 않아야 함 (REWORK 1-2, 모든 인물)
  const vis = await p.evaluate(ids => { const r = {}; for (const id of ids) { if (!FUSE60[T.HERO][id]) continue; T.fresh(); T.fuse(id); G.enemies.length = 0; const e = makeEnemy(Object.keys(TOUGH60).filter(k => ENEMIES[k])[0], G.p.x, G.p.y + VIEW.cameraH * 0.6 + 30); if (e) { e.spd = 0; e.hp = e.maxHp = 1e7; } gridBuild(G.enemies); const w = G.p.weapons.find(x => x.id === id); let v; try { v = FUSE60[T.HERO][id].fire(w, wStats(w)); } catch (er) { v = 'ERR ' + er.message; } r[id] = v === undefined ? 'undef' : v; } return r; }, ids);
  console.log('화면 밖 적만 있을 때 연성 반환값', JSON.stringify(vis));
  console.log('페이지 오류', errs.length, errs.slice(0, 5));
  await b.close(); SERVER.close();
})();
