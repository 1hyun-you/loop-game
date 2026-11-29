// 회귀의 들판 — 드루이드 이펙트 공용 색·도구 (0.80 가안, Claude, 회차 110) · 기준 DESIGN 10장 드루이드 3색 + DOT_STYLE '이펙트' 장
// 짙은 초록 잎(주색 #2E6B34 계열) + 나무 갈색(보조색 #6B4A2B 계열) + 꽃가루 노랑(포인트 #E6D86A, 번쩍임·핵심부만 작게)
// 형태 구분: 늑대 = 가늘고 빠른 초록(LF 위주), 곰 = 굵고 큰 갈색(BR 위주) / 만월·3단계만 달빛 크림(MN)
// 금지: 자홍·분홍(적 예고 전용), 순수 흰색·검은색, 궁수 연두(#9BD94A)와 겹치는 밝은 연두 넓게, 도적 청록·은백, 광전사 붉은색
export const LF = ["#0c2410", "#163d1c", "#22552a", "#2e6b34", "#45874a", "#68a862", "#a4cf8c"];   // 잎 초록 (짙음 → 밝은 면)
export const BR = ["#1e140b", "#33231a", "#4f3722", "#6b4a2b", "#8a6440", "#ab8458", "#cfae80"];   // 나무·뿌리 갈색
export const PL = ["#4a4418", "#8a7f2e", "#c4b84a", "#e6d86a", "#f4ecaa", "#fbf6d8"];              // 꽃가루 노랑 (포인트)
export const MN = ["#5a5a44", "#9c9a78", "#d8d4ac", "#efeccc", "#fbf8e6"];                         // 달빛 크림 (만월·야성 3단계 전용)
export const SAP = ["#26340e", "#3f5a18", "#5f8424", "#8aac36", "#bcd062"];                        // 독액 (식충 꽃 전용, 황록)
export const SOIL = ["#1c150e", "#2e2318", "#46362a", "#5e4b38", "#7a644c", "#9a8466"];            // 흙·흙먼지
// 반투명: 바둑판 점무늬 없이 실제 반투명으로 섞음 (도적 rog-pal.js와 같은 방식)
export const px = (p, x, y, c, a = 1) => { if (a >= 0.98) p.dot(x, y, c, 1); else if (a > 0.02) p.blend(x, y, c, a); };
/** 굵은 선: 반지름 w/2 원을 0.5칸 간격으로 찍음, c(u, e) = 색 함수(u 길이 0..1, e 가장자리 0..1) */
export function thick(p, x0, y0, x1, y1, w, c, a = 1) {
  const L = Math.hypot(x1 - x0, y1 - y0), n = Math.max(1, Math.ceil(L * 2)), r = Math.max(0.5, w / 2);
  for (let i = 0; i <= n; i++) {
    const u = i / n, x = x0 + (x1 - x0) * u, y = y0 + (y1 - y0) * u;
    const m = Math.ceil(r);
    for (let dy = -m; dy <= m; dy++) for (let dx = -m; dx <= m; dx++) {
      const e = Math.hypot(dx, dy) / (r + 0.35); if (e > 1) continue;
      px(p, x + dx, y + dy, typeof c === "function" ? c(u, e, dx, dy) : c, typeof a === "function" ? a(u) : a);
    }
  }
}
/** 꺾인 줄기: 점 목록을 굵기 w(u)로 이음 */
export function stem(p, pts, w, c, a = 1) {
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], u = i / (pts.length - 1);
    thick(p, x0, y0, x1, y1, typeof w === "function" ? w(u) : w, (v, e, dx, dy) => (typeof c === "function" ? c(u, e, dx, dy) : c), typeof a === "function" ? a(u) : a);
  }
}
/** 잎 한 장: 중심 (x, y), 방향 ang, 반길이 L, 최대 반폭 W, 색 3단계 [그림자, 기본, 밝은 면], 잎맥은 밝은 면 */
export function leaf(p, x, y, ang, L, W, C, a = 1) {
  const ux = Math.cos(ang), uy = Math.sin(ang);
  for (let s = -L; s <= L; s += 0.5) {
    const u = (s + L) / (2 * L), hw = W * Math.pow(Math.sin(Math.PI * u), 0.85);
    for (let q = -hw; q <= hw; q += 0.5) {
      const X = x + ux * s - uy * q, Y = y + uy * s + ux * q;
      px(p, X, Y, Math.abs(q) < 0.5 && u > 0.15 ? C[2] : q < -hw * 0.35 ? C[2] : q > hw * 0.45 ? C[0] : C[1], a);
    }
  }
}
/** 가시 하나: (x, y)에서 방향 ang으로 길이 L짜리 삼각 가시 */
export function barb(p, x, y, ang, L, c, a = 1) {
  const ux = Math.cos(ang), uy = Math.sin(ang);
  for (let s = 0; s <= L; s += 0.5) { const hw = 0.9 * (1 - s / L); for (let q = -hw; q <= hw; q += 0.5) px(p, x + ux * s - uy * q, y + uy * s + ux * q, c, a); }
}
