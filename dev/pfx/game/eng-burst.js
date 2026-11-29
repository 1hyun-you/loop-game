// 회귀의 들판 — 엔지니어 대구경 포탄 작은 폭발 (Claude, 회차 110 C3): 반경 30 기준(24칸)
// 짧은 구리빛 섬광 → 둥근 화약 불덩이 몇 개 → 철회색 포연이 퍼지며 옅어짐, 철 파편 몇 점 (고리 없음)
import { clamp, ease, rng, TAU } from "../../core/index.js";
import { pal, px } from "./eng-pal.js";
export const meta = {
  name: "Engineer shell burst", desc: "A small shell detonation: a copper flash, a few round fireball lumps, iron-grey gunsmoke spreading and fading, flecks of shrapnel.",
  tags: ["game", "explosion"], size: [72, 72], origin: [36, 36], duration: 0.42, loop: false, fps: 30, bg: "ground",
  options: { radius: 24, seed: 7 },
};
export function draw(p, t, o) {
  const P = pal(), R = o.radius, g = ease.outCubic(clamp(t / 0.16)), f = clamp((t - 0.08) / 0.3);
  for (let i = 0; i < 7; i++) { const r = rng(o.seed, i), a = i / 7 * TAU + r.range(-0.3, 0.3), d = R * r.range(0.35, 0.7) * ease.outCubic(clamp(t / 0.35));   // 포연
    p.disc(Math.cos(a) * d, Math.sin(a) * d - t * 8, R * r.range(0.28, 0.4) * (0.6 + 0.6 * f), (q, ang) => (q > 0.7 ? P.S[2] : Math.cos(ang + 2.3) > 0.3 ? P.S[5] : P.S[3]), 0.7 * (1 - f)); }
  if (t < 0.18) for (let i = 0; i < 5; i++) { const r = rng(o.seed, i + 30), a = r.range(0, TAU), d = R * 0.3 * g, k = 1 - t / 0.18;   // 불덩이
    p.disc(Math.cos(a) * d, Math.sin(a) * d, R * 0.28 * (0.5 + g * 0.5) * k + 1, (q) => (q < 0.4 ? P.H[5] : q < 0.75 ? P.H[3] : P.C[2]), 1); }
  if (t < 0.06) { p.disc(0, 0, R * 0.35, (q) => (q < 0.5 ? P.C[6] : P.H[4]), 1); p.glow(0, 0, R * 1.2, P.H[4], 0.8); }
  else p.glow(0, 0, R, P.H[3], 0.4 * clamp(1 - t / 0.2));
  for (let i = 0; i < 9; i++) { const r = rng(o.seed, i + 60), a = r.range(0, TAU), k = clamp(t / 0.3); if (k >= 1) continue;   // 철 파편
    const d = R * r.range(0.7, 1.15) * ease.outCubic(k); px(p, Math.cos(a) * d, Math.sin(a) * d, i % 3 ? P.F[4] : P.C[5], 1 - k * k); }
}
