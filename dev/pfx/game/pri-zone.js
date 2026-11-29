// 회귀의 들판 — 프리스트 하늘의 대종 범위(회차 110 C5, 바닥 층 루프 6초): 받는 피해 -30%·회복 범위 표시 — 옅은 금빛 바닥 빛 + 천천히 도는 빛 점 둘레(실선 고리 아님) (Claude)
// 원점 = 대종 자리, 반경 150칸, 유지 시간은 게임 life
import { fit, TAU } from "../../core/index.js";
import { GD, LW, SK, px } from "./pri-pal.js";
export const meta = {
  name: "Priest great bell sanctuary", desc: "A faint golden glow pools on the ground under the great bell, its edge marked by slowly circling dots of light rather than a solid ring.",
  tags: ["game", "ground", "zone", "loop"], size: [316, 316], origin: [158, 158], duration: 2.0, loop: true, fps: 12, bg: "ground",
  options: { radius: 150 },
};
export function draw(p, t, o) {
  const G = fit(GD, 7), W = fit(LW, 5), S = fit(SK, 5), R = o.radius, ph = t / meta.duration, br = 0.85 + 0.15 * Math.sin(ph * TAU * 2);
  p.disc(0, 0, R, G[4], d => 0.07 * br * (0.4 + 0.6 * d * d));
  const n = 40;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * TAU + ph * TAU * 0.25, big = i % 5 === 0, x = Math.cos(a) * R, y = Math.sin(a) * R;
    px(p, x, y, big ? W[4] : G[5], 0.75 * br); if (big) { px(p, x + 1, y, G[5], 0.5); px(p, x - 1, y, G[5], 0.5); px(p, x, y + 1, G[5], 0.5); px(p, x, y - 1, G[5], 0.5); }
  }
  for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU - ph * TAU * 0.5, r = R * (0.3 + 0.1 * i); px(p, Math.cos(a) * r, Math.sin(a) * r - 4 * Math.sin(ph * TAU + i), S[2], 0.5); }   // 회복 알갱이
}
