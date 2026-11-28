/* ============================================================
   0.77 적 도트 게임 적용 (회차 107) — 기준: docs/DOT_STYLE.md 3·5·7장
   • GPT 도트(assets/dot-src/{mobs,chiefs,gatekeepers,demonlord}) → python3 dev/dot/pack_enemies.py → assets/dot/enemies → dev/pack-dot-enemies.cjs (DOT_ENEMY_DATA)
   • 대상: 잡몹 10종·정예(elite_ 키)·분열 젤리 새끼(small_)·잠든 거대 몹·우두머리 4종·수문장 4명·마왕 3페이즈
   • 적 그림은 오른쪽 옆모습만, 캐릭터가 왼쪽이면 뒤집기 (DOT_STYLE 5장 적 방향), 1칸 = 화면 1 CSS 픽셀(0.76과 같은 배율), 발바닥 줄 = 그림의 맨 아래 줄
   • 동작: 이동 4장(멈추면 1장째, 박쥐·불꽃은 계속 날갯짓) / 멧돼지 준비·돌진 / 버섯 부풀기 / 고블린 사격 / 거대 몹 잠·깨어남
     우두머리 예고(ai69.st)·발동 0.4초 / 수문장 예고(자기 이름 예고 구역)·공격(탄·폭발 0.35초, 바르간 돌진)·격노 진입 0.8초 / 마왕 페이즈별 서 있기·예고 장면
   • 정예 금빛·격노 붉은 테두리 = 코드(1칸 바깥 선), 피격 = 흰 실루엣, 설정 '캐릭터 그림'(0.76)과 같은 켜고 끄기
   ============================================================ */
