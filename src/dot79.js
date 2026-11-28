/* ============================================================
   0.79 들판 도트 게임 적용 (회차 109) — 기준: docs/DOT_STYLE.md 3장 크기 표(오브젝트·사문·마왕성·배경 조각·배경 장식)
   • GPT 도트(assets/dot-src/{objects,field,gates,castle}) → python3 dev/dot/pack_world.py → assets/dot/world → dev/pack-dot-world.cjs (DOT_WORLD_DATA)
   • 1칸 = 화면 1 CSS 픽셀 (0.76·0.77과 같은 배율), 설정 '캐릭터 그림'(SETTINGS.dot76) 옛 그림 = 옛 오브젝트·옛 바닥
   • 오브젝트: 보물 상자(닫힘 + 반짝임 2장 교대)·경험치 보석(작은·중간·큰, 반짝임)·봉인석(해제 진행 80% 이상 = 해제 그림)·야영지(천막 + 모닥불 4장)
     ·수레(움직일 때 2장)·회복의 샘(2장)·동굴 입구·봉인된 문(머무는 동안 열림 그림)·마법진(의식 저지 룬, 2장 맥동)
   • 사문·마왕성(가안, 회차 109 Claude 판단): 수문장·마왕 등장 지점 바로 뒤(화면 위쪽)에 바닥 배경으로 놓음, 판정 없음
     사문 = 수문장 등장 시 닫힘 → 격파 시 열림(4초 뒤 사라짐) / 마왕성 = 등장 0.8초 솟는 그림 → 서 있기(마왕 쓰러짐 2초 뒤 사라짐), 장식 층이라 위험 표시 아래
   • 바닥: 64칸 조각(풀 2종 위주 + 마른 풀 6%, 흙길은 묶음에만 두고 미사용)을 8×8 칸 반복 무늬로 한 번 구워 재사용 (지형 전환 2개 + 여유, 최대 3개 보관), 페이즈 색은 기존 팔레트로 옅게 덧칠
   • 장식: 덤불·들꽃·작은 돌·큰 바위·통나무·나무·옛 흔적, 옛 흐린 얼룩·옛 소품 대신 (어두운 지형은 옛 흔적·돌 위주, 꽃 없음)
   ============================================================ */
