// 회귀의 들판 — 사령술사 연성 도깨비불(루프): 화염구 모양 푸른 불꽃이 흔들리며 타고, 뒤로 작은 불티가 떨어짐 (Claude, 회차 110)
// 불 모양 유지(화염구 짝) — 화염술사 주황 불과 색으로, 망령·영혼과 불꽃 모양으로 구분 / 원점 = 불꽃 밑, 위치는 게임이 따라감
import { fit, TAU } from "../../core/index.js";
import { NV, SC, px, flame } from "./nec-pal.js";
export const meta = {
  name: "Necro will-o-wisp", desc: "A fireball-shaped blue flame flickers and sways, shedding tiny cold sparks behind it.",
  tags: ["game", "fire", "loop"], size: [30, 38], origin: [15, 24], duration: 0.5, loop: true, fps: 20, bg: "ground",
  options: {},
};
export function draw(p, t) {
  const V = fit(NV, 7), S = fit(SC, 7), ph = t / meta.duration * TAU;
  p.disc(0, -2, 7, V[4], 0.3);
  flame(p, 0, 0, 5, 12 + Math.sin(ph * 2) * 1.5, ph * 2, [V[5], S[2], S[4], S[6]], 0.95);
  flame(p, Math.sin(ph) * 2, -2, 2.2, 6, ph * 3 + 1, [S[3], S[4], S[5], S[6]], 0.9);
  for (let i = 0; i < 4; i++) { const k = (t / meta.duration + i / 4) % 1; px(p, Math.sin(i * 2.1 + ph) * 3, 4 + k * 8, k < 0.5 ? S[4] : V[5], 1 - k); }
  p.glow(0, -3, 11, S[4], 0.45 + 0.1 * Math.sin(ph * 3));
}
