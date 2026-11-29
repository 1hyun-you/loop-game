// 회귀의 들판 — 드루이드 수호목 잎 흩뿌림(체력 회복, 0.80 가안): 고목이 사라지며 잎이 드루이드 둘레로 나풀나풀 내려앉고 꽃가루 빛이 위로 오름 (Claude, 회차 110)
// 회복 공통색(초록 십자 등) 쓰지 않음(DESIGN 10장) / 원점 = 드루이드 발밑
import { fit, clamp, rng, TAU } from "../../core/index.js";
import { LF, PL, px, leaf } from "./dru-pal.js";
export const meta = {
  name: "Druid leaf shower", desc: "Leaves flutter down around the druid while small pollen lights rise from the ground.",
  tags: ["game", "buff"], size: [120, 120], origin: [60, 84], duration: 1.1, loop: false, fps: 30, bg: "ground",
  options: { seed: 47 },
};
export function draw(p, t, o) {
  const G = fit(LF, 7), Y = fit(PL, 6);
  for (let i = 0; i < 18; i++) { const r = rng(o.seed, i), t0 = r.range(0, 0.3), k = clamp((t - t0) / 0.75); if (k <= 0 || k >= 1) continue;
    const x0 = r.range(-34, 34), x = x0 + Math.sin(k * 7 + i) * 6, y = -70 + k * r.range(64, 78), a = Math.sin(k * 6 + i) * 1.2;
    leaf(p, x, y, a, 2.6, 1.3, [G[2], G[4], G[6]], Math.min(1, k * 5) * (1 - clamp((k - 0.8) / 0.2))); }
  for (let i = 0; i < 12; i++) { const r = rng(o.seed, i + 50), k = clamp((t - r.range(0.2, 0.6)) / 0.45); if (k <= 0 || k >= 1) continue;
    const x = r.range(-18, 18), y = -k * r.range(20, 34); px(p, x, y, k < 0.5 ? Y[5] : Y[3], 1 - k); if (k < 0.4) p.glow(x, y, 3, Y[3], 0.25 * (1 - k)); }
  if (t > 0.3 && t < 0.8) p.disc(0, 0, 16, Y[3], d => 0.12 * Math.sin(Math.PI * (t - 0.3) / 0.5) * (1 - d));
}
