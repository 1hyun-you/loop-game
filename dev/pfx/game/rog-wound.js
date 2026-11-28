// 회귀의 들판 — 도적 인물 각성 B 늦게 터지는 상처(0.78, 루프): 적 몸에 남은 붉은 상처 선이 맥박치며 달아오름 (Claude, 회차 108)
// 도적 이펙트 중 유일한 붉은색 (상처 = 피, 개연성) · 터지기 전까지 남은 시간은 게임이 life로 정함
import { fit, clamp, TAU } from "../../core/index.js";
import { RD, px } from "./rog-pal.js";
export const meta = {
  name: "Rogue wound", desc: "A thin red wound line throbs on the target, glowing hotter with each pulse.",
  tags: ["game", "status", "loop"], size: [36, 18], origin: [18, 9], duration: 0.4, loop: true, fps: 20, bg: "ground",
  options: { len: 12 },
};
export function draw(p, t, o) {
  const C = fit(RD, 7), L = o.len, ph = t / meta.duration, pulse = 0.5 + 0.5 * Math.sin(ph * TAU);
  for (let x = -L; x <= L; x++) {
    const u = (x + L) / (2 * L), w = 1.1 * Math.sin(Math.PI * u) + 0.3 + pulse * 0.4 * Math.sin(Math.PI * u);
    for (let s = -w; s <= w; s += 0.5) { const e = Math.abs(s) / w; px(p, x, s + x * 0.25, e < 0.4 ? (pulse > 0.6 ? C[5] : C[4]) : e < 0.75 ? C[3] : C[1], e > 0.8 ? 0.8 : 1); }
  }
  p.glowLine(-L, -L * 0.25, L, L * 0.25, 3, C[3], 0.2 + 0.3 * pulse);
  for (let i = 0; i < 2; i++) { const k = (ph + i * 0.5) % 1, x = -L * 0.4 + i * L * 0.8; px(p, x, x * 0.25 + 1 + k * 4, C[2], 1 - k); }   // 맺히는 핏방울
}
