// 회귀의 들판 — 도적 상처 폭발(0.78): 상처 선이 확 벌어지며 붉게 터지고 핏방울이 사방으로 튐 (Claude, 회차 108)
import { fit, clamp, ease, rng, TAU } from "../../core/index.js";
import { RD, px } from "./rog-pal.js";
export const meta = {
  name: "Rogue wound burst", desc: "The wound line rips wide open in a red flash and droplets spray out all around.",
  tags: ["game", "hit", "burst"], size: [64, 64], origin: [32, 32], duration: 0.4, loop: false, fps: 30, bg: "ground",
  options: { len: 14, seed: 4 },
};
export function draw(p, t, o) {
  const C = fit(RD, 7), L = o.len, k = clamp(t / 0.4), open = ease.outExpo(clamp(t / 0.07)), close = clamp((t - 0.12) / 0.22);
  if (close < 1) for (let x = -L; x <= L; x++) {
    const u = (x + L) / (2 * L), w = (1 + 3.5 * open) * Math.sin(Math.PI * u) * (1 - close) + 0.3;
    for (let s = -w; s <= w; s += 0.5) { const e = Math.abs(s) / w; px(p, x, s + x * 0.25, t < 0.05 ? C[6] : e < 0.35 ? C[5] : e < 0.7 ? C[3] : C[1]); }
  }
  if (t < 0.15) p.glow(0, 0, 12, C[4], 0.6 * (1 - t / 0.15));
  for (let i = 0; i < 16; i++) {
    const r = rng(o.seed, i), a = r.range(0, TAU), d = r.range(8, 26) * ease.outCubic(k), s = r.next() < 0.3 ? 2 : 1;
    if (k >= 1) continue; const x = Math.cos(a) * d, y = Math.sin(a) * d;
    px(p, x, y, i % 4 ? C[3] : C[5], 1 - k); if (s > 1) px(p, x + 1, y, C[2], 1 - k);
  }
}
