// 회귀의 들판 — 궁수 인물 각성 B 궁극기 화살 폭풍(루프 3초 동안, 궁수를 따라감): 몸을 돌며 사방으로 뻗는 짧은 빛살 바퀴 + 발밑 흙먼지 소용돌이 (Claude, 회차 110 C2)
// 규칙: 제자리에서 돌며 3초 사방 난사(초당 12발) — 광전사 회오리(붉은 칼 궤적 원)·도적 통나무(가는 원 궤적)와 구분: 원 선 없이 바깥으로 뻗는 살만
// 원점 = 궁수, 화살 자체는 arc-shot
import { TAU, rng, fract } from "../../core/index.js";
import { cols, px } from "./arc-pal.js";
export const meta = {
  name: "Archer arrow storm", desc: "Short spokes of light whirl outward from the spinning archer while dust curls around the feet.",
  tags: ["game", "loop", "ultimate"], size: [112, 112], origin: [56, 56], duration: 0.5, loop: true, fps: 30, bg: "ground",
  options: { seed: 9 },
};
export function draw(p, t, o) {
  const S = cols(), L = S.LG, A = S.AW, W = S.WD, rot = (t / meta.duration) * TAU * 1.2;
  for (let i = 0; i < 12; i++) {                                                          // 빛살 12개 (바깥으로 밀려 나감)
    const a = rot + i * TAU / 12, q = fract(t / 0.25 + i * 0.37), r0 = 16 + q * 30, len = 10 - q * 4;
    for (let d = 0; d < len; d += 0.5) { const x = Math.cos(a - d * 0.012) * (r0 + d), y = Math.sin(a - d * 0.012) * (r0 + d); px(p, x, y, d > len - 2 ? A[4] : L[5], 0.85 * (1 - q)); }
  }
  for (let i = 0; i < 14; i++) {                                                          // 흙먼지 소용돌이
    const r = rng(o.seed, i), a = rot * 0.8 + i * TAU / 14, rr = 14 + r.range(0, 8);
    p.disc(Math.cos(a) * rr, Math.sin(a) * rr * 0.8 + 6, r.range(1.2, 2.2), i % 2 ? W[3] : W[4], 0.4);
  }
  p.glow(0, 0, 14, L[4], 0.18);
}
