// 회귀의 들판 — 사령술사 궁극기 거대 망령 등장(1초): 등불 뚜껑이 열리며 굵은 연기가 흘러나와 왼쪽 위 망령 자리에 큰 덩이로 부풂 (Claude, 회차 110)
// back = 1: 끝날 때 거꾸로 (연기가 등불로 돌아감) / 원점 = 등불, 망령 자리 = (-26, -18)칸 (게임 사령술사 기준 (-22, -34) - 등불 (10, -12))
import { fit, clamp, ease, TAU, rng } from "../../core/index.js";
import { NV, SC, AS, px } from "./nec-pal.js";
export const meta = {
  name: "Necro giant wraith pour", desc: "The lantern lid flips open and a thick violet smoke pours out, curling up and billowing into a great mass where the giant wraith forms.",
  tags: ["game", "summon", "ult"], size: [104, 100], origin: [70, 74], duration: 1.0, loop: false, fps: 30, bg: "ground",
  options: { back: 0, tx: -26, ty: -18, seed: 19 },
};
export function draw(p, t0, o) {
  const V = fit(NV, 7), S = fit(SC, 7), A = fit(AS, 7), t = o.back ? meta.duration - t0 : t0;
  const lid = clamp(t / 0.12), pour = clamp((t - 0.08) / 0.55), swell = clamp((t - 0.35) / 0.45), fade = o.back ? 1 : 1 - clamp((t - 0.8) / 0.2);
  for (let x = -3; x <= 3; x++) px(p, x - lid * 2, -5 - lid * 3 + x * lid * 0.6, A[4], 0.9 * fade);   // 열린 뚜껑
  p.glow(0, -3, 8, S[4], 0.6 * lid * fade); p.disc(0, -2, 3, S[5], 0.8 * lid * fade);
  for (let i = 0; i < 26; i++) {                            // 흘러나오는 연기 (등불 → 망령 자리, 휘어지며 굵어짐)
    const u = i / 25; if (u > pour) continue;
    const bx = o.tx * u + Math.sin(u * 5 + t * 6) * 5 * Math.sin(Math.PI * u), by = -4 + (o.ty + 4) * ease.inOutSine(u) - Math.sin(Math.PI * u) * 12;
    const r = 2 + u * 5 + Math.sin(i * 1.7 + t * 8);
    p.disc(bx, by, r + 1.5, V[3], 0.4 * fade); p.disc(bx - 1, by - 1, r, V[5], 0.45 * fade);
    if (i % 4 === 0) px(p, bx, by, S[3], 0.7 * fade);
  }
  if (swell > 0) for (let i = 0; i < 9; i++) {              // 큰 덩이 (망령 몸이 될 연기)
    const r = rng(o.seed, i), a = i / 9 * TAU + t * 1.5, d = 8 + r.range(0, 8), R = (6 + r.range(0, 5)) * ease.outBack(swell);
    p.disc(o.tx + Math.cos(a) * d * swell, o.ty + Math.sin(a) * d * 0.8 * swell, R, i % 2 ? V[4] : V[3], 0.4 * fade);
  }
  if (swell > 0.5) p.glow(o.tx, o.ty, 26, S[3], 0.25 * fade);
}
