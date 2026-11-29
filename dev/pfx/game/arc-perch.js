// 회귀의 들판 — 궁수 연성 매 횃대 세움(0.35초): 횃대 말뚝이 박힌 자리 흙먼지 덩이 + 튀는 나무 조각 + 깃털 2개 (Claude, 회차 110 C2)
// 규칙: 멈춰 서 있으면 곁에 횃대가 세워지고 매가 앉음 — 횃대·매 그림은 게임 쪽(임시 도형, GPT 대상), 이펙트는 세우는 충격만 / 옛 작은 고리 대체
// 원점 = 횃대 자리
import { clamp, ease, rng, TAU } from "../../core/index.js";
import { cols, px } from "./arc-pal.js";
export const meta = {
  name: "Archer perch set", desc: "Dust clumps and wood chips kick up where a perch stake is driven in, and two feathers flutter down.",
  tags: ["game", "spawn"], size: [48, 48], origin: [24, 26], duration: 0.35, loop: false, fps: 30, bg: "ground",
  options: { seed: 11 },
};
export function draw(p, t, o) {
  const S = cols(), L = S.LG, W = S.WD, k = clamp(t / meta.duration);
  for (let i = 0; i < 5; i++) { const r = rng(o.seed, i), a = i * TAU / 5 + r.range(-0.3, 0.3), d = 3 + ease.outCubic(k) * 10;
    p.disc(Math.cos(a) * d, Math.sin(a) * d * 0.7 + 4, r.range(1.8, 2.8) * (1 - k * 0.5), W[4], 0.55 * (1 - k)); }
  for (let i = 0; i < 6; i++) { const r = rng(o.seed, i + 20), vx = r.range(-14, 14), vy = r.range(-22, -10), q = k;
    px(p, vx * q, vy * q + 40 * q * q, i % 2 ? W[5] : W[3], 1 - k); }                     // 나무 조각 (튀었다 떨어짐)
  for (const s of [-1, 1]) { const x = s * (6 + k * 6) + Math.sin(k * 9) * 2, y = -10 + k * 14, a = 1 - k;
    for (let d = -2; d <= 2; d++) px(p, x + d * 0.4 * s, y + d, d < 0 ? L[5] : L[3], a * 0.85); }   // 깃털
}
