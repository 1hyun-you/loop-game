// 회귀의 들판 — 사령술사 연성 묘비 세움(0.45초, 바닥 층): 땅이 짙게 파이고 잿빛 흙먼지가 양옆으로 튀며, 밑동에 청백 빛이 스밈 (Claude, 회차 110)
// 묘비 그림은 게임이 따로 그림 → 땅 충격만 / 원점 = 묘비 밑동 / 옛 보라 고리 대체
import { fit, clamp, ease, rng } from "../../core/index.js";
import { NV, SC, AS, px, area } from "./nec-pal.js";
export const meta = {
  name: "Necro grave set", desc: "The ground darkens and gives under a falling gravestone; grey grave dust and clods spray sideways and a pale glow seeps at its foot.",
  tags: ["game", "ground", "impact"], size: [56, 36], origin: [28, 22], duration: 0.45, loop: false, fps: 30, bg: "ground",
  options: { seed: 37 },
};
export function draw(p, t, o) {
  const V = fit(NV, 7), S = fit(SC, 7), A = fit(AS, 7), k = ease.outCubic(clamp(t / 0.12)), f = 1 - clamp((t - 0.25) / 0.2);
  area(p, -14, -6, 14, 6, (x, y, q) => { const d = Math.hypot(x / (13 * k + 1), y / (4.5 * k + 0.5)); if (d > 1) return; q.c = d > 0.7 ? A[2] : V[1]; q.a = 0.85 * f; });
  for (let i = 0; i < 10; i++) {                            // 흙먼지·흙덩이
    const r = rng(o.seed, i), side = i % 2 ? 1 : -1, e = clamp(t / 0.35), vx = side * r.range(14, 24), vy = r.range(-10, -3), x = vx * ease.outCubic(e), y = vy * e + 14 * e * e;
    if (i < 6) p.disc(x, y, 2.6 * (1 - e) + 1, A[3], 0.5 * (1 - e)); else px(p, x, y, A[5], 1 - e);
  }
  p.glow(0, -1, 8, S[3], 0.35 * f); for (let x = -5; x <= 5; x += 2) px(p, x, 0, S[4], 0.6 * f);
}
