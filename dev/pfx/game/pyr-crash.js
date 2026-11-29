// 회귀의 들판 — 거대 불덩이 착지 (반경 80): 내려꽂힌 자리가 녹아 빛나는 구덩이 + 녹은 불덩이가 사방으로 튀어 작은 불웅덩이로 떨어짐 (Claude, 회차 110 C1)
// 화염구 폭발(퍼프)·폭렬 창(곧은 불줄기 8개)과 모양 구분 — 무거운 착지·튀는 녹은 불 / 원점 = 착지 적, s = 게임 반경 ÷ 80
import { clamp, ease, rng, TAU, fit } from "../../core/index.js";
import { solid, soft, ember } from "../fire/_lib.js";
import { HOT, EMB, SCORCH, ASH, px } from "./pyr-pal.js";
export const meta = {
  name: "Pyro crash", desc: "The great fireball slams down: the ground melts into a glowing crater with bright cracks, molten blobs splash out in arcs and land as little pools of fire, dust rolls out.",
  tags: ["game", "fire", "impact"], size: [200, 200], origin: [100, 100], duration: 0.55, loop: false, fps: 30, bg: "ground",
  options: { radius: 80, seed: 33 },
};
export function draw(p, t, o) {
  const H = HOT(), E = EMB(), SC = fit(SCORCH, 4), A = fit(ASH, 5), R = o.radius, cool = clamp((t - 0.2) / 0.35), end = clamp((t - 0.42) / 0.13);
  // 구덩이: 가운데 녹은 빛 → 바깥 그을음
  const cr = R * 0.32;
  for (let y = -cr; y <= cr; y++) for (let x = -cr; x <= cr; x++) { const d = Math.hypot(x, y) / cr; if (d > 1) continue;
    px(p, x, y, d < 0.45 ? (cool < 0.5 ? H[2] : H[4]) : d < 0.75 ? H[5] : SC[1], (d < 0.75 ? 0.9 : 0.7) * (1 - end)); }
  for (let i = 0; i < 9; i++) { const r = rng(o.seed, i), a = r.range(0, TAU), L = R * r.range(0.3, 0.55) * ease.outCubic(clamp(t / 0.1));   // 빛나는 균열
    for (let d = cr * 0.5; d < L; d += 0.5) px(p, Math.cos(a) * d + Math.sin(d * 0.4 + i) * 1.2, Math.sin(a) * d, d / L < 1 - cool ? H[2] : H[6], 1 - end); }
  // 흙먼지 (부드러운 뭉치, 고리 아님)
  for (let i = 0; i < 12; i++) { const r = rng(o.seed, 40 + i), a = r.range(0, TAU), k = clamp((t - 0.03) / 0.5); const d = R * (0.3 + 0.55 * ease.outCubic(k));
    soft(p, Math.cos(a) * d, Math.sin(a) * d, R * 0.1 * (1 + k), A[2 + (i % 3)], 0.45 * (1 - k)); }
  // 튀는 녹은 불덩이: 포물선 → 떨어진 자리 불웅덩이
  for (let i = 0; i < 14; i++) { const r = rng(o.seed, 80 + i), a = r.range(0, TAU), D = R * r.range(0.45, 0.95), fl = r.range(0.16, 0.26), k = clamp((t - 0.02) / fl);
    const x = Math.cos(a) * D * k, y = Math.sin(a) * D * k - R * 0.35 * 4 * k * (1 - k);
    if (k < 1) { solid(p, x, y, 2.3, H[3]); solid(p, x - 0.5, y - 0.5, 1.2, H[1]); p.glow(x, y, 6, H[3], 0.3); }
    else { const kk = clamp((t - 0.02 - fl) / 0.25); if (kk < 1) { solid(p, x, y, 3.2 * (1 - kk * 0.5), kk < 0.5 ? H[4] : H[6]); px(p, x, y - 1, H[2], 1 - kk); } } }
  if (t < 0.08) { soft(p, 0, 0, R * 0.45, H[1], 0.9 * (1 - t / 0.08)); p.glow(0, 0, R * 1.1, H[1], 0.7 * (1 - t / 0.08)); }
  for (let i = 0; i < 12; i++) { const r = rng(o.seed, 120 + i), a = r.range(0, TAU), k = clamp((t - 0.02) / r.range(0.3, 0.5)); if (k <= 0 || k >= 1) continue;
    const d = R * (0.2 + 0.8 * ease.outCubic(k)); ember(p, Math.cos(a) * d, Math.sin(a) * d - 10 * k, 1 - k, 1, E, i + t * 40); }
}
