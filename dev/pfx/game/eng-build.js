// 회귀의 들판 — 엔지니어 기계 설치 완료 (Claude, 회차 110 C3): 옛 'ring' 대신
// 좌우에서 철판 두 쪽이 밀려와 맞물림 → 이음매 위·아래 리벳 불꽃(구리 + 작은 파랑) → 바닥 양옆 흙먼지 / 고리 없음
import { clamp, ease, rng } from "../../core/index.js";
import { pal, px } from "./eng-pal.js";
export const meta = {
  name: "Engineer build clamp", desc: "Two iron bracket plates slide in from the sides and lock together; rivet sparks pop at the seam and dust puffs out along the ground.",
  tags: ["game", "build"], size: [72, 56], origin: [36, 30], duration: 0.42, loop: false, fps: 30, bg: "ground",
  options: { radius: 13, seed: 4 },
};
export function draw(p, t, o) {
  const P = pal(), R = o.radius, k = ease.outCubic(clamp(t / 0.14)), lock = t >= 0.14, f = clamp((t - 0.2) / 0.22);
  for (const sg of [-1, 1]) {                                                        // 꺾쇠 모양 철판 두 쪽 '[ ]' (기계 그림을 가리지 않게 테두리만)
    const cx = sg * (R * 0.9 + (1 - k) * R * 1.4), h = R * 0.8;
    for (let y = -h; y <= h; y += 0.5) { px(p, cx, y, sg < 0 ? P.F[5] : P.F[3], 1 - f); px(p, cx + sg, y, P.C[3], 0.8 * (1 - f)); }
    for (let x = 0; x <= R * 0.45; x += 0.5) for (const y of [-h, h]) px(p, cx - sg * x, y, P.F[4], 1 - f);
  }
  if (lock) { const q = clamp((t - 0.14) / 0.18);                                    // 리벳 불꽃
    for (const y of [-R * 0.8, R * 0.8]) { if (q < 0.4) { px(p, 0, y, P.C[6]); p.glow(0, y, 5, P.B[3], 0.6 * (1 - q / 0.4)); }
      for (let i = 0; i < 4; i++) { const r = rng(o.seed, i + (y > 0 ? 10 : 0)), a = r.range(0, Math.PI * 2), d = 2 + q * r.range(4, 8); px(p, Math.cos(a) * d, y + Math.sin(a) * d, i % 2 ? P.C[5] : P.B[4], 1 - q); } } }
  for (let i = 0; i < 6; i++) { const r = rng(o.seed, i + 30), sg = i % 2 ? 1 : -1, q = clamp((t - 0.12) / 0.3); if (q <= 0) continue;   // 바닥 흙먼지
    p.disc(sg * (R * 0.8 + q * r.range(6, 12)), R * 0.8 + r.range(-2, 2), 2.5 + q * 2.5, (d) => (d < 0.5 ? P.D[5] : P.D[3]), 0.5 * (1 - q)); }
}
