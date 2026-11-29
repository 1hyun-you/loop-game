// 회귀의 들판 — 엔지니어 연성 대검 기계병 베기 (Claude, 회차 110 C3): 앞(+x) 110도, 사거리 86 기준(반경 69칸)
// 대검은 로봇 그림에 있음 → 궤적·충격만: 무겁게 쓸고 가는 강철빛 앞날 + 구리빛 잔상 띠 + 칼끝 유압 불꽃 + 관절에서 새는 증기
// full = 3마리 이상 몰렸을 때 회전 베기: 한 바퀴 띠 + 사방 증기 / 광전사 붉은 투기·도적 은빛 칼자국과 구분 = 넓고 두꺼운 구리·철 띠, 증기
import { clamp, ease, rng, TAU } from "../../core/index.js";
import { pal, px } from "./eng-pal.js";
export const meta = {
  name: "Engineer mech cleave", desc: "A walker robot's greatsword sweep seen from above: a heavy steel leading edge with a broad copper afterimage, hydraulic sparks at the tip, steam venting from the joints; or a full spin.",
  tags: ["game", "melee"], size: [168, 168], origin: [84, 84], duration: 0.32, loop: false, fps: 30, bg: "ground",
  options: { radius: 69, full: 0, seed: 8 },
};
export function draw(p, t, o) {
  const P = pal(), R = o.radius, full = !!o.full, A0 = full ? -Math.PI : -55 * Math.PI / 180, SW = full ? TAU : 110 * Math.PI / 180;
  const k = ease.outCubic(clamp(t / (full ? 0.2 : 0.12))), head = A0 + SW * k, f = clamp((t - (full ? 0.18 : 0.1)) / 0.14), tail = full ? 1.6 : 1.1;
  const seen = new Set();                                                           // 잔상 띠 (앞날에서 멀수록 옅고 좁음, 칸마다 1번만 섞음)
  for (let a = head; a >= A0; a -= 0.01) {
    const u = clamp((head - a) / tail), al = (1 - u) * (1 - f); if (al <= 0.03) break;
    const r0 = R * (0.68 + 0.2 * u), r1 = R;
    for (let d = r0; d <= r1; d += 0.5) { const qx = Math.floor(Math.cos(a) * d), qy = Math.floor(Math.sin(a) * d), key = qx * 4096 + qy; if (seen.has(key)) continue; seen.add(key);
      const e = (d - r0) / (r1 - r0 || 1), edge = u < 0.05; px(p, qx + 0.5, qy + 0.5, edge ? (e > 0.5 ? P.F[6] : P.F[5]) : e > 0.7 ? P.C[5] : P.C[3], edge ? 1 - f : 0.5 * al); }
  }
  if (f < 1) p.glowLine(Math.cos(head) * R * 0.55, Math.sin(head) * R * 0.55, Math.cos(head) * R, Math.sin(head) * R, 4, P.C[5], 0.4 * (1 - f));
  for (let i = 0; i < 7; i++) { const r = rng(o.seed, i), q = clamp((t - 0.04) / 0.22); if (q <= 0 || q >= 1) continue;   // 칼끝 유압 불꽃
    const a = head + r.range(-0.2, 0.3), d = R + q * r.range(4, 12); px(p, Math.cos(a) * d, Math.sin(a) * d, i % 3 ? P.C[6] : P.B[4], 1 - q); }
  const nv = full ? 4 : 2;                                                           // 관절 증기
  for (let i = 0; i < nv; i++) { const r = rng(o.seed, i + 20), q = clamp(t / 0.32), a = full ? i / nv * TAU + 0.4 : (i ? 2.4 : -2.4);
    p.disc(Math.cos(a) * (6 + q * 10), Math.sin(a) * (6 + q * 10) - q * 4, 2 + q * 4, (d) => (d < 0.5 ? P.S[6] : P.S[4]), 0.45 * (1 - q)); }
}