const DOT79 = (() => {
  const S = {};
  if (typeof Image !== 'undefined' && typeof DOT_WORLD_DATA !== 'undefined')
    for (const [j, d] of Object.entries(DOT_WORLD_DATA)) { const img = new Image(); S[j] = { img, map: d.map, ok: false, tint: {} }; img.onload = () => { S[j].ok = true; if (j === 'tile') PAT.clear(); }; img.src = d.src; }
  const PAT = new Map();
  const on = () => typeof SETTINGS === 'undefined' || SETTINGS.dot76 !== 'off';
  const ok = nm => on() && S[nm] && S[nm].ok;
  const tw = () => Math.max(1, Math.round(VIEW.dpr)) / (VIEW.zoom * VIEW.dpr);   // 1칸의 게임 좌표 길이
  function tinted(s, col) {
    if (s.tint[col]) return s.tint[col];
    const cv = document.createElement('canvas'); cv.width = s.img.width; cv.height = s.img.height;
    const c = cv.getContext('2d'); c.drawImage(s.img, 0, 0); c.globalCompositeOperation = 'source-in'; c.fillStyle = col; c.fillRect(0, 0, cv.width, cv.height);
    return (s.tint[col] = cv);
  }
  // 그리기: anchor 'foot' = 발바닥 줄을 y에, 'mid' = 그림 칸 가운데를 y에
  function put(c, nm, key, fr, x, y, o) {
    const s = S[nm], m = s && s.map[key]; if (!m) return false;
    const [y0, w, h, n, foot] = m, f = ((fr % n) + n) % n, t = tw(), opt = o || {};
    const px = Math.round(x / t) * t, py = Math.round(y / t) * t, oy = opt.anchor === 'mid' ? h / 2 : foot;
    const one = (img, ox, oyy) => c.drawImage(img, f * w, y0, w, h, px - w / 2 * t + ox, py - oy * t + oyy, w * t, h * t);
    c.save(); c.imageSmoothingEnabled = false; if (opt.alpha != null) c.globalAlpha *= opt.alpha;
    if (opt.edge) { const ti = tinted(s, opt.edge); for (const [ox, oyy] of [[t, 0], [-t, 0], [0, t], [0, -t]]) one(ti, ox, oyy); }
    if (!opt.edge) one(opt.white ? tinted(s, '#ffffff') : s.img, 0, 0);   // 금빛 테두리 호출은 테두리만 (본체는 원래 그리기의 다음 호출이 그림)
    c.restore(); return true;
  }
  /* 바닥 반복 무늬 */
  const TILE_W = [['grass_1', 0.6], ['grass_2', 0.34], ['dry_1', 0.06], ['path_1', 0]];   // 마른 풀·흙길은 조각 단위 네모가 드러나 비중 낮춤(흙길 0, GPT 타일 재작업 S5 뒤 재조정)
  function pattern(c, tid) {
    const R = Math.max(1, Math.round(VIEW.dpr)), key = tid + '|' + VIEW.dpr.toFixed(3) + '|' + VIEW.zoom.toFixed(3);
    let P = PAT.get(key); if (P) return P;
    const s = S.tile, N = 8, cv = document.createElement('canvas'); cv.width = cv.height = 64 * N * R;
    const g = cv.getContext('2d'); g.imageSmoothingEnabled = false;
    for (let ty = 0; ty < N; ty++) for (let tx = 0; tx < N; tx++) {
      const q = hash2(tx * 3 + 11, ty * 5 + 7); let acc = 0, k = TILE_W[0][0];
      for (const [nm, wt] of TILE_W) { acc += wt; if (q < acc) { k = nm; break; } }
      const [y0] = s.map[k]; g.drawImage(s.img, 0, y0, 64, 64, tx * 64 * R, ty * 64 * R, 64 * R, 64 * R);
    }
    const col = ART2_PALETTE[tid] || ART2_PALETTE.field, calm = ['field', 'calm', 'camp', 'hunt', 'escort'].includes(tid);
    g.globalCompositeOperation = 'color'; g.globalAlpha = calm ? 0.22 : 0.5; g.fillStyle = col; g.fillRect(0, 0, cv.width, cv.height);
    g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1;
    if (tid === 'demon' || tid === 'gate') { g.fillStyle = tid === 'demon' ? 'rgba(18,10,35,.32)' : 'rgba(48,18,12,.14)'; g.fillRect(0, 0, cv.width, cv.height); }
    P = c.createPattern(cv, 'repeat'); const k = 1 / (VIEW.zoom * VIEW.dpr);
    if (P && P.setTransform) P.setTransform(new DOMMatrix([k, 0, 0, k, 0, 0]));
    PAT.set(key, P); while (PAT.size > 3) PAT.delete(PAT.keys().next().value);
    return P;
  }
  /* 장식: 170 간격 격자마다 0~1개, 화면 안 최대 40개 */
  const DECO = [['bush_1', 2], ['bush_2', 2], ['flower_1', 1.6], ['flower_2', 1.6], ['stone_1', 1.8], ['stone_2', 1.8], ['rock_1', 0.6], ['log_1', 0.5], ['tree_1', 0.22], ['relic_1', 0.2]];
  const DECO_DARK = [['stone_1', 2], ['stone_2', 2], ['rock_1', 1], ['bush_2', 1], ['log_1', 0.5], ['relic_1', 0.8]];
  const stats = { deco: 0 };
  function deco(c, camX, camY, tid, alpha) {
    if (alpha <= 0) return;
    const dark = tid === 'demon' || tid === 'gate' || tid === 'ritual', L = dark ? DECO_DARK : DECO, sum = L.reduce((a, b) => a + b[1], 0), st = 170;
    for (let gy = Math.floor((camY - 140) / st); gy <= Math.floor((camY + VIEW.cameraH + 140) / st); gy++)
      for (let gx = Math.floor((camX - 60) / st); gx <= Math.floor((camX + VIEW.cameraW + 60) / st); gx++) {
        if (stats.deco >= 40) return;
        if (hash2(gx * 7 + 3, gy * 13 + 1) > 0.5) continue;
        let q = hash2(gx + 101, gy - 57) * sum, k = L[0][0]; for (const [nm, wt] of L) { q -= wt; if (q <= 0) { k = nm; break; } }
        const x = gx * st + 20 + hash2(gx - 9, gy + 31) * (st - 40), y = gy * st + 20 + hash2(gx + 41, gy + 3) * (st - 40);
        const m = S.deco.map[k], t = tw(); if (x + m[1] * t / 2 < camX || x - m[1] * t / 2 > camX + VIEW.cameraW || y < camY || y - m[2] * t > camY + VIEW.cameraH) continue;
        put(c, 'deco', k, 0, x, y, { alpha: alpha * (dark ? 0.7 : 0.95) }); stats.deco++;
      }
  }
  const fr = (fps, ph) => Math.floor(G.time * fps + (ph || 0));
  return { S, on, ok, put, pattern, deco, stats, tinted, fr, tw };
})();

