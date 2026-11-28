// 회귀의 들판 — 도적 연성 올가미 조임(0.78): 엮인 적 둘레 바닥에서 그림자 손가락이 솟아 움켜쥠 (Claude, 회차 108)
import { fit, clamp, ease, TAU } from "../../core/index.js";
import { SH, SV, px } from "./rog-pal.js";
export const meta = {
  name: "Rogue grasp", desc: "Five shadow fingers rise around the target from the floor and clench shut, silver nail tips glinting, then sink away.",
  tags: ["game", "shadow", "bind"], size: [72, 72], origin: [36, 36], duration: 0.5, loop: false, fps: 30, bg: "ground",
  options: { radius: 24 },
};
export function draw(p, t, o) {
  const K = fit(SH, 7), S = fit(SV, 7), R = o.radius, close = ease.outBack(clamp(t / 0.18)), sink = clamp((t - 0.3) / 0.2);
  for (let f = 0; f < 5; f++) {
    const a0 = f / 5 * TAU + 0.3, tipR = R * (1 - 0.7 * close), bend = 0.6 * close;
    for (let u = 0; u <= 1; u += 0.03) {
      if (u > 1 - sink) break;
      const rr = R + 4 - (R + 4 - tipR) * u, a = a0 + bend * u * u, w = 2.6 * (1 - u * 0.6);
      const x = Math.cos(a) * rr, y = Math.sin(a) * rr * 0.85;
      for (let s = -w; s <= w; s += 0.6) px(p, x - Math.sin(a) * s, y + Math.cos(a) * s * 0.85, s < -w * 0.4 ? K[4] : K[1], 0.95);
      if (u > 0.92) px(p, x, y, S[5]);
    }
  }
}
