// 회귀의 들판 — 사령술사 인물 각성 B 궁극기 귀속 시작(0.7초): 곁의 망령들이 가는 줄에 감겨 오그라들며 등불로 빨려 들고, 등불이 번쩍 (Claude, 회차 110)
// 원점 = 등불, 망령 n마리 위치는 기본 둘레 (게임 연결 때 실제 망령 위치·각도로 nec-bind를 망령마다 1개씩 써도 됨: n = 1, ang·d 지정)
import { fit, clamp, ease, TAU } from "../../core/index.js";
import { NV, SC, px } from "./nec-pal.js";
export const meta = {
  name: "Necro bind", desc: "Thin soul threads wind around nearby wraiths, which shrink to sparks and are reeled along the threads into the lantern; the lantern flares.",
  tags: ["game", "absorb", "ult"], size: [120, 116], origin: [60, 58], duration: 0.7, loop: false, fps: 30, bg: "ground",
  options: { n: 4, d: 44, ang: -0.6 },
};
export function draw(p, t, o) {
  const V = fit(NV, 7), S = fit(SC, 7), reel = ease.inCubic(clamp((t - 0.12) / 0.4)), flash = clamp((t - 0.5) / 0.2);
  for (let j = 0; j < o.n; j++) {
    const a = o.ang + j / o.n * TAU, d = o.d * (1 - reel), ex = Math.cos(a) * d, ey = Math.sin(a) * d * 0.8;
    if (reel < 1) {                                          // 줄: 등불 → 망령, 살짝 감긴 나선
      for (let s = 0; s <= 1; s += 0.02) { const w = Math.sin(s * 14 + t * 30) * 1.4 * Math.sin(Math.PI * s); px(p, ex * s - Math.sin(a) * w, ey * s + Math.cos(a) * w, S[3], 0.7); }
      const r = 6 * (1 - reel) + 1.2;                       // 감긴 망령 (오그라드는 보라 덩이 + 청백 눈)
      p.disc(ex, ey, r, V[4], 0.55); px(p, ex - 1, ey - 1, S[5], 0.9); px(p, ex + 1.5, ey - 1, S[5], 0.9);
      for (let k = 0; k < 3; k++) { const q = k / 3 * TAU + t * 18; px(p, ex + Math.cos(q) * (r + 1), ey + Math.sin(q) * (r + 1) * 0.7, S[4], 0.8); }
    }
  }
  if (t > 0.45) { const k = 1 - flash; p.disc(0, -2, 4 + 3 * k, S[5], 0.85 * k); p.glow(0, -2, 20, S[5], 0.7 * k); }
}
