// 회귀의 들판 — 사령술사 영혼 떨어짐(0.45초): 쓰러진 자리에서 청백 영혼 불꽃이 톡 솟았다 흔들리며 땅에 내려앉음 (Claude, 회차 110)
// 이후 바닥 영혼은 게임 그림(작은 청백 불꽃)이 이어받음 / 원점 = 처치 자리
import { fit, clamp, ease } from "../../core/index.js";
import { NV, SC, px, flame } from "./nec-pal.js";
export const meta = {
  name: "Necro soul drop", desc: "A small pale soul flame pops up from where the enemy fell, sways, and settles onto the ground.",
  tags: ["game", "soul", "pickup"], size: [28, 44], origin: [14, 32], duration: 0.45, loop: false, fps: 30, bg: "ground",
  options: {},
};
export function draw(p, t) {
  const V = fit(NV, 7), S = fit(SC, 7), k = clamp(t / 0.45), y = -Math.sin(Math.PI * Math.min(1, k * 1.2)) * 14 * (1 - k * 0.4), s = 1 + 0.4 * Math.sin(Math.PI * k);
  flame(p, Math.sin(t * 20) * 1.5 * (1 - k), y - 2, 2.2 * s, 6 * s, t * 18, [V[5], S[3], S[4], S[6]], 1 - clamp((t - 0.4) / 0.05));
  if (t < 0.12) for (let i = 0; i < 5; i++) { const a = i * 1.26, d = t * 90; px(p, Math.cos(a) * d * 0.4, -Math.abs(Math.sin(a)) * d * 0.4, S[4], 1 - t / 0.12); }
  p.glow(0, y - 3, 6, S[4], 0.4); p.glow(0, 0, 5, V[5], 0.2 * k);
}