/* 바닥 (art-theme.js groundPattern) */
const _groundPattern79 = groundPattern;
groundPattern = function (c, tid) { return DOT79.ok('tile') ? DOT79.pattern(c, tid) : _groundPattern79.apply(this, arguments); };
/* 장식 (field-art.js drawFieldScenery): 새 도트일 때는 옛 흐린 얼룩·옛 소품 대신 새 장식 */
const _drawFieldScenery79 = drawFieldScenery;
const GATE79 = { bargan: 'vargan', igna: 'igna', morden: 'morden', seren: 'seren' };
drawFieldScenery = function (c, camX, camY) {
  if (!DOT79.ok('deco')) _drawFieldScenery79.apply(this, arguments);
  else {
    DOT79.stats.deco = 0;
    if (TER.k < 1 && TER.prev) DOT79.deco(c, camX, camY, TER.prev, 1 - TER.k);
    DOT79.deco(c, camX, camY, TER.cur, TER.k);
  }
  dot79DrawBackdrop(c);   // 사문·마왕성 = 장식 바로 위, 모든 위험·설치·지면 표시 아래 (교차 검토: 위험 표시 가림 방지)
};
/* 경험치 보석 (render.js drawGems): 값 3 미만 작은 보석 · 12 미만 중간 · 그 이상 큰 보석, 2.4초마다 0.2초 반짝임 */
const _drawGems79 = drawGems;
drawGems = function (c, inView) {
  if (!DOT79.ok('gem')) return _drawGems79.apply(this, arguments);
  const bob = (Math.floor(G.time * 3) & 1) * DOT79.tw();
  for (const g of G.gems) {
    if (!inView(g.x, g.y, 10)) continue;
    const k = g.v < 3 ? 'small' : g.v < 12 ? 'medium' : 'large', q = G.time + g.x * 0.013 + g.y * 0.007, sh = ((q % 2.4) + 2.4) % 2.4 < 0.2;   // 음수 좌표 나머지 보정 (교차 검토)
    DOT79.put(c, 'gem', sh ? k + '_shine' : k, 0, g.x, g.y - bob, { anchor: 'mid' });
  }
};
/* 옛 도트 이름 → 새 그림 (drawSprite = 발바닥 기준, drawSpriteC = 가운데 기준) */
const _drawSprite79 = drawSprite, _drawSpriteC79 = drawSpriteC;
function dot79Sprite(c, name, frame, x, y, opt) {
  const o = opt || {}, white = o.mode === 'white', edge = o.mode === 'gold' ? '#ffd24a' : null, P = DOT79.put, F = DOT79.fr;
  switch (name) {
    case 'chest': if (!DOT79.ok('chest')) return false; { const i = F(3) % 4; return P(c, 'chest', i === 1 ? 'shine' : i === 3 ? 'shine' : 'closed', i === 3 ? 1 : 0, x, y, { anchor: 'mid', white, edge }); }
    case 'sealst': if (!DOT79.ok('sealstone')) return false; { const z = G.ph && G.ph.zone, rel = z && z.prog >= PH_CFG.zoneNeed * 0.8; return P(c, 'sealstone', rel ? 'released' : 'locked', 0, x, y, { white, edge }); }
    case 'tent': if (!DOT79.ok('camp')) return false; P(c, 'camp', 'idle', 0, x, y - 6, { white, edge }); return P(c, 'camp', 'fire', F(8), x, y + 12, { white, edge });   // 천막 + 앞 가운데 모닥불 함께
    case 'fire2': if (!DOT79.ok('camp')) return false; return true;   // 모닥불은 천막과 함께 그림 (옛 호출 건너뜀)
    // 수레: phase.js c.moving = 속도 > 0 (감속 중에도 굴러감, 정지·도착 시 멈춤)
    case 'cart': if (!DOT79.ok('cart')) return false; { const k = G.ph && G.ph.cart, mv = k && k.moving && !k.done; return P(c, 'cart', 'move', mv ? F(6) : 0, x, y, { anchor: 'mid', white, edge }); }
    case 'well': if (!DOT79.ok('spring')) return false; return P(c, 'spring', 'flow', F(2.5), x, y, { anchor: 'mid', white, edge });
    case 'cave': if (!DOT79.ok('cave')) return false; return P(c, 'cave', 'idle', 0, x, y, { white, edge });
    case 'sdoor': if (!DOT79.ok('sealdoor')) return false; { const v = G.ev && G.ev.cur, open = v && v.type === 'door' && v.stay > 0; return P(c, 'sealdoor', open ? 'open' : 'locked', 0, x, y, { white, edge }); }
    case 'rune': if (!DOT79.ok('ritual')) return false; { const h = DOT79.S.ritual.map.pulse[2] * DOT79.tw(); return P(c, 'ritual', 'pulse', F(2), x, y - h * 0.35, { anchor: 'mid', white, edge, alpha: edge ? 0.9 : 1 }); }
  }
  return false;
}
drawSprite = function (c, name, frame, x, by, opt) { if (!DOT79.on() || !dot79Sprite(c, name, frame, x, by, opt)) return _drawSprite79.apply(this, arguments); };
drawSpriteC = function (c, name, frame, x, y, opt) { if (!DOT79.on() || !dot79Sprite(c, name, frame, x, y, opt)) return _drawSpriteC79.apply(this, arguments); };

