// 회귀의 들판 — 사령술사 도깨비불 폭발(0.45초): 푸른 불꽃 혀 12갈래가 사방으로 확 피었다 위로 말려 오르며 꺼짐 (Claude, 회차 110)
// 고리 없음, 폭혼(눈물방울 조각이 꽂힘)과 구분: 불꽃 혀가 피고 위로 말림 / 원점 = 터진 자리, radius = 반경 (55 → 44칸, 업그레이드 시 sx)
import { fit, clamp, ease, TAU, rng } from "../../core/index.js";
import { NV, SC, px, flame } from "./nec-pal.js";
export const meta = {
  name: "Necro wisp burst", desc: "Twelve tongues of blue flame flare outward from the impact, then curl upward and die away.",
  tags: ["game", "fire", "explode"], size: [104, 104], origin: [52, 56], duration: 0.45, loop: false, fps: 30, bg: "ground",
  options: { radius: 44, seed: 41 },
};
export function draw(p, t, o) {
  const V = fit(NV, 7), S = fit(SC, 7), R = o.radius, e = ease.outQuart(clamp(t / 0.18)), f = 1 - clamp((t - 0.15) / 0.3);
  if (t < 0.1) { p.disc(0, 0, 8 * (1 - t * 5), S[6], 0.9); p.glow(0, 0, R * 0.6, S[5], 0.8); }
  for (let i = 0; i < 12; i++) {
    const r = rng(o.seed, i), a = i / 12 * TAU + r.range(-0.15, 0.15), d = R * (0.5 + r.range(0, 0.4)) * e, rise = clamp((t - 0.12) / 0.33) * 8;
    flame(p, Math.cos(a) * d, Math.sin(a) * d * 0.85 - rise, 3.2 * f + 0.8, (7 + r.range(0, 4)) * f + 2, t * 30 + i, [V[5], S[2], S[4], S[5]], f);
  }
  p.glow(0, -2, R * 0.8, S[3], 0.35 * f);
}
