// 회귀의 들판 — 사령술사 영혼 방출 작은 영혼(루프): 청백 영혼 덩이 + 뒤로 흔들리며 끌리는 보라 꼬리 (Claude, 회차 110)
// 원점 = 영혼 머리, +x = 날아가는 방향 (게임에서 각도, 위치는 PFX72 인스턴스 vx·vy 또는 게임 좌표 따라감)
import { fit, TAU } from "../../core/index.js";
import { NV, SC, px } from "./nec-pal.js";
export const meta = {
  name: "Necro soul mote", desc: "A small pale soul head with a wavering violet tail.",
  tags: ["game", "projectile", "loop"], size: [26, 14], origin: [18, 7], duration: 0.3, loop: true, fps: 20, bg: "ground",
  options: {},
};
export function draw(p, t) {
  const V = fit(NV, 7), S = fit(SC, 7), ph = t / meta.duration * TAU;
  for (let i = 1; i <= 14; i++) { const y = Math.sin(i * 0.6 - ph) * i * 0.18, a = 1 - i / 15; px(p, -i, y, i < 4 ? S[3] : V[5], 0.85 * a); if (i < 8) px(p, -i, y + 1, V[3], 0.5 * a); }
  p.disc(0, 0, 2.6, V[5], 0.5); p.disc(0, 0, 1.8, S[4], 1); px(p, 1, -1, S[6]); p.glow(0, 0, 5, S[4], 0.4);
}
