// 0.79 들판 도트 화면 점검 (회차 109): 바닥·장식·보석·상자·페이즈 오브젝트·돌발 사건·사문·마왕성 장면 캡처 + 그리기 판독 + 옛 그림 전환 + 그리기 시간 + 페이지 오류
// 사용: NODE_PATH=$(npm root -g) node dev/vdot79.js [출력 폴더]
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), http = require('http');
const ROOT = path.resolve(__dirname, '..'), PORT = +(process.env.PORT || 48379), OUT = process.argv[2] || '/tmp/vdot79';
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
    T.fresh = (job = 'rogue') => { STATE.dev.speed = 0; SETTINGS.dlgAuto = true; STATE.dev.auto = false; STATE.dev.god = true; newRun(); STATE.mode = 'play'; hideUI(); G.sel = null; G.storyOn = true; T.run(1); applyHero60(job); settle(); G.enemies.length = 0; G.gems.length = 0; G.p.weapons.forEach(w => w.t = 1e9); };
    T.cnt = {}; const P0 = DOT79.put; DOT79.put = function (c, nm, key) { const r = P0.apply(this, arguments); if (r) T.cnt[nm + ':' + key] = (T.cnt[nm + ':' + key] || 0) + 1; return r; };
    T.draw = () => { T.cnt = {}; render(); return Object.keys(T.cnt).sort(); };
  });
  const shot = async nm => { await p.evaluate(() => render()); await p.screenshot({ path: path.join(OUT, nm + '.png') }); };
  console.log('1. 준비');
  const ready = await p.evaluate(() => ({ sheets: Object.keys(DOT79.S).length, ok: Object.values(DOT79.S).filter(s => s.ok).length, ver: CFG.VERSION }));
  ok('들판 그림 13묶음 불러옴', ready.sheets === 13 && ready.ok === 13, JSON.stringify(ready));
  console.log('2. 바닥·장식·보석·상자');
  const f1 = await p.evaluate(() => { T.fresh(); for (const [v, dx] of [[1, -60], [5, 0], [20, 60]]) G.gems.push({ x: G.p.x + dx, y: G.p.y - 90, v, mag: false }); G.chests.push({ x: G.p.x, y: G.p.y + 110, r: 14 }); return T.draw(); });
  ok('바닥 = 새 반복 무늬', await p.evaluate(() => [...DOT79.S.tile.ok ? ['ok'] : []].length === 1 && groundPattern(VIEW.ctx || document.querySelector('canvas').getContext('2d'), TER.cur) !== null));
  const nd = await p.evaluate(() => DOT79.stats.deco); ok('장식 새 그림', nd > 0, nd + '개');
  ok('보석 작은·중간·큰', ['gem:small', 'gem:medium', 'gem:large'].every(k => f1.some(x => x.startsWith(k))), f1.filter(k => k.startsWith('gem')).join(' '));
  ok('보물 상자', f1.some(k => k.startsWith('chest:')));
  await shot('01_field');
  console.log('3. 페이즈 오브젝트');
  const f2 = await p.evaluate(() => { T.fresh(); const x = G.p.x, y = G.p.y, ph = G.ph; ph.cracks = ph.cracks || [];
    ph.zone = { x: x - 90, y: y - 150, r: 60, prog: 0 }; ph.camp = { x: x + 80, y: y - 150, r: 50, used: false };
    ph.cart = { x: x - 80, y: y + 120, tx: x + 200, ty: y + 120, hp: 50, maxHp: 100, block: false, sp: 0, hit: 0 }; ph.spring = { x: x + 90, y: y + 140, r: 26, used: false };
    const r = T.draw(); ph.zone.prog = PH_CFG.zoneNeed; const r2 = T.draw(); return { r, rel: r2.includes('sealstone:released') }; });
  ok('봉인석·야영지(천막·모닥불)·수레·회복의 샘', ['sealstone:locked', 'camp:idle', 'camp:fire', 'cart:move', 'spring:flow'].every(k => f2.r.includes(k)), f2.r.filter(k => !k.startsWith('deco')).join(' '));
  ok('봉인 진행 80% 이상 = 해제 그림', f2.rel);
  await p.evaluate(() => { if (G.ph.zone) G.ph.zone.prog = 0; }); await shot('02_phase_objects');
  const cv = await p.evaluate(() => { const k = G.ph.cart, sp = (on) => { k.moving = on; const r = []; for (const t of [0, 1 / 6, 2 / 6, 3 / 6]) { G.time = 10 + t; let f = -1; const P0 = DOT79.put; DOT79.put = function (c, nm, key, fr) { if (nm === 'cart') f = fr; return P0.apply(this, arguments); }; render(); DOT79.put = P0; r.push(f); } return r.join(''); }; return { mv: sp(true), st: sp(false) }; });
  ok('수레 움직일 때만 바퀴 2장 교대 (감속 포함, 멈추면 1장째)', /1/.test(cv.mv) && /^0+$/.test(cv.st), JSON.stringify(cv));
  const gneg = await p.evaluate(() => { T.fresh(); G.p.x -= 3000; G.p.y -= 3000; G.gems.push({ x: G.p.x, y: G.p.y - 60, v: 5 }); const seen = new Set(); for (let i = 0; i < 24; i++) { G.time = 100 + i * 0.1; seen.add(T.draw().filter(k => k.startsWith('gem')).join()); } return [...seen]; });
  ok('음수 좌표 보석도 평소 그림·반짝임 교대', gneg.includes('gem:medium') && gneg.includes('gem:medium_shine'), gneg.join(' | '));
  const f3 = await p.evaluate(() => { T.fresh(); const ph = G.ph; ph.zone = ph.camp = ph.cart = ph.spring = null; PH_CFG && 0; ph.rits = []; for (let i = 0; i < 3; i++) { const e = makeEnemy('slime', G.p.x - 110 + i * 110, G.p.y - 130); e.shape = 'rune'; e.r = PH_CFG.ritR; e.speed = 0; e.dmg = 0; e.color = '#8a5ad0'; e.cmd = true; e.rit = true; ph.rits.push(e); } return T.draw(); });
  ok('마법진(의식 저지 룬)', f3.includes('ritual:pulse'), f3.filter(k => !k.startsWith('deco')).join(' '));
  await shot('03_ritual');
  console.log('4. 돌발 사건');
  const f4 = await p.evaluate(() => { T.fresh(); G.ph.rits = null; const r = {}; G.ev = G.ev || {}; G.ev.cur = { type: 'cave', x: G.p.x, y: G.p.y - 140, r: 40, state: 'idle', stay: 0, act: 0 }; r.cave = T.draw(); G.ev.cur.state = 'active'; r.gold = T.draw();
    G.ev.cur = { type: 'door', x: G.p.x, y: G.p.y - 140, r: 40, state: 'idle', stay: 0 }; r.door = T.draw(); G.ev.cur.stay = 0.5; r.open = T.draw(); return r; });
  ok('동굴 입구·봉인된 문(머무는 동안 열림)', f4.cave.includes('cave:idle') && f4.gold.includes('cave:idle') && f4.door.includes('sealdoor:locked') && f4.open.includes('sealdoor:open'));
  await p.evaluate(() => { G.ev.cur = { type: 'cave', x: G.p.x, y: G.p.y - 140, r: 40, state: 'idle', stay: 0, act: 0 }; }); await shot('04_cave');
  await p.evaluate(() => { G.ev.cur = { type: 'door', x: G.p.x, y: G.p.y - 140, r: 40, state: 'idle', stay: 0 }; }); await shot('05_door');
  console.log('5. 사문·마왕성');
  const gs = [];
  for (const gk of ['bargan', 'igna', 'morden', 'seren']) {
    const r = await p.evaluate(gk => { T.fresh(); G.ev = null; G.gk = gk; gkSpawn(); const e = G.gkMob; e.speed = 0; e.x = G.p.x; e.y = G.p.y - 120; dot79Backdrop(e, 'gate'); T.run(0.05); G.hz.length = 0; G.eb.length = 0; const a = T.draw().filter(k => k.startsWith('gates')); e.dead = true; const b = T.draw().filter(k => k.startsWith('gates')); e.dead = false; return a.concat(b).join('/'); }, gk);
    gs.push(r); await shot('06_gate_' + gk);
  }
  ok('사문 4개 닫힘 → 격파 시 열림', gs.join(' ') === 'gates:vargan_closed/gates:vargan_open gates:igna_closed/gates:igna_open gates:morden_closed/gates:morden_open gates:seren_closed/gates:seren_open', gs.join(' '));
  const cs = await p.evaluate(() => { T.fresh(); G.ev = null; dmSpawn(); const e = G.gkMob; e.speed = 0; e.x = G.p.x; e.y = G.p.y - 120; dot79Backdrop(e, 'castle'); const a = T.draw().filter(k => k.startsWith('castle')); G.w79.t0 -= 1; const b = T.draw().filter(k => k.startsWith('castle')); return a.concat(b).join('/'); });
  ok('마왕성 솟음 → 서 있기', cs === 'castle:rise/castle:idle', cs); await shot('07_castle');
  console.log('6. 옛 그림 전환·지형 전환·그리기 시간');
  const off = await p.evaluate(() => { T.fresh(); G.chests.push({ x: G.p.x, y: G.p.y + 80, r: 14 }); G.gems.push({ x: G.p.x, y: G.p.y - 60, v: 5 }); SETTINGS.dot76 = 'off'; let e1 = null, n = -1; try { n = T.draw().length; } catch (e) { e1 = e.message; } SETTINGS.dot76 = 'on'; return { e1, n }; });
  ok('설정 옛 그림 = 새 들판 그림 0개·오류 없음', !off.e1 && off.n === 0, JSON.stringify(off));
  const terr = await p.evaluate(() => { const L = Object.keys(ART2_PALETTE), bad = []; for (const t of L) { TER.prev = TER.cur; TER.cur = t; TER.k = 0.5; try { render(); } catch (e) { bad.push(t + ':' + e.message); } } TER.k = 1; return { n: L.length, bad }; });
  ok('지형 14종·전환 중 그리기 오류 없음', terr.bad.length === 0, terr.n + ' ' + terr.bad.join(' '));
  const perf = await p.evaluate(() => { T.fresh(); for (let i = 0; i < 150; i++) G.gems.push({ x: G.p.x + (i % 15 - 7) * 22, y: G.p.y + (Math.floor(i / 15) - 5) * 22, v: i % 3 ? 2 : 14 }); render(); const m = { on: [], off: [] }; for (let k = 0; k < 6; k++) for (const v of ['on', 'off']) { SETTINGS.dot76 = v; const t0 = performance.now(); for (let j = 0; j < 10; j++) render(); m[v].push((performance.now() - t0) / 10); } SETTINGS.dot76 = 'on'; const md = a => a.sort((x, y) => x - y)[3]; return [md(m.on), md(m.off)]; });
  ok('보석 150개 화면 그리기 시간 (옛 그림 대비 1.3배 이내)', perf[0] < perf[1] * 1.3, '새 ' + perf[0].toFixed(1) + 'ms / 옛 ' + perf[1].toFixed(1) + 'ms'); await shot('08_gems');
  ok('페이지 오류 0', errs.length === 0, errs.slice(0, 3).join(' | '));
  console.log(`결과 ${pass}/${pass + fail}`);
  await b.close(); SERVER.close(); process.exit(fail ? 1 : 0);
})();
