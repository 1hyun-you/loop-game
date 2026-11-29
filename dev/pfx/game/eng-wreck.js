// 회귀의 들판 — 엔지니어 기계 부서짐·분해 (Claude, 회차 110 C3): 옛 'parts' 대신
// 부서짐(calm 0) = 작은 화약 번쩍 + 검은 기름 연기 + 톱니바퀴·철판·볼트가 돌며 튀어 흩어짐 + 구리 불티
// 철거·영역 밖 분해(calm 1) = 터짐 없이 볼트 4개가 풀려 튀어 오르고 철판이 제자리에 주저앉듯 흩어짐 + 구리 먼지
import { clamp, ease, rng, TAU } from "../../core/index.js";
import { pal, px } from "./eng-pal.js";
export const meta = {
  name: "Engineer machine wreck", desc: "A machine breaks apart: a small pop, oily smoke, spinning cogs, plates and bolts scattering; or a calm teardown where bolts unscrew and plates slump apart.",
  tags: ["game", "debris"], size: [96, 96], origin: [48, 50], duration: 0.6, loop: false, fps: 30, bg: "ground",
  options: { calm: 0, seed: 6 },
};
function cog(p, x, y, r, rot, c, c2, a) {
  for (let q = 0; q < TAU; q += 0.12) { const tooth = Math.cos(q * 6 + rot) > 0.4 ? 1.2 : 0; px(p, x + Math.cos(q) * (r + tooth), y + Math.sin(q) * (r + tooth), c, a); }
  px(p, x, y, c2, a);
}
export function draw(p, t, o) {
  const P = pal(), f = clamp((t - 0.38) / 0.22);
  if (!o.calm) {
    if (t < 0.06) { p.disc(0, 0, 6, (d) => (d < 0.5 ? P.H[5] : P.H[3]), 1); p.glow(0, 0, 14, P.H[3], 0.7); }
    for (let i = 0; i < 5; i++) { const r = rng(o.seed, i), k = clamp(t / 0.6);   // 기름 연기
      p.disc(r.range(-6, 6), -k * r.range(10, 18), 4 + k * 4, (d) => (d < 0.5 ? P.S[3] : P.S[1]), 0.6 * (1 - k)); }
  } else for (let i = 0; i < 6; i++) { const r = rng(o.seed, i + 5), k = clamp(t / 0.5), a = r.range(0, TAU);   // 구리 먼지
    p.disc(Math.cos(a) * k * 10, Math.sin(a) * k * 6 + 4, 3 + k * 2, (d) => (d < 0.5 ? P.C[4] : P.D[4]), 0.4 * (1 - k)); }
  const n = o.calm ? 4 : 7;
  for (let i = 0; i < n; i++) { const r = rng(o.seed, i + 20), a = i / n * TAU + r.range(-0.3, 0.3);
    const k = ease.outCubic(clamp(t / (o.calm ? 0.45 : 0.35))), d = (o.calm ? r.range(5, 10) : r.range(14, 26)) * k;
    const x = Math.cos(a) * d, y = Math.sin(a) * d - Math.sin(clamp(t / 0.35) * Math.PI) * (o.calm ? 2 : 7), rot = t * r.range(8, 14) * (o.calm ? 0.3 : 1), al = 1 - f;
    if (i % 3 === 0) cog(p, x, y, o.calm ? 2.5 : 3, rot, P.F[4], P.C[4], al);
    else if (i % 3 === 1) for (let u = -2; u <= 2; u++) for (let v = -1; v <= 1; v++) px(p, x + u * Math.cos(rot) - v * Math.sin(rot), y + u * Math.sin(rot) + v * Math.cos(rot), v < 0 ? P.F[5] : P.F[3], al);
    else { px(p, x, y, P.C[5], al); px(p, x + 1, y, P.F[4], al); }
  }
  if (o.calm) for (let i = 0; i < 4; i++) { const a = i / 4 * TAU + 0.8, k = clamp((t - i * 0.05) / 0.3); if (k <= 0 || k >= 1) continue;   // 풀려 튀는 볼트
    const x = Math.cos(a) * 9, y = Math.sin(a) * 7 - Math.sin(k * Math.PI) * 8; px(p, x, y, P.C[5]); px(p, x, y + 1, P.F[3]); }
  else for (let i = 0; i < 8; i++) { const r = rng(o.seed, i + 50), a = r.range(0, TAU), k = clamp(t / 0.3); if (k >= 1) continue;   // 불티
    const d = r.range(8, 20) * ease.outCubic(k); px(p, Math.cos(a) * d, Math.sin(a) * d, i % 2 ? P.C[6] : P.H[4], 1 - k); }
}
