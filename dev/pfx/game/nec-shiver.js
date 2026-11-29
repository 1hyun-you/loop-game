// 회귀의 들판 — 사령술사 혼살이 지나간 적 몸 일렁임(0.4초): 적 몸 위를 가로지르는 청백 물결 줄 3개가 흔들리다 사라짐 (Claude, 회차 110)
// 원점 = 적 몸 가운데, radius = 적 크기
import { fit, clamp } from "../../core/index.js";
import { SC, px } from "./nec-pal.js";
export const meta = {
  name: "Necro spirit shiver", desc: "Three pale wavering bands ripple across the pierced enemy's body and fade.",
  tags: ["game", "hit", "status"], size: [36, 36], origin: [18, 18], duration: 0.4, loop: false, fps: 30, bg: "ground",
  options: { radius: 10 },
};
export function draw(p, t, o) {
  const S = fit(SC, 7), R = o.radius, f = 1 - clamp(t / 0.4);
  for (let j = 0; j < 3; j++) { const y0 = (j - 1) * R * 0.6 - t * 10;
    for (let x = -R; x <= R; x++) { const y = y0 + Math.sin(x * 0.7 + t * 40 + j * 2) * 1.2, e = 1 - Math.abs(x) / (R + 1); px(p, x, y, j === 1 ? S[5] : S[3], 0.55 * f * e); } }
  p.glow(0, 0, R + 3, S[3], 0.3 * f);
}
