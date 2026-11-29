// 회귀의 들판 — 불붙음 상태 (루프): 적 몸 여기저기 붙은 작은 불꽃 3송이 + 위로 날리는 불티·옅은 연기 (Claude, 회차 110 C1)
// 원점 = 적 중심, 적 반경 12 기준 — s = 적 반경 ÷ 12 / 화염술사 전용 상태라 다른 인물 이펙트에 쓰지 않음
import { clamp, rng, fit } from "../../core/index.js";
import { noiseFor, flameTongue, ember, soft, looped } from "../fire/_lib.js";
import { HOT, EMB, ASH } from "./pyr-pal.js";
export const meta = {
  name: "Pyro burning", desc: "A burning enemy: three small flames clinging to its body at different spots, flickering, with embers and a thin warm smoke drifting up.",
  tags: ["game", "fire", "status", "loop"], size: [36, 44], origin: [18, 26], duration: 0.8, loop: true, fps: 20, bg: "ground",
  options: { seed: 13 },
};
const D = meta.duration, NL = noiseFor(D), SPOTS = [[-6, 2, 8], [5, -3, 10], [0, 6, 6]];
export function draw(p, t, o) {
  const H = HOT(), E = EMB(), A = fit(ASH, 5), N = (r, s = 0, off = 0) => NL(t, r, s, off);
  looped(t, D, 3, o.seed + 5, (r) => ({ x: r.range(-5, 5), life: r.range(0.5, 0.8) }), (q, age) => { const k = age / q.life; soft(p, q.x + k * 2, -6 - k * 14, 1.5 + k * 2, A[4], 0.16 * Math.sin(Math.PI * k)); });
  SPOTS.forEach(([x, y, h], i) => flameTongue(p, x, y, h * (0.8 + 0.25 * N(4, i)), 2.6, N(2, 9 + i) * 2, N, 20 + i, H));
  p.glow(0, -2, 12, H[3], 0.25);
  looped(t, D, 6, o.seed, (r) => ({ x: r.range(-7, 7), v: r.range(14, 26), life: r.range(0.3, 0.6), ph: r.range(0, 6) }),
    (q, age) => { const k = clamp(1 - age / q.life); ember(p, q.x + Math.sin(age * 9 + q.ph) * 1.5, -8 - age * q.v, k, 1, E, q.ph + age * 30); });
}
