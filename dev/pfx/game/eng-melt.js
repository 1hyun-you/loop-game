// 회귀의 들판 — 엔지니어 연성 용광로 쇳물 착탄 (Claude, 회차 110 C3): 반경 35 기준(28칸)
// 쇳물 덩이가 땅에 철퍽 퍼짐: 들쭉날쭉한 쇳물 웅덩이(밝은 속 → 식으며 구리·철빛) + 사방으로 튀는 쇳물 방울 자국 + 피어오르는 김 (불꽃 없음, 불붙음 없음)
import { clamp, ease, rng, TAU } from "../../core/index.js";
import { pal, px } from "./eng-pal.js";
export const meta = {
  name: "Engineer molten splash", desc: "A glob of molten metal splats on the ground: an uneven glowing puddle that cools to copper and iron, droplets splashed outward, wisps of steam.",
  tags: ["game", "explosion", "ground"], size: [88, 88], origin: [44, 46], duration: 0.6, loop: false, fps: 30, bg: "ground",
  options: { radius: 28, seed: 15 },
};
export function draw(p, t, o) {
  const P = pal(), R = o.radius, g = ease.outCubic(clamp(t / 0.1)), cool = clamp((t - 0.1) / 0.4), f = clamp((t - 0.42) / 0.18);
  const ramp = (q) => cool < 0.35 ? (q < 0.4 ? P.H[6] : q < 0.75 ? P.H[4] : P.H[2]) : cool < 0.7 ? (q < 0.4 ? P.H[4] : q < 0.75 ? P.C[3] : P.C[1]) : (q < 0.5 ? P.C[2] : P.F[2]);
  const pr = R * 0.38 * g;                                                           // 웅덩이 (가장자리 들쭉날쭉)
  for (let a = 0; a < TAU; a += 0.05) { const w = pr * (0.8 + 0.25 * Math.sin(a * 5 + o.seed) + 0.1 * Math.sin(a * 11));
    for (let d = 0; d <= w; d += 0.6) px(p, Math.cos(a) * d, Math.sin(a) * d * 0.85, ramp(d / (w || 1)), 1 - f); }
  if (cool < 0.6) p.glow(0, 0, R * 0.8, P.H[3], 0.6 * (1 - cool / 0.6));
  for (let i = 0; i < 14; i++) { const r = rng(o.seed, i), a = r.range(0, TAU), k = clamp(t / 0.18), d = R * r.range(0.45, 1.0) * ease.outCubic(k);   // 쇳물 방울 (날아간 뒤 자국으로 식음)
    const x = Math.cos(a) * d, y = Math.sin(a) * d * 0.85 - Math.sin(k * Math.PI) * 5, s = r.range(0.8, 1.8);
    p.disc(x, y, s, (q) => ramp(q * 0.6 + 0.2), 1 - f); }
  for (let i = 0; i < 4; i++) { const r = rng(o.seed, i + 30), q = clamp((t - 0.12) / 0.45); if (q <= 0) continue;   // 김
    p.disc(r.range(-R * 0.3, R * 0.3), -q * r.range(10, 18), 2 + q * 4, (d) => (d < 0.5 ? P.S[6] : P.S[5]), 0.35 * (1 - q)); }
}
