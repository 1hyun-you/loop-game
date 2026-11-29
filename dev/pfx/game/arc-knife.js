// 회귀의 들판 — 궁수 연성 사냥칼 던지기 비행(루프, vx·vy로 날아감): 회전하는 사냥칼 + 연두 회전 잔상 (Claude, 회차 110 C2)
// 규칙: 허리의 사냥칼을 던져 그음, 칼은 회전하며 날아감 — 도적 표창(네 갈래 별)과 구분: 한쪽 날 + 갈색 손잡이 1자루
// 원점 = 칼 중심 / 옛 임시 도형(drawA63 knives 회전 칼) 대체 가안
import { TAU } from "../../core/index.js";
import { cols, px } from "./arc-pal.js";
export const meta = {
  name: "Archer hunting knife", desc: "A single-edged hunting knife with a brown grip tumbles end over end inside a faint lime blur.",
  tags: ["game", "projectile", "loop"], size: [28, 28], origin: [14, 14], duration: 0.16, loop: true, fps: 40, bg: "ground",
  options: {},
};
export function draw(p, t, o) {
  const S = cols(), L = S.LG, A = S.AW, W = S.WD, rot = (t / meta.duration) * TAU;
  for (let a = 0; a < TAU; a += 0.1) { const d = ((a - rot) % TAU + TAU) % TAU; if (d < 2.4) px(p, Math.cos(a) * 9, Math.sin(a) * 9, L[4], 0.35 * (1 - d / 2.4)); }   // 잔상 (반 바퀴만)
  const ux = Math.cos(rot), uy = Math.sin(rot), nx = -uy, ny = ux;
  for (let d = 0; d <= 8; d += 0.5) { const w = d < 6 ? 1.2 : 1.2 * (8 - d) / 2; for (let s = -w; s <= 0.5; s += 0.5) px(p, ux * d + nx * s, uy * d + ny * s, s < -0.6 ? A[4] : A[2]); }   // 날 (한쪽 날)
  for (let s = -2; s <= 2; s++) px(p, nx * s * 0.8, ny * s * 0.8, W[5]);                  // 날밑
  for (let d = 1; d <= 5; d += 0.5) { px(p, -ux * d, -uy * d, W[3]); px(p, -ux * d + nx * 0.5, -uy * d + ny * 0.5, W[4]); }   // 손잡이
}
