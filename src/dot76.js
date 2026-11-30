/* ============================================================
   0.76 인물 도트 게임 적용 (회차 106) — 기준: docs/DOT_STYLE.md 5~7장
   • GPT 도트(assets/dot-src/<인물>/gpt_dot) → python3 dev/dot/pack_heroes.py → assets/dot/heroes → dev/pack-dot-heroes.cjs (DOT_HERO_DATA)
   • 인물 선택 전 = 흰 형체(blank), 선택 후 = 그 인물, 드루이드 = 늑대·곰(깊어지는 야성 3단계 = 80칸 그림)
   • 동작: 서 있기(2장)·걷기(4장)·공격(옆 3장, 실제 발사 순간 기준 0.27초)·쓰러짐(아래 4장), 방향 = 아래·위·옆(왼쪽은 뒤집기)
   • 크기: 1칸 = 화면 1 CSS 픽셀(기기 픽셀 dpr개, 정수 배율), 발바닥 줄 = 60번 줄 → 발 위치(p.y + r × 1.1)
   • 설정 '캐릭터 그림'(새 도트·옛 그림)으로 비교 가능, 기본 새 도트 — 그림체는 재검토 중(회차 106 사용자 결정, GPT 아스트라와 기준 회의)
   • ★0.80(회차 111): 새 그림체(assets/dot-v2, GPT U0~U8) → pack_heroes.py v2 → assets/dot/heroes2 → DOT_HERO_DATA2, 칸 수 동일(64, 드루이드 3단계 80 — STYLE.md)
     설정 '캐릭터 그림' = 새 그림체(기본) → 옛 도트 → 옛 그림 순환 (SETTINGS.dot76: 없음·'on'·'v2' = 새 그림체, 'v1' = 옛 도트, 'off' = 옛 그림)
     적·들판은 새 그림체·옛 도트 모두 GPT 도트(옛 그림만 'off'), 새 그림체에 없는 인물은 옛 도트로 대체
   ============================================================ */
const DOT76 = (() => {
  const S1 = {}, S2 = {};
  const load = (S, data) => { for (const [j, d] of Object.entries(data)) { const img = new Image(); S[j] = { img, map: d.map, ok: false, white: null }; img.onload = () => { S[j].ok = true; }; img.src = d.src; } };
  if (typeof Image !== 'undefined' && typeof DOT_HERO_DATA !== 'undefined') load(S1, DOT_HERO_DATA);
  if (typeof Image !== 'undefined' && typeof DOT_HERO_DATA2 !== 'undefined') load(S2, DOT_HERO_DATA2);
  const on = () => typeof SETTINGS === 'undefined' || SETTINGS.dot76 !== 'off';
  const v2 = () => typeof SETTINGS === 'undefined' || SETTINGS.dot76 !== 'v1';
  const S = new Proxy({}, { get: (_, j) => (v2() && S2[j] && S2[j].ok ? S2[j] : S1[j]), has: (_, j) => j in S2 || j in S1 });   // 0.80 지금 쓰는 그림 묶음
  function whiteOf(s) {                                          // 피격 번쩍임용 흰 실루엣 (한 번만 만듦)
    if (s.white) return s.white;
    const cv = document.createElement('canvas'); cv.width = s.img.width; cv.height = s.img.height;
    const c = cv.getContext('2d'); c.drawImage(s.img, 0, 0); c.globalCompositeOperation = 'source-in'; c.fillStyle = '#fff'; c.fillRect(0, 0, cv.width, cv.height);
    return (s.white = cv);
  }
  function who() {
    const p = G.p, j = p.job && S[p.job] ? p.job : p.job ? null : 'blank';
    if (!j) return null;
    let pre = '';
    if (j === 'druid' && typeof Dg === 'function') { const lv = typeof wildLv68 === 'function' ? wildLv68() : 1; pre = Dg().form + (lv >= 3 ? '3' : '') + '_'; }
    return { j, pre };
  }
  function pick(s, pre, act, dir) {                              // 없는 키는 가까운 것으로 대체 (위 → 아래, 옆 → 아래)
    for (const k of [pre + act + '_' + dir, pre + act + '_down', pre + 'idle_' + dir, pre + 'idle_down']) if (s.map[k]) return k;
    return null;
  }
  function frame(c, s, k, i, x, by, flip, white) {
    const [y0, w, h, n] = s.map[k], tw = Math.max(1, Math.round(VIEW.dpr)) / (VIEW.zoom * VIEW.dpr), f = ((i % n) + n) % n;
    const foot = h - 4;                                          // 발바닥 줄: 맨 아래에서 3칸 위 (64칸 = 60번 줄, 80칸 = 76번 줄)
    c.save(); c.imageSmoothingEnabled = false;
    c.translate(Math.round(x / tw) * tw, Math.round(by / tw) * tw); if (flip) c.scale(-1, 1);
    c.drawImage(white ? whiteOf(s) : s.img, f * w, y0, w, h, -w / 2 * tw, -(foot + 1) * tw, w * tw, h * tw);
    c.restore();
  }
  // 현재 상태 → 그림 키·장 번호·뒤집기
  function state() {
    const W = who(); if (!W) return null; const s = S[W.j]; if (!s || !s.ok) return null;
    const p = G.p, fx = p.face ? p.face.x : 0, fy = p.face ? p.face.y : 1;
    let dir = Math.abs(fy) > Math.abs(fx) * 1.2 ? (fy < 0 ? 'up' : 'down') : 'side', flip = dir === 'side' && fx < 0;
    const A = typeof MOTION !== 'undefined' && MOTION.owner === G ? MOTION.attack : null, at = A ? (G.time - A.at) / 0.27 : 9;
    if (at >= 0 && at < 1 && s.map[W.pre + 'attack_side']) return { s, k: W.pre + 'attack_side', i: Math.min(2, Math.floor(at * 3)), flip: Math.cos(A.a) < 0 };
    const mv = p.moving && !(p.frz > 0);
    const k = pick(s, W.pre, mv ? 'walk' : 'idle', dir);
    return k && { s, k, i: Math.floor(G.time * (mv ? 8 : 2)), flip };
  }
  return { S, S1, S2, v2, on, state, frame, pick, who, whiteOf };
})();

