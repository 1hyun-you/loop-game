// 회귀의 들판 — 기폭찰 쿠나이 폭발(0.78): 부적이 번쩍이며 먹색 폭연이 둥글게 터지고 종잇조각·청록 불티가 흩어짐 (Claude, 회차 108)
// 불붙음 없음(rogue.md 4장) → 불꽃 대신 그림자 폭연 (도적 색 통일)
import { fit, clamp, ease, rng, TAU } from "../../core/index.js";
import { SH, SV, TL, px } from "./rog-pal.js";
export const meta = {
  name: "Rogue tag blast", desc: "A paper tag flares pale and pops into a round burst of dark smoke, scraps of paper and teal sparks flying.",
  tags: ["game", "explosion"], size: [88, 88], origin: [44, 44], duration: 0.45, loop: false, fps: 30, bg: "ground",
  options: { radius: 28, seed: 12 },
};
export function draw(p, t, o) {
  const S = fit(SV, 7), K = fit(SH, 7), T = fit(TL, 5), R = o.radius, g = ease.outCubic(clamp(t / 0.18)), fade = clamp((t - 0.15) / 0.3);
  if (t < 0.1) { p.disc(0, 0, R * 0.55 * (1 - t / 0.1) + 3, (d) => (d < 0.5 ? S[6] : T[3]), 1); p.glow(0, 0, R, T[2], 0.7 * (1 - t / 0.1)); }
  for (let i = 0; i < 10; i++) { const r = rng(o.seed, i), a = i / 10 * TAU + r.range(-0.2, 0.2), d = R * 0.6 * g;
    p.disc(Math.cos(a) * d, Math.sin(a) * d * 0.85, R * r.range(0.3, 0.45) * (1 - fade * 0.4), (q, ang) => (q > 0.75 ? K[1] : Math.cos(ang + 2.3) > 0.35 && q > 0.3 ? K[5] : K[3]), 0.85 * (1 - fade)); }
  p.glowRing(0, 0, R * g, 2, T[2], 0.35 * (1 - fade));
  for (let i = 0; i < 14; i++) { const r = rng(o.seed, i + 40), a = r.range(0, TAU), k = clamp(t / 0.42); if (k >= 1) continue;
    const d = R * r.range(0.6, 1.3) * ease.outCubic(k), x = Math.cos(a) * d, y = Math.sin(a) * d;
    if (i % 2) { px(p, x, y, i % 4 === 1 ? "#e8dcb8" : "#c9bb92", 1 - k); px(p, x + 1, y, "#e8dcb8", 1 - k); } else px(p, x, y, T[3], 1 - k); }
}
