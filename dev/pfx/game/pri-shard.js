// 회귀의 들판 — 프리스트 성검 빛 조각(회차 110 C5, 루프): 벤 적에게서 떨어져 머리 위 여신에게 날아가는 반짝이는 마름모 조각 (Claude)
// 날아가는 위치는 게임 인스턴스 vx·vy (life = 도착 시간), 꼬리는 -x 방향 → 게임 rot = 날아가는 방향
import { fit, TAU } from "../../core/index.js";
import { GD, LW, px } from "./pri-pal.js";
export const meta = {
  name: "Priest light shard", desc: "A small twinkling diamond of light with a short golden tail, flying to the goddess above the priest.",
  tags: ["game", "projectile", "loop"], size: [24, 12], origin: [16, 6], duration: 0.2, loop: true, fps: 20, bg: "ground",
  options: {},
};
export function draw(p, t) {
  const G = fit(GD, 7), W = fit(LW, 5), tw = Math.sin((t / meta.duration) * TAU) > 0;
  for (let i = 1; i < 12; i++) px(p, -i, 0, i < 4 ? G[5] : G[3], 0.8 * (1 - i / 12));
  px(p, 0, 0, W[4]); px(p, 1, 0, tw ? W[4] : G[6]); px(p, -1, 0, G[6]); px(p, 0, -1, G[6]); px(p, 0, 1, G[6]);
  if (tw) { px(p, 0, -2, G[5], 0.7); px(p, 0, 2, G[5], 0.7); px(p, 2, 0, G[5], 0.7); }
  p.glow(0, 0, 4, G[5], 0.3);
}
