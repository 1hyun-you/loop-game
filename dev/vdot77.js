// 0.77 적 도트 화면 점검 (회차 107): 잡몹·정예·젤리 새끼·거대 몹·우두머리·수문장·마왕 장면 캡처 + 동작 키 판독 + 옛 그림 전환 + 페이지 오류
// 사용: NODE_PATH=$(npm root -g) node dev/vdot77.js [출력 폴더]
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), http = require('http');
const ROOT = path.resolve(__dirname, '..'), PORT = +(process.env.PORT || 48377), OUT = process.argv[2] || '/tmp/vdot77';
fs.mkdirSync(OUT, { recursive: true });
const SERVER = http.createServer((q, s) => { const u = decodeURIComponent((q.url || '/').split('?')[0]), f = path.join(ROOT, u); if (/\.(png|woff2|webmanifest)$/.test(u) && fs.existsSync(f)) return s.end(fs.readFileSync(f)); s.setHeader('content-type', 'text/html; charset=utf-8'); s.end(fs.readFileSync(path.join(ROOT, 'index.html'))); });
let pass = 0, fail = 0; const ok = (nm, v, info = '') => { v ? pass++ : fail++; console.log((v ? '  ✔ ' : '  ✘ ') + nm + (info ? ' — ' + info : '')); };
(async () => {
  await new Promise(r => SERVER.listen(PORT, '127.0.0.1', r));
  const b = await chromium.launch({ args: ['--disable-gpu'] }), p = await (await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(`http://127.0.0.1:${PORT}/`); await p.waitForTimeout(1500);
  await p.evaluate(() => {
    window.T = {};
    const settle = () => { let g = 0; while (STATE.mode !== 'play' && g++ < 20) { if (STATE.mode === 'talk') { if (typeof dlgTap === 'function') dlgTap(); else STATE.mode = 'play'; } else if (STATE.mode === 'select' && G.sel) pickCard(0); else { hideUI(); G.sel = null; STATE.mode = 'play'; } } };
    T.run = sec => { for (let i = 0; i < Math.round(sec * 60); i++) { settle(); step(1 / 60); if (G.result) { G.result = null; G.endT = 0; } } render(); };
    T.fresh = (job = 'berserker') => { STATE.dev.speed = 0; SETTINGS.dlgAuto = true; STATE.dev.auto = false; STATE.dev.god = true; newRun(); STATE.mode = 'play'; hideUI(); G.sel = null; G.storyOn = true; T.run(1); applyHero60(job); settle(); G.enemies.length = 0; G.p.weapons.forEach(w => w.t = 1e9); };
    T.freeze = () => { for (const w of G.p.weapons) w.t = 1e9; for (const e of G.enemies) { e.spd = 0; } };
    T.put = (type, dx, dy, o = {}) => { const e = makeEnemy(type, G.p.x + dx, G.p.y + dy); Object.assign(e, o); e.speed = 0; return e; };
    T.keys = () => G.enemies.filter(e => !e.dead && DOT77.sheetOf(e)).map(e => { const s = DOT77.sheetOf(e); const k = DOT77.state(e, s)[0]; return (e.gk || e.chief || e.type) + (e.elite ? '*' : '') + ':' + k; });
  });
  const shot = async nm => { await p.evaluate(() => render()); await p.screenshot({ path: path.join(OUT, nm + '.png') }); };
  console.log('1. 준비');
  const ready = await p.evaluate(() => ({ sheets: Object.keys(DOT77.S).length, ok: Object.values(DOT77.S).filter(s => s.ok).length, ver: CFG.VERSION || (typeof VERSION !== 'undefined' ? VERSION : '') }));
  ok('적 그림 20묶음 불러옴', ready.sheets === 20 && ready.ok === 20, JSON.stringify(ready));
  console.log('2. 잡몹·정예');
  const mobs = await p.evaluate(() => {
    T.fresh(); const L = ['slime', 'bat', 'skel', 'brute', 'gob', 'jelly', 'mush', 'boar', 'knight', 'wisp'];
    L.forEach((t, i) => { const a = i / L.length * 6.283; T.put(t, Math.cos(a) * 95, Math.sin(a) * 150); });
    T.run(0.3); return T.keys();
  });
  ok('잡몹 10종 모두 새 도트', mobs.length === 10, mobs.join(' ')); await shot('01_mobs');
  const el = await p.evaluate(() => { T.fresh(); ['slime', 'skel', 'brute', 'gob', 'jelly', 'boar', 'knight', 'wisp'].forEach((t, i) => { const a = i / 8 * 6.283; const e = T.put(t, Math.cos(a) * 100, Math.sin(a) * 160); e.elite = true; e.r *= 1.4; }); T.run(0.3); return T.keys(); });
  ok('정예 = elite_ 그림', el.length === 8 && el.every(k => k.includes('*:elite_')), el.join(' ')); await shot('02_elite');
  console.log('3. 특수 동작');
  const sp = await p.evaluate(() => {
    T.fresh(); const r = {};
    const bo = T.put('boar', -90, -60); bo.tl = 0.5; bo.ddx = 1; bo.ddy = 0; bo.cd = 9; const mu = T.put('mush', 90, -60); mu.fuse = 0.7;
    const go = T.put('gob', 0, 140); T.run(0.05); r.boar = DOT77.state(bo, DOT77.sheetOf(bo))[0]; r.mush = DOT77.state(mu, DOT77.sheetOf(mu))[0];
    gkShot(go.x, go.y, 0, -130, 1, ENEMIES.gob.name, '#c8ff7a'); render(); r.gob0 = DOT77.state(go, DOT77.sheetOf(go))[0]; for (const b of G.eb) if (b.t77 != null) b.t77 -= 0.5; r.gobAfter = DOT77.state(go, DOT77.sheetOf(go))[0]; r.gob = DOT77.state(go, DOT77.sheetOf(go))[0];
    bo.tl = 0; bo.dsh = 0.4; r.dash = DOT77.state(bo, DOT77.sheetOf(bo))[0];
    const je = T.put('jelly', 0, -120); je.hp = 0.1; damageEnemy ? damageEnemy(je, 99, {}) : (je.hp = 0); T.run(0.2);
    render(); r.small = G.enemies.filter(e => e.jsm77 && !e.dead && DOT77.state(e, DOT77.sheetOf(e))[0] === 'small_move').length;
    return r;
  });
  ok('멧돼지 준비·돌진, 버섯 부풀기, 고블린 사격', sp.boar === 'ready' && sp.dash === 'dash' && sp.mush === 'swell' && sp.gob0 === 'shoot' && sp.gobAfter === 'move', JSON.stringify(sp));
  ok('분열 젤리 새끼 = 작은 젤리 그림(small_move 키)', sp.small >= 1, '새끼 ' + sp.small);
  await shot('03_special');
  const gi = await p.evaluate(() => { T.fresh(); const e = T.put('brute', 0, -130); e.hp = e.maxHp = 9999; e.r = EV_CFG.giantR; e.sleep = true; e.ev = {}; e.cmd = true; T.run(0.2); const a = DOT77.state(e, DOT77.sheetOf(e))[0]; e.sleep = false; e.giant = true; T.run(0.05); const b = DOT77.state(e, DOT77.sheetOf(e))[0]; e.sleep = true; T.run(0.05); return [a, b]; });
  ok('거대 몹 잠·깨어남', gi[0] === 'sleep' && gi[1] === 'wake', gi.join(' ')); await shot('04_giant');
  console.log('4. 우두머리');
  const ch = await p.evaluate(() => { T.fresh(); const out = []; CH69.types.forEach((t, i) => { const e = T.put(t, (i % 2 ? 1 : -1) * 90, (i < 2 ? -1 : 1) * 130); e.r = ENEMIES[t].r * CH69.rK; e.chief = t; e.cmd = true; e.mb = 'chief'; e.hp = e.maxHp = 9999; e.ai69 = { st: i === 0 ? t : null }; }); T.run(0.1); return T.keys(); });
  ok('우두머리 4종 새 도트·예고 장면', ch.length === 4 && ch.some(k => k.endsWith(':tell')), ch.join(' ')); await shot('05_chief');
  console.log('5. 수문장·마왕');
  const gks = [];
  for (const gk of ['bargan', 'igna', 'morden', 'seren']) {
    const r = await p.evaluate(gk => { T.fresh(); STATE.dev.gk = gk; G.gk = gk; gkSpawn(); const e = G.enemies.find(o => o.gk === gk); e.x = G.p.x + 60; e.y = G.p.y - 120; e.speed = 0; T.run(0.1); const a = DOT77.state(e, DOT77.sheetOf(e))[0]; gkCircle(G.p.x, G.p.y, 40, 1, 0, GATEKEEPERS[gk].name + ' 시험'); render(); const t = DOT77.state(e, DOT77.sheetOf(e))[0]; e.hp = e.maxHp * 0.2; G.hz.length = 0; G.eb.length = 0; gkUpdate(e, 1 / 60, 130, -60, 120); G.hz.length = 0; G.eb.length = 0; render(); const g = DOT77.state(e, DOT77.sheetOf(e))[0]; return [a, t, g]; }, gk);
    gks.push(gk + ':' + r.join('/')); await shot('06_gk_' + gk);
  }
  ok('수문장 4명 이동·예고·격노 장면', gks.every(s => /:move\/tell\/(rage|attack|tell)/.test(s)), gks.join(' '));
  const dm = [];
  for (const st of [0, 1, 2]) {
    const r = await p.evaluate(st => { T.fresh(); dmSpawn(); const e = G.enemies.find(o => o.gk === 'demon'); e.x = G.p.x; e.y = G.p.y - 150; e.speed = 0; e.st = st; e.stun = 0; T.run(0.05); G.hz.length = 0; G.eb.length = 0; render(); const a = DOT77.state(e, DOT77.sheetOf(e))[0]; gkCircle(G.p.x, G.p.y, 40, 1, 0, DEMON.name + ' 시험'); render(); return [a, DOT77.state(e, DOT77.sheetOf(e))[0]]; }, st);
    dm.push(r.join('/')); await shot('07_demon_p' + (st + 1));
  }
  ok('마왕 3페이즈 서 있기·예고', dm.join(' ') === 'p1_idle/p1_tell p2_idle/p2_cast p3_idle/p3_raise', dm.join(' '));
  console.log('6. 옛 그림 전환·쓰러짐');
  const off = await p.evaluate(() => { T.fresh(); T.put('skel', 0, -100); SETTINGS.dot76 = 'off'; let e1 = null; try { render(); } catch (e) { e1 = e.message; } SETTINGS.dot76 = 'on'; const k = G.enemies[0]; k.hp = 0.1; damageEnemy(k, 99, {}); T.run(0.15); let e2 = null; try { render(); } catch (e) { e2 = e.message; } return { e1, e2, c49: (G.c49 || []).length }; });
  ok('설정 옛 그림·쓰러짐 연출 오류 없음', !off.e1 && !off.e2, JSON.stringify(off));
  const perf = await p.evaluate(() => { T.fresh(); for (let i = 0; i < 120; i++) { const a = i * 2.4; T.put(['slime', 'bat', 'skel', 'gob', 'wisp'][i % 5], Math.cos(a) * (60 + i), Math.sin(a) * (60 + i * 1.5)); } T.run(0.1); const m = { on: [], off: [] }; for (let k = 0; k < 6; k++) for (const v of ['on', 'off']) { SETTINGS.dot76 = v; render(); const t0 = performance.now(); for (let i = 0; i < 20; i++) render(); m[v].push((performance.now() - t0) / 20); } SETTINGS.dot76 = 'on'; const med = a => a.sort((x, y) => x - y)[3]; return [med(m.on), med(m.off)]; });
  ok('적 120마리 그리기 시간 (옛 그림 대비 1.3배 이내, 헤드리스 소프트웨어 그리기)', perf[0] < perf[1] * 1.3, '새 ' + perf[0].toFixed(1) + 'ms / 옛 ' + perf[1].toFixed(1) + 'ms'); await shot('08_crowd');
  ok('페이지 오류 0', errs.length === 0, errs.slice(0, 3).join(' | '));
  console.log(`결과 ${pass}/${pass + fail}`);
  await b.close(); SERVER.close(); process.exit(fail ? 1 : 0);
})();
