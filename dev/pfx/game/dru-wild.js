// 회귀의 들판 — 드루이드 깊어지는 야성 단계 상승(인물 각성 A, 0.80 가안): 몸 둘레로 갈기 같은 털빛 줄기가 위로 일렁이고 잎 갈매기 무늬가 솟음 (Claude, 회차 110)
// lv 2 = 초록 털빛, lv 3 = 크림 달빛 털빛 + 더 크게(은빛 큰 늑대·짙은 거대 곰 교체 순간) / 원점 = 발밑
import { fit, clamp, ease, rng, TAU } from "../../core/index.js";
import { LF, PL, MN, px } from "./dru-pal.js";
export const meta = {
  name: "Druid deepening wild", desc: "Mane-like strands of light ripple up around the body and leaf chevrons rise above it.",
  tags: ["game", "buff"], size: [88, 100], origin: [44, 76], duration: 0.6, loop: false, fps: 30, bg: "ground",
  options: { lv: 2, seed: 61 },
};
export function draw(p, t, o) {
  const G = fit(LF, 7), Y = fit(PL, 6), M = fit(MN, 5), big = o.lv >= 3, C = big ? [M[1], M[2], M[3], M[4]] : [G[3], G[4], G[5], G[6]], sc = big ? 1.3 : 1;
  const k = clamp(t / 0.45), al = 1 - clamp((t - 0.35) / 0.25);
  for (let i = 0; i < 14; i++) { const r = rng(o.seed, i), a = (i / 14) * TAU, bx = Math.cos(a) * 16 * sc, by = Math.sin(a) * 6 * sc, h = r.range(14, 26) * sc * ease.outCubic(k);   // 털빛 줄기
    for (let s = 0; s < h; s += 0.5) { const u = s / h, x = bx + Math.sin(u * 5 + t * 18 + i) * 2 * u, y = by - s; px(p, x, y, u > 0.7 ? C[3] : u > 0.35 ? C[2] : C[1], al * (1 - u * 0.6) * (Math.sin(a) < 0 ? 0.55 : 0.9)); } }
  for (let j = 0; j < (big ? 3 : 2); j++) { const kk = clamp((t - j * 0.08) / 0.4); if (kk <= 0 || kk >= 1) continue; const y = -30 * sc - kk * 22, w = 7 + j * 2;   // 위로 솟는 갈매기 무늬
    for (let x = -w; x <= w; x += 0.5) px(p, x, y + Math.abs(x) * 0.6, Math.abs(x) < 2 ? (big ? M[4] : Y[4]) : C[2], 1 - kk); }
  if (t < 0.15) p.glow(0, -16, 18 * sc, big ? M[3] : Y[3], 0.4 * (1 - t / 0.15));
}
