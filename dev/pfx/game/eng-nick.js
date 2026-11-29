// 회귀의 들판 — 엔지니어 연성 칼날 드론 긋기 (Claude, 회차 110 C3): 적 위 짧은 강철 칼자국 + 구리 불티가 진행 방향(+x)으로 튐
// 돌아오는 길 긋기 = 같은 효과 back 1(작고 옅게) / 도적 은빛 칼자국(rcut)과 구분 = 짧고 곧은 강철 줄 + 구리 불티(청록 없음)
import { clamp, ease, rng } from "../../core/index.js";
import { pal, px, bar } from "./eng-pal.js";
export const meta = {
  name: "Engineer drone nick", desc: "A short straight steel scratch across a target with copper sparks thrown forward.",
  tags: ["game", "hit"], size: [48, 40], origin: [24, 20], duration: 0.24, loop: false, fps: 30, bg: "ground",
  options: { back: 0, seed: 10 },
};
export function draw(p, t, o) {
  const P = pal(), s = o.back ? 0.7 : 1, L = 9 * s, k = ease.outCubic(clamp(t / 0.05)), f = clamp((t - 0.06) / 0.14);
  bar(p, -L, -L * 0.45, -L + 2 * L * k, -L * 0.45 + L * 0.9 * k, o.back ? 1 : 2, (u, w) => (w < 0 ? P.F[6] : P.F[4]), 1 - f);
  for (let i = 0; i < (o.back ? 4 : 7); i++) { const r = rng(o.seed, i), q = clamp(t / 0.22); if (q >= 1) continue;
    const a = r.range(-0.6, 0.6), d = 3 + q * r.range(6, 13) * s; px(p, Math.cos(a) * d, Math.sin(a) * d + q * q * 3, i % 2 ? P.C[6] : P.C[4], 1 - q); }
}
