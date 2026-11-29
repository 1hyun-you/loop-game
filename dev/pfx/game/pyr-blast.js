// 회귀의 들판 — 무기 각성 B 폭렬 창 폭발 (반경 90): 박힌 자리에서 굵은 불길 8줄기가 별 모양으로 뿜어 나감 + 바닥에 별 모양 그을음 (Claude, 회차 110 C1)
// 화염구 폭발(퍼프가 피어남)·거대 불덩이 착지(녹은 불 튐)와 모양 구분 — 곧게 뻗는 불줄기 / 원점 = 박힌 자리, s = 게임 반경 ÷ 90
import { clamp, ease, rng, TAU, fit } from "../../core/index.js";
import { noiseFor, flameBlade, firePuff, ember, soft, BIG_LAYERS } from "../fire/_lib.js";
import { HOT, EMB, SCORCH, ASH, px } from "./pyr-pal.js";
export const meta = {
  name: "Pyro spear blast", desc: "Where the spear stuck, eight thick jets of fire shoot out in a star, leaving star-shaped scorch streaks, with a golden flash at the heart and embers flung wide.",
  tags: ["game", "fire", "explosion"], size: [220, 220], origin: [110, 110], duration: 0.6, loop: false, fps: 30, bg: "ground",
  options: { radius: 90, seed: 61 },
};
const NL = noiseFor(0);
export function draw(p, t, o) {
  const H = HOT(), E = EMB(), SC = fit(SCORCH, 4), A = fit(ASH, 5), R = o.radius, N = (r, s = 0, off = 0) => NL(t, r, s, off);
  const out = ease.outExpo(clamp(t / 0.16)), die = clamp((t - 0.22) / 0.3), base = rng(o.seed, 0).range(0, TAU);
  for (let i = 0; i < 8; i++) {                                      // 별 모양 그을음 (바닥)
    const a = base + i * TAU / 8 + rng(o.seed, 30 + i).range(-0.12, 0.12);
    for (let d = 6; d < R * 0.9 * out; d += 1) { const w = 3 * (1 - d / R); for (let s = -w; s <= w; s += 1) px(p, Math.cos(a) * d - Math.sin(a) * s, Math.sin(a) * d + Math.cos(a) * s, SC[2], 0.55 * (1 - clamp((t - 0.45) / 0.15))); }
  }
  for (let i = 0; i < 8; i++) {                                      // 굵은 불줄기 8개
    const r = rng(o.seed, 10 + i), a = base + i * TAU / 8 + r.range(-0.12, 0.12), L = R * r.range(0.8, 1.0) * out * (1 - die * 0.7);
    if (die < 1) flameBlade(p, Math.cos(a) * 4, Math.sin(a) * 4, Math.cos(a), Math.sin(a), L, R * 0.13 * (1 - die * 0.5), N(3, i) * 6, N, i, H, BIG_LAYERS, 0.8, 2);
  }
  if (t < 0.12) { soft(p, 0, 0, R * 0.35 * (0.6 + t / 0.12), H[1], 0.9 * (1 - t / 0.12)); p.glow(0, 0, R, H[2], 0.7 * (1 - t / 0.12)); }
  for (let i = 0; i < 8; i++) { const r = rng(o.seed, 50 + i), k = clamp((t - 0.05 - r.range(0, 0.08)) / 0.4); if (k <= 0 || k >= 1) continue;   // 가운데 불 뭉치 → 재
    const a = r.range(0, TAU), d = R * 0.2 * ease.outCubic(k); if (k > 0.7) soft(p, Math.cos(a) * d, Math.sin(a) * d, R * 0.1, A[3], 0.5 * (1 - k) / 0.3); else firePuff(p, Math.cos(a) * d, Math.sin(a) * d, 1 - k, R * 0.13, 0.3, H, 0.15); }
  for (let i = 0; i < 18; i++) { const r = rng(o.seed, 80 + i), a = r.range(0, TAU), k = clamp((t - 0.03) / r.range(0.3, 0.55)); if (k <= 0 || k >= 1) continue;
    const d = R * (0.3 + 0.9 * ease.outCubic(k)); ember(p, Math.cos(a) * d, Math.sin(a) * d, 1 - k, i % 3 ? 1 : 2, E, i + t * 40); }
}
