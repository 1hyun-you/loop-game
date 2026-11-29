// 회귀의 들판 — 프리스트 궁극기 심판 빛 장막(회차 110 C5, 루프 2초, 따라감): 여신이 감싸는 장면을 날개 대신 빛 띠 4가닥이 몸 둘레를 감아 도는 모양으로 (Claude)
// 날개 금지 → 위에서 본 빛 띠(옷자락) 4가닥이 반지름 26 둘레를 돌며 감싸고, 바닥 옅은 빛 + 위로 흐르는 알갱이 / 보호 표시라 하늘빛 섞음, 가운데(캐릭터) 비움
import { fit, TAU } from "../../core/index.js";
import { GD, LW, SK, px } from "./pri-pal.js";
export const meta = {
  name: "Priest judgement veil", desc: "Four ribbons of light wind around the priest like an embracing veil, with a faint glow on the ground and motes flowing upward; the middle stays clear.",
  tags: ["game", "shield", "loop", "ultimate"], size: [80, 88], origin: [40, 48], duration: 0.8, loop: true, fps: 20, bg: "ground",
  options: { radius: 26 },
};
export function draw(p, t, o) {
  const G = fit(GD, 7), W = fit(LW, 5), S = fit(SK, 5), R = o.radius, ph = t / meta.duration;
  p.disc(0, 4, R + 6, G[4], d => 0.12 * d * (1 - d) * 4);                         // 바닥 옅은 빛 (가운데 비움)
  for (let j = 0; j < 4; j++) {                                                     // 빛 띠: 각 띠는 90도 길이, 위아래로 굽이침
    const a0 = ph * TAU + (j / 4) * TAU;
    for (let s = 0; s < 1; s += 0.012) {
      const a = a0 + s * 1.6, x = Math.cos(a) * R, y = Math.sin(a) * R * 0.8 - 6 - Math.sin(s * Math.PI) * 8, w = 2.4 * Math.sin(Math.PI * s);
      for (let v = -w; v <= w; v += 0.5) px(p, x, y + v, Math.abs(v) < w * 0.4 ? W[4] : j % 2 ? S[2] : G[5], 0.75 * Math.sin(Math.PI * s));
    }
  }
  for (let i = 0; i < 6; i++) { const u = (ph * 1.3 + i / 6) % 1, a = i * 1.9; px(p, Math.cos(a) * R * 0.8, Math.sin(a) * R * 0.6 - u * 30, i % 2 ? W[4] : S[3], Math.sin(Math.PI * u) * 0.8); }
}
