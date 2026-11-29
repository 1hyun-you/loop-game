// 회귀의 들판 — 연성 불꽃 대검 (화염구 + 대검): 허공에 생긴 불꽃 대검이 150도를 크게 휩쓸고, 지나간 자리에 불꽃 궤적이 남았다 흩어짐 (Claude, 회차 110 C1)
// 위에서 본 부채꼴 휩쓸기, +x = 겨눈 방향(가운데) / radius 104칸 — s = 게임 사거리 ÷ 104
// blade 1 = 불칼 몸까지 그림(지금은 무기 그림 없음), blade 0 = 궤적만 (GPT 불꽃 대검 그림을 붙이면 0으로 — REWORK 1-2 '무기 그림이 있으면 궤적만')
import { clamp, ease, rng, fit } from "../../core/index.js";
import { noiseFor, flameBlade, ember, soft } from "../fire/_lib.js";
import { HOT, EMB, ASH, px } from "./pyr-pal.js";
export const meta = {
  name: "Pyro flame greatsword", desc: "A greatsword of fire forms in the air and sweeps a wide 150-degree arc, leaving a burning trail that breaks up into drifting flames and embers.",
  tags: ["game", "fire", "slash"], size: [240, 240], origin: [120, 120], duration: 0.5, loop: false, fps: 30, bg: "ground",
  options: { radius: 104, arc: 150, blade: 1, seed: 43 },
};
const NL = noiseFor(0);
export function draw(p, t, o) {
  const H = HOT(), E = EMB(), A = fit(ASH, 5), R = o.radius, ARC = o.arc * Math.PI / 180, N = (r, s = 0, off = 0) => NL(t, r, s, off);
  const sw = ease.inOutCubic(clamp((t - 0.04) / 0.2)), a0 = -ARC / 2, head = a0 + ARC * sw, fade = clamp((t - 0.24) / 0.26), r0 = R * 0.2;
  // 궤적: 칼이 지나간 부채꼴 띠, 오래된 쪽일수록 식은 색·옅게
  for (let a = a0; a <= head; a += 0.6 / R) {
    const age = (head - a) / ARC + fade, al = clamp(1 - age * 1.3); if (al <= 0) continue;
    const outer = R * (0.95 + 0.04 * N(9, 2, a * 12)), inner = R * (0.72 + 0.2 * age + 0.05 * N(7, 4, a * 9));
    for (let d = inner; d <= outer; d += 0.8) { const e = (d - inner) / (outer - inner);
      px(p, Math.cos(a) * d, Math.sin(a) * d, age < 0.12 ? (e > 0.6 ? H[1] : H[3]) : age < 0.35 ? (e > 0.7 ? H[3] : H[5]) : (e > 0.7 ? H[5] : H[6]), al * e * e); }
  }
  // 흩어지는 불꽃: 궤적 바깥쪽에서 바깥으로 날리는 작은 불꽃 혀
  for (let i = 0; i < 10; i++) { const r = rng(o.seed, i), u = r.range(0.05, 0.95), a = a0 + ARC * u, born = 0.04 + 0.2 * u, k = clamp((t - born) / 0.3); if (k <= 0 || k >= 1) continue;
    const d = R * (0.85 + 0.2 * k); flameBlade(p, Math.cos(a) * d, Math.sin(a) * d, Math.cos(a + 0.6), Math.sin(a + 0.6), 10 * (1 - k), 2.5 * (1 - k * 0.6), 2, N, 60 + i, H); }
  // 불칼: 손잡이 쪽 r0 → 칼끝 R, 칼날 앞쪽 가장자리 불심, 뒤로 불꽃이 벗겨짐
  if (o.blade && t < 0.3) { const al = 1 - clamp((t - 0.24) / 0.06), ux = Math.cos(head), uy = Math.sin(head), nx = -uy, ny = ux;
    for (let d = r0; d <= R; d += 0.5) { const w = 4.5 * (d > R - 12 ? (R - d) / 12 : 1) + 0.5;
      for (let s = -w; s <= w; s += 0.5) px(p, ux * d + nx * s, uy * d + ny * s, s > w * 0.4 ? H[0] : s > -w * 0.2 ? H[2] : H[4], al); }
    for (let j = 0; j < 6; j++) { const d = r0 + (R - r0) * (j + 0.5) / 6; flameBlade(p, ux * d - nx * 3, uy * d - ny * 3, -nx, -ny, 8 + 4 * N(6, j), 2.5, 2, N, 80 + j, H); }
    p.glowLine(ux * r0, uy * r0, ux * R, uy * R, 8, H[2], 0.45 * al); }
  for (let i = 0; i < 14; i++) { const r = rng(o.seed, 30 + i), u = r.next(), a = a0 + ARC * u, k = clamp((t - 0.04 - 0.2 * u) / 0.35); if (k <= 0 || k >= 1) continue;
    const d = R * r.range(0.5, 1) + 12 * k; ember(p, Math.cos(a) * d, Math.sin(a) * d - 6 * k, 1 - k, 1, E, i + t * 30); }
  if (fade > 0.3) for (let i = 0; i < 6; i++) { const r = rng(o.seed, 50 + i), a = a0 + ARC * r.next(), d = R * r.range(0.6, 0.9); soft(p, Math.cos(a) * d, Math.sin(a) * d - fade * 6, 4 + fade * 3, A[3], 0.3 * (1 - fade)); }
}
