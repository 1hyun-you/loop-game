// 회귀의 들판 — 드루이드 늑대 전환 포효(0.80 가안, 바닥 층): 늑대 숨결이 소용돌이 바람 3갈래가 되어 잎을 휘감아 바깥으로 쓸어냄 (Claude, 회차 110)
// 광전사 포효(곧은 바람 줄기·흙먼지)와 구분: 휘어 도는 나선 바람 + 잎 / 원점 = 드루이드, R칸(게임 120 ≈ 96칸)
import { fit, clamp, ease, rng, TAU } from "../../core/index.js";
import { LF, PL, px, leaf } from "./dru-pal.js";
export const meta = {
  name: "Druid wolf howl", desc: "The howl turns into three curling gusts of wind that spiral out, sweeping leaves away.",
  tags: ["game", "ground", "burst"], size: [216, 216], origin: [108, 108], duration: 0.55, loop: false, fps: 30, bg: "ground",
  options: { R: 96, k: 1, seed: 23 },
};
export function draw(p, t, o) {
  const G = fit(LF, 7), Y = fit(PL, 6), R = o.R, e = ease.outCubic(clamp(t / 0.4)), al = 1 - clamp((t - 0.3) / 0.25);
  // 나선 바람 3갈래 × 2겹: 반지름이 커질수록 각도가 돌아감, 앞쪽(바깥) 끝이 밝음
  for (let arm = 0; arm < 6; arm++) {
    const a0 = (arm / 3) * TAU + (arm >= 3 ? 0.55 : 0), r1 = R * e * (arm >= 3 ? 0.8 : 1), r0 = Math.max(4, r1 - R * 0.45);
    for (let s = r0; s <= r1; s += 0.5) { const u = (s - r0) / Math.max(1, r1 - r0), a = a0 + s * 0.022 + t * 2.2, w = 0.5 + 1.6 * Math.sin(Math.PI * u);
      for (let q = -w; q <= w; q += 0.6) { const x = Math.cos(a) * (s + q), y = Math.sin(a) * (s + q); px(p, x, y, u > 0.75 ? G[6] : u > 0.4 ? G[5] : G[4], al * (0.25 + 0.65 * u) * (arm >= 3 ? 0.7 : 1)); } }
  }
  // 휘말려 쓸려 가는 잎
  for (let i = 0; i < 16; i++) { const r = rng(o.seed, i), k = clamp((t - r.range(0, 0.08)) / 0.45); if (k <= 0 || k >= 1) continue;
    const d = R * (0.2 + 0.85 * ease.outQuad(k)) * r.range(0.6, 1), a = r.range(0, TAU) + d * 0.022;
    leaf(p, Math.cos(a) * d, Math.sin(a) * d, a + 1.6 + k * 8, 2.4, 1.2, [G[2], G[4], G[6]], 1 - k * k); }
  // 가운데 숨결 번쩍임 (꽃가루 노랑, 작게)
  if (t < 0.14) { const k = t / 0.14; p.glow(0, -8, 10 * o.k, Y[3], 0.45 * (1 - k)); for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU; px(p, Math.cos(a) * (4 + 10 * k), -8 + Math.sin(a) * (4 + 10 * k), Y[4], 1 - k); } }
}
