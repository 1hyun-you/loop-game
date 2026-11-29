// 회귀의 들판 — 사령술사 연성 꿰뚫는 혼살(루프): 반투명 청백 화살대 + 보라 안개 깃 + 긴 흔들리는 꼬리 (Claude, 회차 110)
// 원점 = 화살촉, +x = 날아가는 방향, 위치는 게임 화살(shoot kind arrow)을 따라감 / 지나간 적 몸 일렁임은 nec-shiver
import { fit, TAU } from "../../core/index.js";
import { NV, SC, px } from "./nec-pal.js";
export const meta = {
  name: "Necro spirit arrow", desc: "A translucent pale arrow with misty violet fletching and a long wavering tail.",
  tags: ["game", "projectile", "loop"], size: [52, 16], origin: [40, 8], duration: 0.3, loop: true, fps: 20, bg: "ground",
  options: {},
};
export function draw(p, t) {
  const V = fit(NV, 7), S = fit(SC, 7), ph = t / meta.duration * TAU;
  for (let x = -16; x <= 0; x++) px(p, x, 0, S[4], 0.75);                                  // 화살대
  px(p, 1, 0, S[6], 0.95); px(p, 0, -1, S[5], 0.8); px(p, 0, 1, S[5], 0.8); px(p, -1, -2, S[3], 0.7); px(p, -1, 2, S[3], 0.7);   // 촉
  for (let i = 0; i < 5; i++) { const x = -14 - i, w = Math.sin(ph + i) * 0.6; px(p, x, -2 - i * 0.4 + w, V[5], 0.6); px(p, x, 2 + i * 0.4 + w, V[5], 0.6); }   // 깃
  for (let i = 0; i < 20; i++) { const x = -19 - i, y = Math.sin(i * 0.5 - ph) * i * 0.12; px(p, x, y, V[4], 0.5 * (1 - i / 20)); }   // 꼬리
  p.glowLine(-14, 0, 1, 0, 3, S[4], 0.3);
}
