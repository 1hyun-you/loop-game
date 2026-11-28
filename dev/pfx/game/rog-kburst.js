// 회귀의 들판 — 대역 통나무 쿠나이 폭발(0.78): 통나무가 터지며 쿠나이 10자루가 사방으로 날아감 + 연막 (Claude, 회차 108)
import { fit, clamp, ease, rng, TAU } from "../../core/index.js";
import { SV, SMOKE, TL, px } from "./rog-pal.js";
export const meta = {
  name: "Rogue kunai burst", desc: "A puff of grey smoke bursts and ten kunai fly out in every direction, silver streaks trailing.",
  tags: ["game", "burst", "projectile"], size: [248, 248], origin: [124, 124], duration: 0.45, loop: false, fps: 30, bg: "ground",
  options: { radius: 112, n: 10, seed: 2 },
};
export function draw(p, t, o) {
  const S = fit(SV, 7), M = fit(SMOKE, 7), T = fit(TL, 5), R = o.radius, k = clamp(t / 0.3), d = R * ease.outCubic(k), fade = clamp((t - 0.3) / 0.15);
  for (let i = 0; i < 7; i++) { const r = rng(o.seed, i), a = i / 7 * TAU, dd = 10 * ease.outCubic(clamp(t / 0.2));   // 가운데 연막
    p.disc(Math.cos(a) * dd, Math.sin(a) * dd * 0.8, r.range(6, 9) * (1 - fade * 0.5), (q, ang) => (Math.cos(ang + 2.3) > 0.3 && q > 0.3 ? M[5] : q > 0.75 ? M[2] : M[3]), 0.8 * (1 - clamp(t / 0.45))); }
  if (t < 0.08) p.glow(0, 0, 18, S[4], 0.6);
  for (let i = 0; i < o.n; i++) {
    const a = i / o.n * TAU, ux = Math.cos(a), uy = Math.sin(a), x = ux * d, y = uy * d, al = 1 - fade;
    for (let s = 6; s < Math.min(d, 40); s += 1) px(p, x - ux * s, y - uy * s, S[3], al * 0.5 * (1 - s / 40));   // 꼬리
    for (let s = -4; s <= 6; s += 0.5) { const w = s > 2 ? (6 - s) * 0.4 : s > -1 ? 1.2 : 0.5;                  // 쿠나이: 날 + 자루 + 고리
      for (let q = -w; q <= w; q += 0.5) px(p, x + ux * s - uy * q, y + uy * s + ux * q, s > -1 ? (q < 0 ? S[6] : S[4]) : S[1], al); }
    px(p, x - ux * 6, y - uy * 6, T[2], al);
  }
}
