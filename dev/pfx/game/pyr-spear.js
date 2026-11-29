// 회귀의 들판 — 발현 B 불의 창 (비행, 루프): 황금 불심이 든 가늘고 긴 창, 뾰족한 끝, 창대에서 뒤로 벗겨지는 불꽃 (Claude, 회차 110 C1)
// 오른쪽(+x)으로 날아가는 기준 / width = 창 폭(칸, 게임 창 폭 10 기준) — 둥근 화염구와 모양 구분(직선·뾰족함)
import { clamp, rng } from "../../core/index.js";
import { noiseFor, flameBlade, spark, looped } from "../fire/_lib.js";
import { HOT, px } from "./pyr-pal.js";
export const meta = {
  name: "Pyro fire spear", desc: "A long thin lance of fire flying right: a golden white-hot core, a sharp bright tip, an orange sheath with flames peeling back along the shaft and sparks behind.",
  tags: ["game", "fire", "projectile", "loop"], size: [96, 28], origin: [72, 14], duration: 0.5, loop: true, fps: 30, bg: "ground",
  options: { width: 10, seed: 41 },
};
const D = meta.duration, NL = noiseFor(D);
export function draw(p, t, o) {
  const H = HOT(), N = (r, s = 0, off = 0) => NL(t, r, s, off), W = o.width / 2, L0 = -52, tip = 14;
  // 창대에서 뒤로 벗겨지는 불꽃 (위·아래 번갈아)
  for (let i = 0; i < 5; i++) { const x = -8 - i * 9, sg = i % 2 ? 1 : -1; flameBlade(p, x, sg * W * 0.6, -0.93, sg * 0.36, 10 - i, W * 0.55, sg * 1.5, N, 10 + i, H); }
  // 창 몸통: 바깥 주황 → 안쪽 황금 → 불심
  for (let x = L0; x <= tip; x += 0.5) {
    const u = (x - L0) / (tip - L0), head = x > 0 ? 1 - x / tip : 1, w = W * (0.35 + 0.65 * Math.min(1, u * 1.6)) * head + N(9, 3, x * 0.3) * 0.4;
    for (let s = -w; s <= w; s += 0.5) { const e = Math.abs(s) / Math.max(0.5, w); px(p, x, s, e > 0.7 ? H[5] : e > 0.35 ? H[3] : x > -20 ? H[0] : H[1], u < 0.15 ? u / 0.15 : 1); }
  }
  p.glowLine(L0 + 10, 0, tip, 0, W * 1.6, H[3], 0.3); p.glow(tip - 4, 0, W * 1.5, H[1], 0.35);
  looped(t, D, 8, o.seed, (r) => ({ y: r.range(-W, W), vx: -r.range(60, 110), vy: r.range(-30, 30), life: r.range(0.1, 0.22) }),
    (q, age) => { const k = clamp(1 - age / q.life); spark(p, L0 + 20 + q.vx * age, q.y + q.vy * age, q.vx, q.vy, k, [H[1], H[3], H[5], H[7]]); });
}
