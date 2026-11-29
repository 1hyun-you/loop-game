// 회귀의 들판 — 드루이드 식충 꽃 바닥 독액(0.80 가안, 바닥 층, 1.5초 한 번): 맞은 자리에 튀는 방울 → 울퉁불퉁한 독액 웅덩이에서 거품이 터짐 → 말라 사라짐 (Claude, 회차 110)
// 원점 = 맞은 자리, 반경 R칸(게임 28 ≈ 22칸, 곰 범위 +30%는 sx·sy) / 독액 = 실제 반투명 웅덩이 + 진한 테
import { fit, clamp, ease, rng, TAU } from "../../core/index.js";
import { SAP, px } from "./dru-pal.js";
export const meta = {
  name: "Druid sap pool", desc: "A splash, then a lumpy puddle of yellow-green sap with popping bubbles that dries up.",
  tags: ["game", "ground"], size: [64, 48], origin: [32, 24], duration: 1.5, loop: false, fps: 20, bg: "ground",
  options: { R: 22, seed: 89 },
};
export function draw(p, t, o) {
  const S = fit(SAP, 5), R = o.R * ease.outCubic(clamp(t / 0.15)), dry = clamp((t - 1.15) / 0.35), al = 1 - dry;
  if (R < 1) return;
  const edge = a => R * (0.85 + 0.12 * Math.sin(a * 3 + o.seed) + 0.06 * Math.sin(a * 7)) * (1 - dry * 0.3);
  for (let y = -R * 0.6 - 2; y <= R * 0.6 + 2; y++) for (let x = -R - 2; x <= R + 2; x++) {   // 웅덩이: 진한 테(불투명) + 안쪽 실제 반투명
    const a = Math.atan2(y / 0.6, x), d = Math.hypot(x, y / 0.6), E = edge(a); if (d > E) continue;
    if (d > E - 1.5) px(p, x, y, y < 0 ? S[2] : S[1], al); else px(p, x, y, x + y < -R * 0.3 ? S[3] : S[2], 0.45 * al); }
  for (let i = 0; i < 6; i++) { const g = rng(o.seed, i), period = g.range(0.35, 0.6), u = ((t + g.next() * period) % period) / period, a = g.range(0, TAU), d = R * g.range(0.1, 0.6);   // 거품
    const x = Math.cos(a) * d, y = Math.sin(a) * d * 0.6, rr = 0.6 + u * 1.6; if (u < 0.85) { px(p, x, y - rr, S[4], al); px(p, x - 1, y, S[3], al); px(p, x + 1, y, S[3], al); } else px(p, x, y - 2, S[4], al * 0.6); }
  for (let i = 0; i < 8; i++) { const g = rng(o.seed, i + 30), k = clamp(t / 0.3); if (k >= 1) break; const a = g.range(0, TAU), d = 3 + k * g.range(10, 20);   // 처음 튀는 방울
    px(p, Math.cos(a) * d, Math.sin(a) * d * 0.6 - Math.sin(Math.PI * k) * 6, S[3], 1 - k); }
}
