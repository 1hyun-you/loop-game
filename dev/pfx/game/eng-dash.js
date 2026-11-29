// 회귀의 들판 — 엔지니어 연성 칼날 드론 비행 꼬리 (Claude, 회차 110 C3, 루프): 드론 그림은 GPT 도트, 이펙트는 뒤(−x) 꼬리만
// 뒤로 길게 끌리는 가는 구리 속도 줄 3가닥 + 드론 뒤 작은 파란 추진빛 / 게임: 드론 위치 따라가기, 각도 = 진행 방향
import { rng } from "../../core/index.js";
import { pal, px, bar } from "./eng-pal.js";
export const meta = {
  name: "Engineer drone trail", desc: "Behind a darting blade drone: three thin copper speed streaks and a tiny blue thruster glow.",
  tags: ["game", "trail", "loop"], size: [56, 20], origin: [44, 10], duration: 0.12, loop: true, fps: 30, bg: "ground",
  options: { seed: 2 },
};
export function draw(p, t, o) {
  const P = pal(), ph = t / meta.duration;
  for (let i = 0; i < 3; i++) { const r = rng(o.seed, i, Math.floor(ph * 3)), y = (i - 1) * 3, L = r.range(18, 34);
    bar(p, -6 - L, y, -6, y, 1, (u) => (u > 0.7 ? P.C[5] : P.C[3]), i === 1 ? 0.8 : 0.5); }
  px(p, -5, 0, P.B[5]); px(p, -6, 0, P.B[3], 0.8); p.glow(-5, 0, 4, P.B[3], 0.5);
}
