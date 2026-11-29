// 회귀의 들판 — 프리스트 연성 결박진 원(회차 110 C5, 바닥 층): 적이 몰린 곳 바닥에 빛 문양 원이 한 바퀴 그려지고 사슬이 솟은 뒤 사라짐 (결계로 남지 않음) (Claude)
// 문양 = 두 겹 원 + 사이의 눈금 + 둘레 8개 마름모 매듭점(사슬이 솟는 자리) + 안쪽 천천히 도는 팔각 선 — 종교 문양(별·십자) 쓰지 않음
// 반경 60칸 = 게임 원 반경 60, 0.7초 / 다른 고리와 구분: 바닥에 새겨지는 기하 문양, 그려지는 방향이 보임
import { fit, clamp, ease, TAU } from "../../core/index.js";
import { GD, LW, px, ringPx } from "./pri-pal.js";
export const meta = {
  name: "Priest binding circle", desc: "A circle of light is traced on the ground: two rings with ticks between, eight diamond knots on the rim and a slowly turning octagon inside, fading once the chains have risen.",
  tags: ["game", "ground", "glyph"], size: [140, 140], origin: [70, 70], duration: 0.75, loop: false, fps: 24, bg: "ground",
  options: { radius: 60 },
};
export function draw(p, t, o) {
  const G = fit(GD, 7), W = fit(LW, 5), R = o.radius, draw = ease.outCubic(clamp(t / 0.16)), lim = -Math.PI + TAU * draw, al = Math.min(1, (1 - clamp((t - 0.45) / 0.3)) * 1.2), r2 = R * 0.78;
  const on = a => a <= lim;
  ringPx(p, 0, 0, R, 1.2, (x, y, v, a) => on(a) && px(p, x, y, v > 0 ? G[4] : G[6], al * 0.9));
  ringPx(p, 0, 0, r2, 0.8, (x, y, v, a) => on(a) && px(p, x, y, G[5], al * 0.75));
  for (let i = 0; i < 32; i++) { const a = -Math.PI + (i / 32) * TAU; if (!on(a)) continue; for (let s = r2 + 2; s < R - 2; s++) px(p, Math.cos(a) * s, Math.sin(a) * s, G[4], al * (i % 4 ? 0.4 : 0.8)); }
  const rot = t * 0.8;                                                              // 안쪽 팔각 선
  for (let i = 0; i < 8; i++) { const a0 = rot + (i / 8) * TAU, a1 = rot + ((i + 1) / 8) * TAU, rr = R * 0.5;
    if (i / 8 > draw) break;
    for (let u = 0; u <= 1; u += 0.03) px(p, Math.cos(a0) * rr * (1 - u) + Math.cos(a1) * rr * u, Math.sin(a0) * rr * (1 - u) + Math.sin(a1) * rr * u, G[4], al * 0.55); }
  for (let i = 0; i < 8; i++) { const a = -Math.PI + (i / 8) * TAU; if (!on(a)) continue; const x = Math.round(Math.cos(a) * R), y = Math.round(Math.sin(a) * R);   // 매듭점
    px(p, x, y, W[4], al); px(p, x + 1, y, G[6], al); px(p, x - 1, y, G[6], al); px(p, x, y + 1, G[6], al); px(p, x, y - 1, G[6], al); }
  p.glow(0, 0, R * 0.6, G[4], 0.12 * al);
}
