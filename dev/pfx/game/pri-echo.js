// 회귀의 들판 — 프리스트 발현 A 잔향(회차 110 C5): 맞은 적이 떨리고 약한 울림 — 적 양옆의 짧은 괄호 모양 떨림 결 두 번 (Claude)
// 고리 아님(울림이 적 몸에 남은 떨림), 적을 따라감 (e), 크기 = 적 반지름 + 8 기준 (s = (e.r + 8) / 14)
import { fit, clamp } from "../../core/index.js";
import { GD, LW, px } from "./pri-pal.js";
export const meta = {
  name: "Priest echo", desc: "Short golden bracket-shaped tremor marks quiver twice on both sides of the struck target.",
  tags: ["game", "hit", "sound"], size: [48, 40], origin: [24, 20], duration: 0.3, loop: false, fps: 30, bg: "ground",
  options: { r: 14 },
};
export function draw(p, t, o) {
  const G = fit(GD, 7), W = fit(LW, 5), R = o.r;
  for (let j = 0; j < 2; j++) {
    const k = clamp((t - j * 0.1) / 0.18); if (k <= 0 || k >= 1) continue;
    const r = R * (0.75 + 0.45 * k) + j * 2, al = (1 - k) * (j ? 0.6 : 0.9), jit = Math.sin(t * 90) * 0.8;
    for (const sd of [-1, 1]) for (let a = -0.55; a <= 0.55; a += 0.06) {
      const x = sd * Math.cos(a) * r + jit * sd, y = Math.sin(a) * r * 0.85;
      px(p, x, y, Math.abs(a) < 0.2 ? W[3] : G[4], al); px(p, x - sd, y, G[2], al * 0.5);
    }
  }
}