/* 그리기 교체: 도트가 준비됐고 설정이 켜져 있으면 새 도트, 아니면 옛 그림 (motion.js drawHeroReact) */
const _drawHeroReact76 = drawHeroReact;
drawHeroReact = function (c, fr, flip, tint) {
  if (!DOT76.on()) return _drawHeroReact76.apply(this, arguments);
  const st = DOT76.state(); if (!st) return _drawHeroReact76.apply(this, arguments);
  const p = G.p, H = typeof H60 === 'function' ? H60() : null;
  DOT76.frame(c, st.s, st.k, st.i, p.x, p.y + p.r * 1.1, st.flip, p.flash > 0.12);
  // 머리 위 체력·궁극기 막대를 새 그림 키에 맞춰 올림 (그림 뒤에 그려지는 막대만, drawPlayer76이 되돌림)
  const tw = Math.max(1, Math.round(VIEW.dpr)) / (VIEW.zoom * VIEW.dpr), top = p.y + p.r * 1.1 - (st.s.map[st.k][2] - 4) * tw;
  DOT76.dy = Math.min(0, top - 2 - (p.y - p.r - 12));
  if (DOT76.dy && !c._fr76) { const fr = c.fillRect; c._fr76 = fr; c.fillRect = function (x, y, w, h) { return fr.call(this, x, y + DOT76.dy, w, h); }; }
};
const _uiBar76 = uiBar;
uiBar = function (c, x, y) { const dy = DOT76.dy; if (!dy) return _uiBar76.apply(this, arguments); const a = Array.from(arguments); a[2] = y + dy; DOT76.dy = 0; try { return _uiBar76.apply(this, a); } finally { DOT76.dy = dy; } };   // 안쪽 fillRect는 이미 옮긴 y라 다시 옮기지 않음
/* 쓰러짐: v56 '넘어지는 회전' 대신 쓰러짐 4장 (0.15초 간격) */
const _drawPlayer76 = drawPlayer;
drawPlayer = function (c) {
  const C = typeof cuOn56 === 'function' ? cuOn56() : null;
  if (C && C.kind === 'dead' && DOT76.on()) {
    const W = DOT76.who(), s = W && DOT76.S[W.j];
    const k = s && s.ok && (s.map[W.pre + 'death_down'] ? W.pre + 'death_down' : s.map['human_death_down'] ? 'human_death_down' : null);
    if (k) { const p = G.p; fieldContactShadow(c, p.x, p.y + p.r * 1.1, p.r); DOT76.frame(c, s, k, Math.min(s.map[k][3] - 1, Math.floor(C.t / 0.15)), p.x, p.y + p.r * 1.1, false, false); return; }
  }
  try { return _drawPlayer76.apply(this, arguments); }
  finally { DOT76.dy = 0; if (c._fr76) { c.fillRect = c._fr76; delete c._fr76; } }
};
/* 설정 '캐릭터 그림' — 설정 화면 '이펙트 강도' 아래 한 줄 */
const _showSettings76 = showSettings;
showSettings = function (back) {
  _showSettings76.apply(this, arguments);
  const fx = document.getElementById('s_fx72'); if (!fx) return;
  const v = SETTINGS.dot76 === 'off' ? 'off' : SETTINGS.dot76 === 'v1' ? 'v1' : 'v2', NM = { v2: '새 그림체', v1: '옛 도트', off: '옛 그림' }, DS = { v2: '새 그림체 (GPT U0~U8, 인물 8명·흰 형체)', v1: '옛 도트 (GPT 64칸, 0.76)', off: '옛 그림' };
  fx.closest('.row').insertAdjacentHTML('afterend', `<div class="row"><div class="rt"><b>캐릭터 그림</b><span>${DS[v]}</span></div><button class="tg" id="s_dot76">${NM[v]}</button></div>`);
  on('s_dot76', () => { SETTINGS.dot76 = { v2: 'v1', v1: 'off', off: 'v2' }[v]; saveSettings(); keepScroll(() => showSettings(back)); });
};
