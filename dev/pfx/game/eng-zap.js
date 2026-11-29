// 회귀의 들판 — 엔지니어 인물 각성 B 전기 울타리 감전 (Claude, 회차 110 C3): 영역 테두리를 넘어 들어온 적 자리만 불꽃 (0.3초)
// 갈래 친 파란 흰빛 전기 줄 4~5가닥이 0.05초마다 모양을 바꾸며 튐 + 적 발치에서 솟는 짧은 전기 기둥 + 구리 불티 / 용접 토치(곧은 불꽃 줄기)와 구분 = 지그재그·깜빡임
import { clamp, rng, TAU } from "../../core/index.js";
import { pal, px } from "./eng-pal.js";
export const meta = {
  name: "Engineer fence zap", desc: "A jolt where an enemy crosses the electric fence: forked blue-white arcs that flicker into new shapes, a short spark column from the ground, copper sparks.",
  tags: ["game", "electric"], size: [56, 56], origin: [28, 30], duration: 0.3, loop: false, fps: 30, bg: "ground",
  options: { radius: 12, seed: 21 },
};
function bolt(p, r, x0, y0, a, L, c1, c2, al) {
  let x = x0, y = y0; const n = 5;
  for (let i = 0; i < n; i++) { const nx = x + Math.cos(a) * L / n + r.range(-2, 2), ny = y + Math.sin(a) * L / n + r.range(-2, 2);
    const m = Math.max(Math.abs(nx - x), Math.abs(ny - y)) * 2 || 1; for (let j = 0; j <= m; j++) px(p, x + (nx - x) * j / m, y + (ny - y) * j / m, i < 2 ? c1 : c2, al);
    x = nx; y = ny; }
}
export function draw(p, t, o) {
  const P = pal(), R = o.radius, f = clamp((t - 0.15) / 0.15), fr = Math.floor(t / 0.05), r = rng(o.seed, fr);
  for (let i = 0; i < 5; i++) bolt(p, r, 0, 0, i / 5 * TAU + r.range(-0.4, 0.4), R * r.range(0.8, 1.3), P.B[6], P.B[4], 1 - f);
  bolt(p, r, 0, R * 0.5, -Math.PI / 2, R * 1.4, P.B[5], P.B[3], 0.9 * (1 - f));      // 발치 전기 기둥
  p.glow(0, 0, R * 1.2, P.B[3], 0.6 * (1 - f));
  for (let i = 0; i < 6; i++) { const q = clamp(t / 0.3), rr = rng(o.seed, i + 40), a = rr.range(0, TAU), d = R * 0.6 + q * rr.range(4, 10);
    px(p, Math.cos(a) * d, Math.sin(a) * d + q * q * 3, P.C[5], 1 - q); }
}
