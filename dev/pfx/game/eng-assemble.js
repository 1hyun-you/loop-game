// 회귀의 들판 — 엔지니어 인물 각성 B 궁극기 결전 병기 조립 (Claude, 회차 110 C3): 0.8초, 원점 = 기계들의 가운데
// 사방에서 철판 6장이 날아와 팔각 받침으로 모임 → 이음매마다 차례로 용접 불꽃(파랑 + 구리) → 마지막 '쾅' 맞물림 번쩍 + 양옆 증기
// 포신·몸체 그림은 게임(임시 도형 → GPT 그림)이 그림, 이펙트는 조립 과정만
import { clamp, ease, rng, TAU } from "../../core/index.js";
import { pal, px } from "./eng-pal.js";
export const meta = {
  name: "Engineer siege assembly", desc: "Six iron plates fly in from all sides and lock into an octagonal base; welding sparks flash blue and copper along each seam in turn; a final clank flash and side jets of steam.",
  tags: ["game", "ult", "build"], size: [144, 128], origin: [72, 64], duration: 0.8, loop: false, fps: 30, bg: "ground",
  options: { radius: 20, seed: 25 },
};
export function draw(p, t, o) {
  const P = pal(), R = o.radius, f = clamp((t - 0.72) / 0.08);
  for (let i = 0; i < 6; i++) { const a = i / 6 * TAU - Math.PI / 2, k = ease.outCubic(clamp((t - i * 0.05) / 0.3)), d = R * 0.7 + (1 - k) * 46, cx = Math.cos(a) * d, cy = Math.sin(a) * d * 0.85;   // 철판
    if (k <= 0) continue;
    for (let u = -R * 0.38; u <= R * 0.38; u += 0.5) for (let v = -2; v <= 2; v += 0.5) { const x = cx - Math.sin(a) * u + Math.cos(a) * v, y = cy + (Math.cos(a) * u + Math.sin(a) * v) * 0.85;
      px(p, x, y, v < -1 ? P.F[5] : v > 1 ? P.F[2] : P.F[3], 1 - f * 0.6); }
    px(p, cx, cy, P.C[4], 1 - f); }
  for (let i = 0; i < 6; i++) { const q = clamp((t - 0.32 - i * 0.06) / 0.14); if (q <= 0 || q >= 1) continue;   // 이음매 용접 불꽃
    const a = (i + 0.5) / 6 * TAU - Math.PI / 2, x = Math.cos(a) * R * 0.75, y = Math.sin(a) * R * 0.75 * 0.85;
    p.glow(x, y, 7, P.B[3], 0.8 * (1 - q)); px(p, x, y, P.B[6]);
    for (let j = 0; j < 6; j++) { const r = rng(o.seed, i, j), b = r.range(0, TAU), dd = 1 + q * r.range(4, 10); px(p, x + Math.cos(b) * dd, y + Math.sin(b) * dd + q * q * 3, j % 2 ? P.C[6] : P.B[5], 1 - q); } }
  if (t > 0.68) { const q = clamp((t - 0.68) / 0.12); p.glow(0, 0, R * 1.6, P.B[3], 0.6 * (1 - q));   // 맞물림 번쩍 + 증기
    for (const sg of [-1, 1]) p.disc(sg * (R + q * 14), 2, 3 + q * 5, (d) => (d < 0.5 ? P.S[6] : P.S[4]), 0.5 * (1 - q)); }
}
