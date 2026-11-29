// 회귀의 들판 — 프리스트 연성 갈라지는 빛살 화살(회차 110 C5, 루프): 흰빛 심지의 가는 빛 화살 + 금빛 꼬리 + 가장자리 하늘빛 (Claude)
// +x = 날아가는 방향 (게임 rot), 위치는 게임 인스턴스 vx·vy 또는 투사체 좌표 / 궁수 연두 화살과 색·빛 재질로 구분
import { fit, TAU } from "../../core/index.js";
import { GD, LW, SK, px } from "./pri-pal.js";
export const meta = {
  name: "Priest light arrow", desc: "A thin arrow of light with a white core, a golden tail and a faint sky-blue fringe.",
  tags: ["game", "projectile", "loop"], size: [40, 12], origin: [30, 6], duration: 0.2, loop: true, fps: 20, bg: "ground",
  options: {},
};
export function draw(p, t) {
  const G = fit(GD, 7), W = fit(LW, 5), S = fit(SK, 5), sh = Math.sin((t / meta.duration) * TAU);
  for (let i = 0; i < 26; i++) { const u = i / 26; px(p, -i, 0, i < 8 ? W[4] : G[5], 1 - u * 0.85); if (i < 16) { px(p, -i, -1, i < 5 ? G[6] : G[4], 0.6 * (1 - u)); px(p, -i, 1, i < 5 ? G[6] : G[4], 0.6 * (1 - u)); } }
  px(p, 1, 0, W[4]); px(p, 2, 0, G[6]); px(p, 0, -1, G[6]); px(p, 0, 1, G[6]); px(p, -1, -2, S[2], 0.7); px(p, -1, 2, S[2], 0.7);   // 작은 마름모 촉
  p.glowLine(-12, 0, 2, 0, 3, sh > 0 ? S[2] : G[5], 0.3);
}
