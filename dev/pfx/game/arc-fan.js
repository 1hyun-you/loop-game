// 회귀의 들판 — 궁수 치고 빠지기 강화 사격(0.22초): 활 앞 부채꼴 3갈래 섬광 + 멈춰 선 발밑 흙먼지 (Claude, 회차 110 C2)
// 규칙: 움직이다 멈춘 직후 첫 발동 부채꼴 3발 + 150% — '멈춰 서며 몰아 쏨'이 보이게 발밑 흙먼지(급정지)와 함께
// 원점 = 궁수, +x = 겨눈 방향, 갈래 각도 ±0.25 (A63C.hit.fan)
import { clamp, ease, rng } from "../../core/index.js";
import { cols, px } from "./arc-pal.js";
export const meta = {
  name: "Archer fan shot", desc: "Three bright streaks fan out from the bow while dust skids up at the archer's feet.",
  tags: ["game", "burst"], size: [80, 64], origin: [24, 32], duration: 0.22, loop: false, fps: 30, bg: "ground",
  options: { fan: 0.25, seed: 4 },
};
export function draw(p, t, o) {
  const S = cols(), L = S.LG, A = S.AW, W = S.WD, k = clamp(t / meta.duration);
  for (const s of [-1, 0, 1]) {
    const a = s * o.fan, ux = Math.cos(a), uy = Math.sin(a), h = 8 + ease.outExpo(clamp(k / 0.35)) * 44, tl = 8 + clamp((k - 0.25) / 0.6) * 40;
    for (let d = tl; d <= h; d += 0.5) { const e = (d - tl) / Math.max(1, h - tl); px(p, ux * d, uy * d, e > 0.8 ? A[4] : e > 0.4 ? L[6] : L[4], 0.95 * (1 - k * 0.6)); }
    if (k < 0.3) p.glow(ux * h, uy * h, 3, L[5], 0.4);
  }
  if (k < 0.25) p.glow(8, 0, 7, L[5], 0.4 * (1 - k / 0.25));
  for (let i = 0; i < 8; i++) {                                                         // 급정지 흙먼지 (뒤쪽으로)
    const r = rng(o.seed, i), a = Math.PI + r.range(-1.2, 1.2), d = 6 + ease.outCubic(k) * r.range(5, 11);
    p.disc(Math.cos(a) * d, Math.sin(a) * d + 10, r.range(1.2, 2.4) * (1 - k * 0.5), i % 2 ? W[4] : W[5], 0.55 * (1 - k));
  }
}
