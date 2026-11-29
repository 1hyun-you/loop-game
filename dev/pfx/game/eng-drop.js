// 회귀의 들판 — 엔지니어 기본 궁극기 긴급 증설 착지 충격 (Claude, 회차 110 C3): 반경 40 기준(32칸)
// 떨어진 포탑 받침판이 땅을 '네모나게' 짓누름: 네모 둘레로 밀려나는 흙먼지 + 네 모서리 고정 말뚝이 박히며 파란·구리 불꽃(궁극기 = 포인트색 크게) + 모서리 갈라짐 + 자갈
// 박격포(둥근 팬 자리·솟는 흙)·결전 병기(섬광·파편 방사)와 구분 = 네모 모양, 불덩이 없음
import { clamp, ease, rng, TAU } from "../../core/index.js";
import { pal, px, bar } from "./eng-pal.js";
export const meta = {
  name: "Engineer drop landing", desc: "A turret base slams down: dust shoved out along a square outline, anchor stakes driven in at the four corners with blue and copper sparks, short corner cracks, flying grit.",
  tags: ["game", "impact", "ult"], size: [112, 104], origin: [56, 54], duration: 0.55, loop: false, fps: 30, bg: "ground",
  options: { radius: 32, seed: 22 },
};
export function draw(p, t, o) {
  const P = pal(), R = o.radius, g = ease.outCubic(clamp(t / 0.25)), f = clamp((t - 0.25) / 0.3), h = R * (0.45 + 0.55 * g);
  for (let i = 0; i < 16; i++) { const r = rng(o.seed, i), side = i % 4, u = (Math.floor(i / 4) + 0.5) / 4 * 2 - 1;   // 네모 둘레 흙먼지
    const x = side === 0 ? u * h : side === 1 ? h : side === 2 ? -u * h : -h, y = (side === 0 ? -h : side === 1 ? u * h : side === 2 ? h : -u * h) * 0.85;
    p.disc(x, y, R * r.range(0.12, 0.18) * (0.6 + g * 0.6), (q, a) => (Math.cos(a + 2.3) > 0.3 ? P.D[5] : P.D[3]), 0.6 * (1 - f)); }
  const c = R * 0.42;
  for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const x = sx * c, y = sy * c * 0.85;   // 모서리 말뚝·갈라짐·불꽃
    bar(p, x, y, x + sx * R * 0.35 * g, y + sy * R * 0.28 * g, 1, P.D[0], 0.8 * (1 - f));
    px(p, x, y, P.F[5]); px(p, x + 1, y, P.F[3]);
    if (t < 0.25) { const k = t / 0.25; p.glow(x, y, 7, P.B[3], 0.8 * (1 - k));
      for (let i = 0; i < 5; i++) { const r = rng(o.seed, i + 30 + sx * 3 + sy), a = r.range(0, TAU), d = 1 + k * r.range(4, 9); px(p, x + Math.cos(a) * d, y + Math.sin(a) * d, i % 2 ? P.B[5] : P.C[6], 1 - k); } } }
  for (let i = 0; i < 10; i++) { const r = rng(o.seed, i + 60), a = r.range(0, TAU), k = clamp(t / 0.4); if (k >= 1) continue;   // 자갈
    const d = R * r.range(0.6, 1.2) * ease.outCubic(k); px(p, Math.cos(a) * d, Math.sin(a) * d - Math.sin(k * Math.PI) * 4, P.D[4], 1 - k); }
}