const DOT77 = (() => {
  const S = {};
  if (typeof Image !== 'undefined' && typeof DOT_ENEMY_DATA !== 'undefined')
    for (const [j, d] of Object.entries(DOT_ENEMY_DATA)) { const img = new Image(); S[j] = { img, map: d.map, ok: false, tint: {} }; img.onload = () => { S[j].ok = true; }; img.src = d.src; }
  const TYPE = { slime: 'slime', bat: 'bat', skel: 'skeleton', brute: 'ogre', gob: 'goblin', jelly: 'jelly', mush: 'mushroom', boar: 'boar', knight: 'shieldman', wisp: 'wisp' };
  const CHIEF = { gob: 'goblinboss', knight: 'shieldcaptain', mush: 'mushroomlord', jelly: 'jellyqueen' };
  const GKS = { bargan: 'vargan', igna: 'igna', morden: 'morden', seren: 'seren', demon: 'demonlord' };
  const on = () => typeof SETTINGS === 'undefined' || SETTINGS.dot76 !== 'off';
  function sheetOf(e) {
    if (e.shape === 'rune' || e.shape === 'grave') return null;
    const nm = e.gk ? GKS[e.gk] : e.chief ? CHIEF[e.chief] : e.jsm77 ? 'jelly' : e.type === 'brute' && (e.sleep || e.giant || e.ev) ? 'giant' : TYPE[e.type];
    const s = nm && S[nm]; return s && s.ok ? s : null;
  }
  function tinted(s, col) {                                       // 흰 번쩍임·테두리용 단색 실루엣 (색마다 한 번만 만듦)
    if (s.tint[col]) return s.tint[col];
    const cv = document.createElement('canvas'); cv.width = s.img.width; cv.height = s.img.height;
    const c = cv.getContext('2d'); c.drawImage(s.img, 0, 0); c.globalCompositeOperation = 'source-in'; c.fillStyle = col; c.fillRect(0, 0, cv.width, cv.height);
    return (s.tint[col] = cv);
  }
  const age = b => G.time - (b.t77 != null ? b.t77 : (b.t77 = G.time));   // 탄 나이 = 처음 그려진 때부터 (탄마다 수명이 달라 수명 기준 대신)
  const busyName = e => e.gk === 'demon' ? DEMON.name : e.gk && GATEKEEPERS[e.gk] ? GATEKEEPERS[e.gk].name : null;
  function bossAct(e) {                                           // 수문장·마왕: 예고 중 / 방금 공격 (읽기 전용 판독)
    const nm = busyName(e); if (!nm) return null;
    let tell = false, hit = false;
    for (const h of G.hz) if (typeof h.src === 'string' && h.src.startsWith(nm)) { if (h.t < h.warn) tell = true; else if (h.t < h.warn + 0.35) hit = true; }
    if (!hit) for (const b of G.eb) if (typeof b.src === 'string' && b.src.startsWith(nm) && age(b) < 0.35) { hit = true; break; }
    if (e.ai && e.ai.dash) hit = true; else if (e.ai && e.ai.act === 'tele') tell = true;   // 바르간 돌진 예고(예고선에 이름 없음)
    return hit ? 'hit' : tell ? 'tell' : null;
  }
  // 상태 → [키, 장 번호, 뒤집기]
  function state(e, s) {
    const M = s.map, pre = e.elite && M.elite_move ? 'elite_' : e.jsm77 && M.small_move ? 'small_' : '';
    const st = MOTION.owner === G ? MOTION.actors.get(e) : null, moving = st ? st.moving && !(e.frz > 0 || e.sleep || e.fixed || e.stunT > 0) : !(e.frz > 0);
    let flip = G.p.x < e.x;
    const T = e.t77 || (e.t77 = {}), now = G.time, air = e.type === 'bat' || e.type === 'wisp';
    const walk = () => [pre + 'move', moving || air ? Math.floor(now * 7 + (e.id || 0) * 0.37) : 0];
    let r;
    if (e.gk === 'demon') {
      const ph = 'p' + Math.min(3, (e.st || 0) + 1), act = bossAct(e), sp = { p1: 'p1_tell', p2: 'p2_cast', p3: 'p3_raise' }[ph];
      r = [act && M[sp] ? sp : ph + '_idle', 0];
    } else if (e.gk) {
      if (e.rage && T.rage == null) T.rage = now;
      const act = bossAct(e);
      r = act === 'hit' ? ['attack', 0] : act === 'tell' ? ['tell', 0] : T.rage != null && now - T.rage < 0.8 ? ['rage', 0] : e.stunT > 0 || (e.ai && e.ai.hold > 0) ? ['move', 0] : walk();
      if (e.ai && (e.ai.dash || e.ai.act === 'tele') && e.ai.dx != null) flip = e.ai.dx < 0;
    } else if (e.chief) {
      const A = e.ai69 || {};
      if (A.st) T.was = 1; else if (T.was) { T.was = 0; T.cast = now; }
      r = A.st ? ['tell', 0] : T.cast != null && now - T.cast < 0.4 ? ['cast', 0] : walk();
    } else if (e.type === 'brute' && (e.sleep || e.giant || e.ev) && M.sleep) {
      if (e.sleep) T.slept = 1; else if (T.slept) { T.slept = 0; T.wake = now; }
      r = e.sleep ? ['sleep', Math.floor(now * 1.5 + e.id)] : T.wake != null && now - T.wake < 0.6 ? ['wake', 0] : walk();
    } else if (e.mb === 'dash' && (e.tl > 0 || e.dsh > 0)) {
      r = [pre + (e.dsh > 0 ? 'dash' : 'ready'), Math.floor(now * 10)]; if (e.ddx != null) flip = e.ddx < 0;
    } else if (e.mb === 'bomb' && e.fuse != null) r = [pre + 'swell', Math.floor(now * 8)];
    else if (e.mb === 'shoot') {
      const nm = ENEMIES.gob.name;   // 방금 쏜 화살이 몸 가까이 있으면 사격 장면
      let ag = -1; for (const b of G.eb) if (b.src === nm && Math.abs(b.x - e.x) + Math.abs(b.y - e.y) < e.r + 60 && age(b) < 0.3) { ag = age(b); break; }
      r = ag >= 0 ? [pre + 'shoot', Math.floor(ag / 0.15)] : walk();
    } else r = walk();
    if (!M[r[0]]) r = M[pre + 'move'] ? [pre + 'move', 0] : M.move ? ['move', 0] : [Object.keys(M)[0], 0];
    return [r[0], r[1], flip, air];
  }
  function draw(c, e, s, alpha) {
    const [k, i, flip, air] = state(e, s), [y0, w, h, n, foot] = s.map[k], f = ((i % n) + n) % n;
    const tw = Math.max(1, Math.round(VIEW.dpr)) / (VIEW.zoom * VIEW.dpr);
    const lift = air && !(e.frz > 0) && !VFX.reduced.matches ? -Math.round((1.2 + Math.sin(G.time * 5 + (e.id || 0)) * 1.2) / tw) * tw : 0;
    const x = Math.round(e.x / tw) * tw, by = Math.round((e.y + e.r * 0.95) / tw) * tw + lift;
    const one = (img, ox, oy) => { c.save(); c.translate(x + ox, by + oy); if (flip) c.scale(-1, 1); c.drawImage(img, f * w, y0, w, h, -w / 2 * tw, -foot * tw, w * tw, h * tw); c.restore(); };
    c.save(); c.imageSmoothingEnabled = false; if (alpha != null) c.globalAlpha *= alpha;
    const edge = e.rage ? '#ff5a4a' : e.elite || e.thief ? '#ffd24a' : null;
    if (edge) { const t = tinted(s, edge); for (const [ox, oy] of [[tw, 0], [-tw, 0], [0, tw], [0, -tw]]) one(t, ox, oy); }
    one(e.flash > 0 ? tinted(s, '#ffffff') : s.img, 0, 0);
    c.restore();
    return by - (foot - (s.map[k][5] || 0)) * tw;                     // 그림 윗줄 (체력 막대·이름표 위치)
  }
  return { S, on, sheetOf, draw, state, tinted };
})();

