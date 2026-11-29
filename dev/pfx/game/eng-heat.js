// 회귀의 들판 — 엔지니어 연성 용광로 달궈진 몸통 (Claude, 회차 110 C3, 루프): 몸통 반경 40 기준(32칸)
// 용광로 둘레 바닥에 옅은 열기 빛 + 위로 일렁이며 올라가는 아지랑이 줄 + 드문드문 튀어 오르는 불티 / 기계 그림을 가리지 않게 옅게, 테두리 선 없음
import { clamp, rng, TAU } from "../../core/index.js";
import { pal, px } from "./eng-pal.js";
export const meta = {
  name: "Engineer furnace heat", desc: "Around a red-hot furnace: a faint warm glow on the ground, wavering heat-shimmer strands rising, a few embers popping up.",
  tags: ["game", "aura", "loop"], size: [80, 88], origin: [40, 52], duration: 1.0, loop: true, fps: 20, bg: "ground",
  options: { radius: 32, seed: 16 },
};
export function draw(p, t, o) {
  const P = pal(), R = o.radius, ph = t / meta.duration;
  p.glow(0, 4, R * 0.9, P.H[2], 0.35 + 0.08 * Math.sin(ph * TAU));
  for (let i = 0; i < 7; i++) { const r = rng(o.seed, i), x0 = (i / 6 - 0.5) * R * 1.4, q = (ph + r.next()) % 1, h = R * r.range(0.9, 1.3);   // 아지랑이 줄
    for (let s = 0; s < 10; s++) { const v = q + s * 0.03; if (v > 1) break; const y = R * 0.3 - v * h, x = x0 + Math.sin(v * 9 + i + ph * TAU) * 2.2;
      px(p, x, y, s < 3 ? P.H[3] : P.C[3], 0.22 * (1 - v)); } }
  for (let i = 0; i < 5; i++) { const r = rng(o.seed, i + 20), q = (ph * 1.4 + r.next()) % 1, x = r.range(-R * 0.7, R * 0.7) + Math.sin(q * 7) * 2;   // 불티
    px(p, x, R * 0.2 - q * R * 1.1, q < 0.5 ? P.H[5] : P.H[3], 1 - q); }
}
