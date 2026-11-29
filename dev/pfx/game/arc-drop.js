// 회귀의 들판 — 궁수 사냥 개시 쏟아지는 화살 1발(0.32초): 그림자가 좁혀지다 위에서 꽂힘 → 깃이 보이는 꽂힌 화살 + 흙먼지 덩이 (Claude, 회차 110 C2)
// 위에서 본 모양: 꽂힌 화살 = 깃 십자 + 짧은 대, 흙먼지는 고리 대신 덩이 6개 / 원점 = 꽂힌 자리, r = 피해 반경(칸, 28 → 22)
import { clamp, ease, rng, TAU } from "../../core/index.js";
import { cols, px } from "./arc-pal.js";
export const meta = {
  name: "Archer arrow rain drop", desc: "A shadow tightens, an arrow strikes from above, and it stands fletching-up in a burst of dust clumps.",
  tags: ["game", "impact", "ultimate"], size: [56, 64], origin: [28, 36], duration: 0.32, loop: false, fps: 30, bg: "ground",
  options: { r: 22, seed: 1 },
};
export function draw(p, t, o) {
  const S = cols(), L = S.LG, A = S.AW, W = S.WD, R = o.r, T0 = 0.1;
  if (t < T0) {                                                                            // 떨어지는 중: 그림자 좁혀짐 + 위에서 내려오는 짧은 빛줄
    const q = t / T0; p.ellipse(0, 0, 5 * (1.6 - q), 2.4 * (1.6 - q), W[1], 0.35 + 0.3 * q);
    const y = -26 * (1 - q); for (let d = 0; d < 10; d += 0.5) px(p, d * 0.25, y - d, d < 2 ? A[4] : L[5], 0.9 * (1 - d / 10));
    return;
  }
  const k = clamp((t - T0) / (meta.duration - T0));
  if (k < 0.3) p.glow(0, 0, R * 0.6, L[5], 0.4 * (1 - k / 0.3));
  for (let i = 0; i < 6; i++) {                                                            // 흙먼지 덩이
    const r = rng(o.seed, i), a = i * TAU / 6 + r.range(-0.4, 0.4), d = ease.outCubic(k) * R * r.range(0.55, 0.9);
    p.disc(Math.cos(a) * d, Math.sin(a) * d * 0.85, r.range(2, 3.2) * (1 - k * 0.6), i % 2 ? W[4] : W[3], 0.6 * (1 - k));
  }
  const fa = 1 - clamp((k - 0.6) / 0.4);                                                   // 꽂힌 화살: 깃 십자 + 대 그림자
  for (let d = 0; d <= 5; d += 0.5) px(p, d * 0.5, d, W[2], 0.5 * fa);
  for (let s = -3; s <= 3; s++) { px(p, s, 0, Math.abs(s) > 1 ? L[5] : A[3], fa); px(p, 0, s, Math.abs(s) > 1 ? L[4] : A[3], fa); }
  px(p, 0, 0, W[4], fa);
}
