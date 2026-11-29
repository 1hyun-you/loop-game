// 회귀의 들판 — 드루이드 변신 연출(0.80 가안): 잎이 몸을 나선으로 감싸 올라 고치처럼 덮였다가, 노란 빛과 함께 터져 흩날림 (Claude, 회차 110)
// to = 'bear' → 갈색 나무 조각 섞인 묵직한 잎(느리게 큰 반경), 'wolf' → 가는 초록 잎(빠르게) / 원점 = 발밑, 몸 높이 약 32칸(게임 40)
// 짐승 그림 교체 시점 = 0.24초(터지는 순간), 캐릭터를 가리지 않도록 덮는 구간 0.24초 안
import { fit, clamp, ease, rng, TAU } from "../../core/index.js";
import { LF, BR, PL, px, leaf } from "./dru-pal.js";
export const meta = {
  name: "Druid shapeshift", desc: "Leaves spiral up and wrap the body like a cocoon, then burst out with a yellow flash and drift down.",
  tags: ["game", "buff", "burst"], size: [96, 100], origin: [48, 70], duration: 0.65, loop: false, fps: 30, bg: "ground",
  options: { to: "wolf", seed: 29 },
};
export function draw(p, t, o) {
  const G = fit(LF, 7), B = fit(BR, 7), Y = fit(PL, 6), bear = o.to === "bear", T0 = 0.24, n = bear ? 16 : 20;
  for (let i = 0; i < n; i++) {
    const r = rng(o.seed, i), h = r.range(2, 34), ph = r.range(0, TAU), chip = bear && i % 3 === 0, C = chip ? [B[2], B[4], B[6]] : [G[2], G[4], G[6]];
    let x, y, ang, a = 1;
    if (t < T0) { const u = t / T0, rad = (bear ? 15 : 12) * (1 - 0.4 * u), sp = bear ? 10 : 15; const yy = -h * ease.outQuad(clamp(u * 1.6 - (h / 34) * 0.4));
      x = Math.cos(ph + t * sp) * rad; y = yy + Math.sin(ph + t * sp) * rad * 0.35; ang = ph + t * sp + 1.57; a = clamp(u * 3); if (Math.sin(ph + t * sp) < 0) a *= 0.6; }   // 뒤쪽은 옅게 (몸 뒤)
    else { const k = (t - T0) / (meta.duration - T0), d = (bear ? 14 : 12) + k * r.range(14, bear ? 30 : 36), oa = ph + r.range(-0.3, 0.3);
      x = Math.cos(oa) * d; y = -h * 0.8 + Math.sin(oa) * d * 0.5 + k * k * 18; ang = ph + k * (bear ? 4 : 9); a = 1 - k; }
    if (chip) { px(p, x, y, C[1], a); px(p, x + 1, y, C[2], a); px(p, x, y + 1, C[0], a); } else leaf(p, x, y, ang, bear ? 2.8 : 2.3, bear ? 1.4 : 1, C, a);
  }
  if (t > T0 - 0.04 && t < T0 + 0.14) { const k = clamp((t - T0 + 0.04) / 0.18); p.glow(0, -16, 16 + 8 * k, Y[3], 0.6 * (1 - k));   // 터지는 순간 노란 빛 (핵심부만)
    for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU + 0.2; px(p, Math.cos(a) * (6 + 16 * k), -16 + Math.sin(a) * (6 + 16 * k) * 0.8, k < 0.5 ? Y[5] : Y[3], 1 - k); } }
}
