// 회귀의 들판 — 엔지니어 기계 수리 (Claude, 회차 110 C3): 긴급 증설의 모든 기계 체력 회복 (0.7초, 기계마다)
// 기계 둘레를 반 바퀴 도는 톱니 테(이빨이 보이는 구리 톱니) + 위로 오르는 구리·파랑 불티 + 볼트 조이는 반짝 3번 / 회복 초록 없음(DESIGN 10장)
import { clamp, ease, rng, TAU } from "../../core/index.js";
import { pal, px } from "./eng-pal.js";
export const meta = {
  name: "Engineer repair", desc: "A toothed copper cog outline turns half a circle around a machine while copper and blue sparks rise and three bolt-tightening glints wink.",
  tags: ["game", "buff"], size: [64, 72], origin: [32, 40], duration: 0.7, loop: false, fps: 30, bg: "ground",
  options: { radius: 16, seed: 23 },
};
export function draw(p, t, o) {
  const P = pal(), R = o.radius, k = clamp(t / 0.7), a0 = k * Math.PI, al = Math.sin(Math.PI * k);
  for (let a = 0; a < TAU; a += 0.03) { const tooth = Math.cos((a - a0) * 10) > 0.35, r = R + (tooth ? 2 : 0), y = Math.sin(a) * r * 0.7;   // 톱니 테 (위에서 비스듬히 본 납작한 원)
    px(p, Math.cos(a) * r, y, Math.sin(a) > 0 ? P.C[4] : P.C[2], 0.75 * al); }
  for (let i = 0; i < 8; i++) { const r = rng(o.seed, i), q = (k * 1.5 + r.next()) % 1, x = r.range(-R, R);   // 오르는 불티
    px(p, x, R * 0.3 - q * R * 1.6, i % 3 ? P.C[5] : P.B[4], (1 - q) * al); }
  for (let i = 0; i < 3; i++) { const q = clamp((t - 0.1 - i * 0.16) / 0.14); if (q <= 0 || q >= 1) continue;   // 볼트 반짝
    const a = i * 2.1 + 0.6, x = Math.cos(a) * R * 0.5, y = Math.sin(a) * R * 0.35 - 2, s = 3 * Math.sin(q * Math.PI);
    for (let d = -s; d <= s; d += 0.5) { px(p, x + d, y, P.C[6]); px(p, x, y + d, P.C[6]); } p.glow(x, y, 4, P.B[3], 0.5 * (1 - q)); }
}
