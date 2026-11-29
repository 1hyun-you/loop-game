// 회귀의 들판 — 프리스트 금빛 촛대 그을림(회차 110 C5): 촛불 빛 안 적이 0.5초마다 빛에 그을림 — 적 몸의 작은 금빛 불티가 깜빡이고 2~3점이 위로 튐 (Claude)
// 자주·여럿이 나오므로 아주 작게(지름 약 10칸), 적을 따라감(e)
import { fit, clamp, rng } from "../../core/index.js";
import { GD, LW, px } from "./pri-pal.js";
export const meta = {
  name: "Priest singe", desc: "A tiny golden ember flickers on the target and two or three sparks hop upward.",
  tags: ["game", "hit", "burn"], size: [20, 28], origin: [10, 18], duration: 0.3, loop: false, fps: 20, bg: "ground",
  options: { seed: 1 },
};
export function draw(p, t, o) {
  const G = fit(GD, 7), W = fit(LW, 5), k = clamp(t / meta.duration);
  if (k < 0.5) { const al = 1 - k * 2; px(p, 0, 0, W[4], al); px(p, -1, 0, G[5], al * 0.8); px(p, 1, 0, G[5], al * 0.8); px(p, 0, -1, G[6], al); px(p, 0, 1, G[2], al * 0.7); p.glow(0, 0, 5, G[5], 0.3 * al); }
  for (let i = 0; i < 3; i++) { const r = rng(o.seed, i), x = r.range(-4, 4) + r.range(-3, 3) * k, y = -k * r.range(8, 14); px(p, x, y, k < 0.5 ? G[6] : G[3], 1 - k); }
}
