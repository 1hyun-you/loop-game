// 회귀의 들판 — 엔지니어 결전 병기 대형 포탄 폭발 (Claude, 회차 110 C3, 궁극기): 반경 110 기준(88칸)
// 파란 흰빛 섬광(포인트색 크게) → 구리 불덩이 덩어리 → 사방으로 꽂히는 구리 파편 줄(밀쳐냄) → 가장자리로 밀려나는 흙먼지 덩이 → 두꺼운 포연
// 박격포(흙이 솟구치는 착탄·팬 자리)와 구분: 이쪽은 직사 포탄의 섬광·파편 방사가 중심
import { clamp, ease, rng, TAU } from "../../core/index.js";
import { pal, px, bar } from "./eng-pal.js";
export const meta = {
  name: "Engineer siege blast", desc: "A giant cannon shell detonates: blue-white flash, roiling copper fireball, copper shrapnel streaks radiating out, dust shoved to the rim, thick gunsmoke.",
  tags: ["game", "explosion", "ult"], size: [224, 224], origin: [112, 112], duration: 0.75, loop: false, fps: 30, bg: "ground",
  options: { radius: 88, seed: 9 },
};
export function draw(p, t, o) {
  const P = pal(), R = o.radius, g = ease.outCubic(clamp(t / 0.25)), f = clamp((t - 0.25) / 0.5);
  for (let i = 0; i < 14; i++) { const r = rng(o.seed, i), a = i / 14 * TAU + r.range(-0.2, 0.2), d = R * r.range(0.8, 1.0) * g;   // 가장자리 흙먼지 덩이
    p.disc(Math.cos(a) * d, Math.sin(a) * d, R * r.range(0.1, 0.16) * (0.6 + g * 0.5), (q, ang) => (Math.cos(ang + 2.3) > 0.3 ? P.D[5] : P.D[3]), 0.65 * (1 - f)); }
  for (let i = 0; i < 12; i++) { const r = rng(o.seed, i + 20), a = r.range(0, TAU), d = R * r.range(0.15, 0.5) * ease.outCubic(clamp(t / 0.5));   // 포연
    p.disc(Math.cos(a) * d, Math.sin(a) * d - t * 8, R * r.range(0.14, 0.22) * (0.6 + 0.6 * clamp(t / 0.6)), (q, ang) => (q > 0.7 ? P.S[2] : Math.cos(ang + 2.3) > 0.3 ? P.S[5] : P.S[3]), 0.55 * (1 - f)); }
  const fb = clamp(1 - (t - 0.05) / 0.3);                                            // 구리 불덩이
  if (fb > 0) for (let i = 0; i < 9; i++) { const r = rng(o.seed, i + 40), a = r.range(0, TAU), d = R * 0.25 * g * r.range(0.3, 1);
    p.disc(Math.cos(a) * d, Math.sin(a) * d, R * r.range(0.14, 0.22) * (0.5 + 0.5 * g) * fb + 1, (q) => (q < 0.35 ? P.H[5] : q < 0.7 ? P.H[3] : P.C[2]), 1); }
  for (let i = 0; i < 18; i++) { const r = rng(o.seed, i + 60), a = i / 18 * TAU + r.range(-0.15, 0.15), k = clamp((t - 0.03) / 0.3); if (k <= 0 || k >= 1) continue;   // 파편 줄
    const d1 = R * r.range(0.75, 1.05) * ease.outCubic(k), d0 = d1 - R * 0.22 * (1 - k);
    bar(p, Math.cos(a) * d0, Math.sin(a) * d0, Math.cos(a) * d1, Math.sin(a) * d1, 1, (u) => (u > 0.7 ? P.C[6] : P.C[4]), 1 - k * 0.6); }
  if (t < 0.09) { const k = 1 - t / 0.09; p.disc(0, 0, R * 0.32 * (0.6 + 0.4 * k), (q) => (q < 0.5 ? P.B[6] : P.B[4]), 1); p.glow(0, 0, R * 1.4, P.B[3], 0.9 * k); }
  else p.glow(0, 0, R * 0.9, P.H[3], 0.5 * fb);
}
