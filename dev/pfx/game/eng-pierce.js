// 회귀의 들판 — 엔지니어 연성 쇠뇌 포대 꿰뚫음 (Claude, 회차 110 C3): 쇠살이 지나간 적 위, 진행 방향(+x)
// 쇠살이 박혔다 빠져나간 자리의 짧은 철빛 번쩍 + 앞쪽 좁은 부채꼴로 튀는 쇳조각·구리 불티 + 뒤로 남는 가는 관통 줄 (폭발 없음)
import { clamp, ease, rng } from "../../core/index.js";
import { pal, px, bar } from "./eng-pal.js";
export const meta = {
  name: "Engineer bolt pierce", desc: "Where a heavy crossbow bolt punches through: a quick steel glint, iron splinters and copper sparks sprayed forward in a narrow fan, a thin through-line left behind.",
  tags: ["game", "hit"], size: [64, 40], origin: [24, 20], duration: 0.22, loop: false, fps: 30, bg: "ground",
  options: { seed: 14 },
};
export function draw(p, t, o) {
  const P = pal(), f = clamp(t / 0.22);
  bar(p, -18, 0, 4, 0, 1, (u) => (u > 0.8 ? P.F[6] : P.F[3]), 0.6 * (1 - f));         // 관통 줄
  if (t < 0.05) { for (let s = -3; s <= 3; s++) px(p, 0, s, Math.abs(s) < 2 ? P.F[6] : P.F[4]); p.glow(0, 0, 6, P.C[4], 0.5); }
  for (let i = 0; i < 9; i++) { const r = rng(o.seed, i), a = r.range(-0.45, 0.45), d = 3 + ease.outCubic(f) * r.range(8, 22);
    if (f >= 1) continue; const x = Math.cos(a) * d, y = Math.sin(a) * d;
    if (i % 3) px(p, x, y, P.F[5], 1 - f); else { px(p, x, y, P.C[6], 1 - f); px(p, x - 1, y, P.C[3], 1 - f); } }
}