/* 사문·마왕성 배경 (가안): 등장 지점 위쪽 사문 50·마왕성 90에 바닥선(위에서 본 화면의 뒤쪽, 몸에 가려지지 않게), 장식 층(drawFieldScenery 끝) */
function dot79Backdrop(e, kind) {
  if (!e) return;
  G.w79 = { kind, gk: e.gk, x: e.x, y: e.y - (kind === 'castle' ? 90 : 50), t0: G.time, mob: e };   // 화면 위쪽(뒤쪽)에 바닥선 — 등장 순간 몸에 가려지지 않게
}
const _gkSpawn79 = gkSpawn;
gkSpawn = function () { const had = G.gkMob; const r = _gkSpawn79.apply(this, arguments); if (G.gkMob && G.gkMob !== had && G.gkMob.gk && G.gkMob.gk !== 'demon') dot79Backdrop(G.gkMob, 'gate'); return r; };
const _dmSpawn79 = dmSpawn;
dmSpawn = function () { const had = G.gkMob; const r = _dmSpawn79.apply(this, arguments); if (G.gkMob && G.gkMob !== had && G.gkMob.gk === 'demon') dot79Backdrop(G.gkMob, 'castle'); return r; };
function dot79DrawBackdrop(c) {
  const w = G.w79; if (!w || !DOT79.on()) return;
  if (w.mob.dead) { if (w.dt == null) w.dt = G.time; if (G.time - w.dt > (w.kind === 'castle' ? 2 : 4)) { G.w79 = null; return; } }   // 쓰러진 뒤 사문 4초(열린 문)·마왕성 2초 뒤 사라짐
  const fade = w.dt != null ? clamp(1 - (G.time - w.dt - (w.kind === 'castle' ? 1 : 3)), 0, 1) : 1;
  if (w.kind === 'gate' && DOT79.ok('gates') && GATE79[w.gk]) DOT79.put(c, 'gates', GATE79[w.gk] + (w.mob.dead ? '_open' : '_closed'), 0, w.x, w.y, { alpha: fade });
  else if (w.kind === 'castle' && DOT79.ok('castle')) DOT79.put(c, 'castle', G.time - w.t0 < 0.8 ? 'rise' : 'idle', 0, w.x, w.y, { alpha: fade });
}
