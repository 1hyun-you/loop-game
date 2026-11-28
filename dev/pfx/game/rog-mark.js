// 회귀의 들판 — 그림자 잠행 표식(0.78, 루프): 스친 적 머리 위 작은 청록 마름모 문양이 깜빡임 (Claude, 회차 108)
import { fit, TAU } from "../../core/index.js";
import { SH, TL, px } from "./rog-pal.js";
export const meta = {
  name: "Rogue mark", desc: "A tiny teal diamond sigil pulses over the marked target.",
  tags: ["game", "status", "loop"], size: [20, 20], origin: [10, 10], duration: 0.6, loop: true, fps: 20, bg: "ground",
  options: {},
};
export function draw(p, t, o) {
  const K = fit(SH, 7), T = fit(TL, 5), ph = Math.sin(t / meta.duration * TAU), r = 4 + (ph > 0.3 ? 1 : 0);
  for (let i = -r; i <= r; i++) { const h = r - Math.abs(i); px(p, i, -h, K[1]); px(p, i, h, K[1]); }
  for (let i = -r + 1; i <= r - 1; i++) { const h = r - 1 - Math.abs(i); for (let j = -h; j <= h; j++) px(p, i, j, Math.abs(i) + Math.abs(j) < 2 ? T[4] : T[2]); }
  p.glow(0, 0, 7, T[2], 0.2 + 0.2 * ph);
}
