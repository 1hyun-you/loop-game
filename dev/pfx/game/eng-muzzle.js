// 회귀의 들판 — 엔지니어 총구 불꽃 (Claude, 회차 110 C3): 포탑·쌍열·회전 기관포·일제 사격·결전 병기 발사
// 앞(+x)으로 뻗는 구리빛 불꽃 + 옆으로 터지는 작은 꽃잎 + 화약 연기 / twin = 포신 2개 동시, rapid(0~1) = 기관포 과열(포신 달아오름·탄피 배출), big = 일제 사격·결전 병기(옆으로 밀려나는 포연)
import { clamp, ease, rng, TAU } from "../../core/index.js";
import { pal, px } from "./eng-pal.js";
export const meta = {
  name: "Engineer muzzle flash", desc: "A short copper muzzle flash with side petals and a puff of gunsmoke; twin barrels, overheating rotary gun with ejected casings, or a heavy blast that shoves smoke sideways.",
  tags: ["game", "muzzle"], size: [96, 64], origin: [16, 32], duration: 0.35, loop: false, fps: 30, bg: "ground",
  options: { twin: 0, rapid: 0, big: 0, seed: 3 },
};
function flash(p, oy, L, W, k, P) {
  if (k <= 0) return;
  for (let x = 0; x <= L; x += 0.5) { const u = x / L, w = W * Math.sin(Math.PI * Math.min(1, u * 1.6)) * (1 - u * 0.5) * k;   // 앞 불꽃 (가운데 가장 밝음)
    for (let s = -w; s <= w; s += 0.5) { const e = Math.abs(s) / (w || 1); px(p, x, oy + s, e < 0.35 && u < 0.6 ? P.C[6] : e < 0.7 ? P.H[4] : P.C[3], 1); } }
  for (const sg of [-1, 1]) for (let d = 0; d <= L * 0.35 * k; d += 0.5) px(p, d * 0.5, oy + sg * (W * 0.6 + d * 0.8), d < L * 0.15 ? P.H[5] : P.C[3], 1);   // 옆 꽃잎
  p.glow(L * 0.25, oy, L * 0.7, P.H[4], 0.55 * k);
}
export function draw(p, t, o) {
  const P = pal(), big = o.big ? 1 : 0, L = big ? 26 : 10, W = big ? 7 : 3, fl = clamp(1 - t / (big ? 0.12 : 0.07));
  const ys = o.twin ? [-4, 4] : [0];
  for (const y of ys) flash(p, y, L * (1 + o.rapid * 0.3), W, fl, P);
  if (o.rapid > 0) {                                                                // 기관포 과열: 포신 끝 달아오름 + 탄피
    p.glow(-3, 0, 5 + 4 * o.rapid, P.H[3], 0.25 + 0.35 * o.rapid); px(p, -2, 0, o.rapid > 0.6 ? P.H[5] : P.C[4], 0.9);
    for (let i = 0; i < 2; i++) { const r = rng(o.seed, i), k = clamp(t / 0.3); if (k >= 1) continue;
      const x = -6 - k * r.range(4, 9), y = 3 + k * r.range(8, 14) - Math.sin(k * Math.PI) * 6;
      px(p, x, y, P.C[5], 1 - k); px(p, x + 1, y, P.C[3], 1 - k); }
  }
  const n = big ? 12 : 4, sm = clamp(t / (big ? 0.35 : 0.25));                     // 화약 연기
  for (let i = 0; i < n; i++) { const r = rng(o.seed, i + 20), side = big && i % 2 ? (i % 4 === 1 ? -1 : 1) : 0;
    const dx = side ? r.range(4, 14) * ease.outCubic(sm) : L * r.range(0.4, 1.1) * ease.outCubic(sm) + 2, dy = side ? side * r.range(10, 26) * ease.outCubic(sm) : r.range(-3, 3);
    if (sm < 1) p.disc(dx, dy + (ys.length > 1 ? (i % 2 ? 4 : -4) : 0), (big ? 5 : 2.4) * (0.6 + sm * 0.8), (d) => (d < 0.5 ? P.S[5] : P.S[3]), 0.55 * (1 - sm)); }
}