/* 적 그리기 교체 (render.js drawEnemySprites): 새 도트가 있는 적만, 나머지는 옛 그림 */
const _drawEnemySprites77 = drawEnemySprites;
drawEnemySprites = function (c, list) {
  if (!DOT77.on() || !list.length) return _drawEnemySprites77.apply(this, arguments);
  const dot = [], rest = [];
  for (const e of list) (DOT77.sheetOf(e) ? dot : rest).push(e);
  if (rest.length) _drawEnemySprites77.call(this, c, rest);
  for (const e of dot) fieldContactShadow(c, e.x, e.y + e.r * 0.95, e.r, e.type === 'bat' || e.type === 'wisp');
  for (const e of dot) { e.top77 = DOT77.draw(c, e, DOT77.sheetOf(e), e.clone ? 0.85 : null); if (DOT77.bars) DOT77.bars.push(e); }
};
/* 정예·우두머리 체력 막대: 새 그림 머리 위로 올림 (render.js drawEnemies 안 uiBar, 그 그리기 동안만) */
const _drawEnemies77 = drawEnemies;
drawEnemies = function (c, inView) { DOT77.bars = []; try { return _drawEnemies77.apply(this, arguments); } finally { DOT77.bars = null; } };
const _uiBar77 = uiBar;
uiBar = function (c, x, y, w) {
  const L = DOT77.bars;
  if (L && L.length) for (const e of L) if (Math.abs(e.x - (x + w / 2)) < 0.5 && y > e.y - e.r - 12 && y < e.y - e.r - 7) { const a = Array.from(arguments); a[2] = Math.min(y, e.top77 - 6); return _uiBar77.apply(this, a); }
  return _uiBar77.apply(this, arguments);
};
/* 쓰러지는 적 (v49 drawCorpse49): 새 도트 대상은 같은 연출(터짐·무너짐·흩어짐·넘어짐)로 새 그림 1장째 */
const _drawCorpse77 = drawCorpse49;
drawCorpse49 = function (c, inView) {
  const L = G.c49; if (!L || !L.length || !DOT77.on()) return _drawCorpse77.apply(this, arguments);
  const keep = [];
  for (const q of L) {
    const s = q.e && DOT77.sheetOf(q.e); if (!s) { keep.push(q); continue; }
    if (!inView(q.x, q.y, q.r * 3)) continue;
    const k = clamp(q.t / q.dur, 0, 1), by = q.y + q.r * 0.95, red = VFX.reduced.matches;
    let A = 1 - k, sx = 1, sy = 1, rot = 0, dx = 0, dy = 0;
    if (red) { }
    else if (q.kind === 'pop') { const z = k < 0.35 ? 1 + 0.35 * (k / 0.35) : 1.35 + 0.4 * (k - 0.35); sx = z * (k < 0.35 ? 1.1 : 1); sy = z * (k < 0.35 ? 0.8 : 1); A = k < 0.35 ? 1 : 1 - (k - 0.35) / 0.65; }
    else if (q.kind === 'crumble') { sy = Math.max(0.15, 1 - k * 0.9); sx = 1 + k * 0.25; A = k < 0.6 ? 1 : 1 - (k - 0.6) / 0.4; }
    else if (q.kind === 'scatter') { sx = sy = 1 - k * 0.6; rot = q.side * k * 1.6; dy = -14 * k; }
    else { rot = q.side * (Math.PI / 2) * Math.min(1, ease48.out(Math.min(1, k / 0.55))); dx = Math.cos(q.a) * 8 * Math.min(1, k * 2); A = k < 0.7 ? 1 : 1 - (k - 0.7) / 0.3; }
    c.save(); c.globalAlpha = clamp(A, 0, 1);
    c.translate(q.x + dx, by + dy); c.rotate(rot); c.scale(sx, sy); c.translate(-q.x, -by);
    const e = Object.assign(Object.create(q.e), { x: q.x, y: q.y, flash: k < 0.12 ? 1 : 0, rage: false, frz: 1, t77: {} });   // frz: 이동 그림 멈춤(1장째)
    DOT77.draw(c, e, s);
    c.restore();
  }
  c.globalAlpha = 1;
  if (keep.length) { G.c49 = keep; try { _drawCorpse77.apply(this, arguments); } finally { G.c49 = L; } }
};
/* 분열 젤리 새끼 = 작은 젤리 그림 (mobs.js mobKilled가 만든 슬라임 표시) */
const _mobKilled77 = mobKilled;
mobKilled = function (e) {
  const n = G.enemies.length; const r = _mobKilled77.apply(this, arguments);
  if (e.mb === 'split') for (let i = n; i < G.enemies.length; i++) if (G.enemies[i].type === 'slime') G.enemies[i].jsm77 = true;
  return r;
};
/* 우두머리 머리 위: 새 그림에 금관이 있으므로 임시 도형 왕관은 빼고 예고 고리·이름만 그림 위에 (chief69.js) */
const _drawWeapons77 = drawWeapons;
drawWeapons = function (c) {
  const e = typeof chiefOf69 === 'function' ? chiefOf69() : null;
  if (!e || e.dead || !DOT77.on() || !DOT77.sheetOf(e)) return _drawWeapons77.apply(this, arguments);
  _drawWeapons69.apply(this, arguments);   // chief69 덮어쓰기(임시 왕관)만 건너뜀 — chief69와 dot77 사이에 drawWeapons 덮어쓰기를 새로 넣으면 여기서 빠지므로 주의
  const C = CH69[e.chief], y = Math.min(e.y - e.r - 14, (e.top77 || e.y - e.r) - 12);
  c.save();
  if (e.ai69 && e.ai69.st) { c.globalAlpha = 0.5 + 0.4 * Math.sin(G.time * 20); c.strokeStyle = '#ffd24a'; c.lineWidth = 3; c.beginPath(); c.arc(e.x, e.y, e.r + 6, 0, Math.PI * 2); c.stroke(); }
  c.globalAlpha = 1; c.font = 'bold 10px sans-serif'; c.textAlign = 'center'; c.fillStyle = '#ffe9a8'; c.strokeStyle = '#2a1a08'; c.lineWidth = 3; c.strokeText(C.nm, e.x, y); c.fillText(C.nm, e.x, y);
  c.restore();
};
/* 수문장·마왕 머리 위 옛 도트 관(boss.js drawBossTop, 0.30 수문장 표식): 새 그림 몸 한가운데에 겹치므로 새 도트일 때는 생략 */
const _drawBossTop77 = drawBossTop;
drawBossTop = function (c, inView) {
  if (!DOT77.on()) return _drawBossTop77.apply(this, arguments);
  const ds = drawSprite;
  drawSprite = function (c2, name, fr, x, by) { if (name === 'crown' && G.enemies.some(e => !e.dead && e.gk && DOT77.sheetOf(e) && Math.abs(e.x - x) < 0.5)) return; return ds.apply(this, arguments); };
  try { return _drawBossTop77.apply(this, arguments); } finally { drawSprite = ds; }
};
