// 회귀의 들판 — 도적 연성 흑풍(0.78): 적 곁 바닥에서 솟은 그림자가 부채꼴(110도)로 휩쓸어 나감 (Claude, 회차 108)
// 원점 = 솟는 자리, +x 방향으로 반지름 70칸 / 앞쪽 테만 은빛 (광전사 붉은 부채꼴·대검 궤적과 색·결로 구분)
import { fit, clamp, ease, rng } from "../../core/index.js";
import { SH, SV, TL, px } from "./rog-pal.js";
export const meta = {
  name: "Rogue black gale", desc: "Shadow surges up out of a dark pool and whips outward in a wide fan of ragged tendrils, a thin silver edge leading the sweep.",
  tags: ["game", "shadow", "sweep"], size: [100, 128], origin: [14, 64], duration: 0.45, loop: false, fps: 30, bg: "ground",
  options: { radius: 70, arc: 110, seed: 6 },
};
export function draw(p, t, o) {
  const S = fit(SV, 7), K = fit(SH, 7), T = fit(TL, 5), R = o.radius, half = (o.arc * Math.PI / 180) / 2;
  const g = ease.outCubic(clamp(t / 0.22)), fade = clamp((t - 0.2) / 0.25), r = R * (0.2 + 0.8 * g);
  p.disc(0, 0, 8 * (1 - fade), (d) => (d > 0.7 ? K[3] : K[0]), 0.9 * (1 - fade));     // 그림자 웅덩이
  const n = 13;
  for (let i = 0; i < n; i++) {                                                    // 그림자 줄기 (들쭉날쭉한 길이)
    const q = rng(o.seed, i), a = -half + (2 * half) * (i / (n - 1)) + q.range(-0.05, 0.05), Lk = q.range(0.75, 1), len = r * Lk;
    for (let d = 2; d <= len; d += 0.7) {
      const u = d / len, w = 2.6 * (1 - u * 0.7) * (1 - fade * 0.6), wob = Math.sin(u * 6 + t * 30 + i) * 1.2 * u;
      const x = Math.cos(a) * d - Math.sin(a) * wob, y = Math.sin(a) * d + Math.cos(a) * wob;
      for (let s = -w; s <= w; s += 0.6) px(p, x - Math.sin(a) * s, y + Math.cos(a) * s, u > 0.85 ? K[4] : Math.abs(s) > w * 0.6 ? K[2] : K[1], (1 - fade) * (u > 0.85 ? 0.8 : 0.9));
    }
  }
  for (let a = -half; a <= half; a += 0.012) {                                      // 앞쪽 은빛 테
    const k = 1 - Math.abs(a) / half, x = Math.cos(a) * r, y = Math.sin(a) * r;
    px(p, x, y, k > 0.5 ? S[5] : S[3], (1 - fade) * (0.4 + 0.6 * k)); if (k > 0.6) px(p, x - Math.cos(a), y - Math.sin(a), S[3], (1 - fade) * 0.7);
  }
  if (t < 0.15) p.glow(r * 0.9, 0, 6, T[2], 0.3 * (1 - t / 0.15));
}
