// 회귀의 들판 — 궁수 화살 꽂힘(0.18초): 촉이 박힌 자리 흰빛 점 + 뒤로 튀는 연두 조각 3개 (Claude, 회차 110 C2)
// 가장 자주 나오는 효과라 작고 짧게, 고리 없음 / 원점 = 맞은 자리, 화살은 +x 방향으로 날아옴(rot = 화살 각도)
import { clamp, ease, rng } from "../../core/index.js";
import { cols, px } from "./arc-pal.js";
export const meta = {
  name: "Archer arrow hit", desc: "A tiny white point where the head bites in and three lime splinters kick back.",
  tags: ["game", "hit"], size: [28, 24], origin: [16, 12], duration: 0.18, loop: false, fps: 30, bg: "ground",
  options: { seed: 3, big: 0 },
};
export function draw(p, t, o) {
  const S = cols(), L = S.LG, A = S.AW, W = S.WD, k = clamp(t / meta.duration), sc = o.big ? 1.6 : 1;
  if (k < 0.45) { const a = 1 - k / 0.45; px(p, 0, 0, A[4], a); px(p, 1, 0, A[3], a); px(p, -1, 0, A[2], a * 0.8); px(p, 0, 1, A[2], a * 0.6); px(p, 0, -1, A[2], a * 0.6); p.glow(0, 0, 4 * sc, L[5], 0.35 * a); }
  for (let i = 0; i < (o.big ? 5 : 3); i++) {
    const r = rng(o.seed, i), ang = Math.PI + r.range(-0.9, 0.9), d = ease.outCubic(k) * r.range(5, 9) * sc;
    const x = Math.cos(ang) * d, y = Math.sin(ang) * d;
    px(p, x, y, i % 2 ? L[5] : W[5], 1 - k); px(p, x - Math.cos(ang), y - Math.sin(ang), L[3], (1 - k) * 0.6);
  }
}
