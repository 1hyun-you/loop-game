// 회귀의 들판 — 연성 불씨살 ② 불화살 (비행, 루프): 불로 된 화살대 + 빛나는 화살촉 + 뒤쪽 불깃, 둘레를 감아 도는 바람 줄기 (Claude, 회차 110 C1)
// 오른쪽(+x) 기준 / 멀리 날수록 커짐 = 게임 s 1 → 1.67 (화살 폭 24 → 40, 기준 폭 24 = s 1), 바람 줄기는 '바람을 먹고 커짐'
// 화염구(둥근 불덩이)·불의 창(긴 창)과 모양 구분: 화살촉 + 불깃 + 감아 도는 바람
import { clamp, TAU, fit } from "../../core/index.js";
import { noiseFor, flameBlade, solid, ember, looped } from "../fire/_lib.js";
import { HOT, EMB, HEAT, px } from "./pyr-pal.js";
export const meta = {
  name: "Pyro fire arrow", desc: "An arrow of fire flying right: a burning shaft, a bright golden arrowhead, flame fletching at the back and pale wind streaks spiralling round it as it grows.",
  tags: ["game", "fire", "projectile", "arrow", "loop"], size: [72, 30], origin: [50, 15], duration: 0.4, loop: true, fps: 30, bg: "ground",
  options: { seed: 59 },
};
const D = meta.duration, NL = noiseFor(D);
export function draw(p, t, o) {
  const H = HOT(), E = EMB(), W = fit(HEAT, 4), N = (r, s = 0, off = 0) => NL(t, r, s, off), ph = t / D;
  for (const sg of [-1, 1]) flameBlade(p, -26, sg * 1, -0.92, sg * 0.4, 9, 2.2, sg * 2, N, 5 + sg, H);   // 불깃
  for (let x = -28; x <= 4; x += 0.5) { px(p, x, 0, x > -6 ? H[1] : H[3]); px(p, x, -0.6, H[4]); px(p, x, 0.6, H[5]); }   // 화살대
  for (let x = 0; x <= 10; x += 0.5) { const w = 3.5 * (1 - x / 10); for (let s = -w; s <= w; s += 0.5) px(p, x, s, Math.abs(s) < w * 0.45 ? H[0] : H[2]); }   // 화살촉
  p.glow(5, 0, 9, H[1], 0.4); p.glowLine(-26, 0, 6, 0, 5, H[3], 0.22);
  for (let k = 0; k < 2; k++) for (let x = -24; x <= 6; x += 0.5) { const a = (x / 9 + ph + k * 0.5) * TAU, y = Math.sin(a) * 5.5, front = Math.cos(a) > 0;   // 감아 도는 바람 줄기
    px(p, x, y, front ? W[3] : W[1], (front ? 0.6 : 0.25) * clamp((x + 24) / 8)); }
  looped(t, D, 8, o.seed, (r) => ({ y: r.range(-3, 3), v: r.range(30, 60), life: r.range(0.15, 0.35), ph: r.range(0, 6) }),
    (q, age) => { const k = clamp(1 - age / q.life); ember(p, -28 - age * q.v, q.y * (1 + age * 3), k, 1, E, q.ph + age * 30); });
}
