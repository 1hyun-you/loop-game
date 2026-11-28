// 회귀의 들판 — 도적 연성 그림자 표창(0.78, 루프): 회전하는 네 갈래 은빛 표창 + 먹색 회전 잔상 (Claude, 회차 108)
// 날아가는 위치는 게임 인스턴스 vx·vy (광전사 투기살과 같은 방식)
import { fit, TAU } from "../../core/index.js";
import { SH, SV, TL, px } from "./rog-pal.js";
export const meta = {
  name: "Rogue shadow star", desc: "A four-bladed silver throwing star spins fast inside a dark blur ring.",
  tags: ["game", "projectile", "loop"], size: [28, 28], origin: [14, 14], duration: 0.15, loop: true, fps: 40, bg: "ground",
  options: { radius: 9 },
};
export function draw(p, t, o) {
  const S = fit(SV, 7), K = fit(SH, 7), T = fit(TL, 5), R = o.radius, rot = (t / meta.duration) * (TAU / 4);
  for (let a = 0; a < TAU; a += 0.08) px(p, Math.cos(a) * R, Math.sin(a) * R, K[3], 0.4);   // 회전 잔상 테
  for (let b = 0; b < 4; b++) {
    const a = rot + b * TAU / 4;
    for (let d = 0; d <= R; d += 0.5) {
      const w = 2.6 * (1 - d / R) + 0.3;
      for (let s = -w; s <= w; s += 0.5) {
        const x = Math.cos(a) * d - Math.sin(a) * s, y = Math.sin(a) * d + Math.cos(a) * s;
        px(p, x, y, s < -w * 0.4 ? S[6] : s < w * 0.3 ? S[4] : S[2]);   // 한쪽 날은 밝게, 반대쪽은 그늘
      }
    }
  }
  px(p, 0, 0, K[1]); px(p, 1, 0, T[2]); px(p, -1, 0, T[2]); px(p, 0, 1, T[2]); px(p, 0, -1, T[2]);
}
