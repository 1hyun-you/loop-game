// 회귀의 들판 — 궁수 연성 미늘 줄화살 파고듦(0.25초, 적을 따라감): 박힌 미늘촉이 한 번 더 비틀려 들어가며 연두 조각 2개 (Claude, 회차 110 C2)
// 규칙: 0.25초마다 피해 5 — 줄 떨림(arc-rope)과 같은 박자, 적 몸에 작은 파고듦 표시 / 원점 = 적 중심, +x = 줄이 온 방향의 반대(rot = 궁수 → 적 각도)
import { clamp, ease } from "../../core/index.js";
import { cols, px } from "./arc-pal.js";
export const meta = {
  name: "Archer barb bite", desc: "The barbed head twists a little deeper into the target, flicking two lime chips.",
  tags: ["game", "hit", "tick"], size: [28, 24], origin: [14, 12], duration: 0.25, loop: false, fps: 30, bg: "ground",
  options: {},
};
export function draw(p, t, o) {
  const S = cols(), L = S.LG, A = S.AW, W = S.WD, k = clamp(t / meta.duration), push = ease.outBack(clamp(k / 0.3)) * 2;
  const x = -4 + push;                                                                     // 미늘촉: 촉 + 뒤로 꺾인 갈고리 2개
  for (let d = 0; d <= 4; d += 0.5) px(p, x - d, 0, W[5]);
  px(p, x + 1, 0, A[4]); px(p, x, 0, A[3]);
  for (const s of [-1, 1]) { px(p, x - 1, s, A[3]); px(p, x - 2, s * 2, A[2]); px(p, x - 3, s * 2, L[4]); }
  for (const s of [-1, 1]) { const q = ease.outCubic(k); px(p, x + 2 + q * 4, s * (1 + q * 5), L[5], 1 - k); }
  if (k < 0.3) p.glow(x, 0, 4, L[5], 0.35 * (1 - k / 0.3));
}
