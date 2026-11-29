// 회귀의 들판 — 인물 각성 B 궁극기 거대 불덩이 (루프): 화염구보다 3배 큰, 겉이 들끓는 무거운 불덩이 + 짙은 불 꼬리 (Claude, 회차 110 C1)
// 적에서 적으로 튀는 동안 게임이 위치를 옮김(포물선) / 착지는 pyr-crash / 오른쪽(+x) 기준
import { clamp, TAU } from "../../core/index.js";
import { noiseFor, pnoise, flameBlade, ember, looped, BIG_LAYERS } from "../fire/_lib.js";
import { HOT, EMB, px } from "./pyr-pal.js";
export const meta = {
  name: "Pyro great fireball", desc: "A heavy fireball three times the size of the normal one, its surface churning with orange and gold, a thick dark-rimmed tail of flame and embers behind.",
  tags: ["game", "fire", "projectile", "ultimate", "loop"], size: [80, 48], origin: [54, 24], duration: 0.6, loop: true, fps: 30, bg: "ground",
  options: { radius: 11, seed: 23 },
};
const D = meta.duration, NL = noiseFor(D);
export function draw(p, t, o) {
  const H = HOT(), E = EMB(), R = o.radius, N = (r, s = 0, off = 0) => NL(t, r, s, off), ph = t / D;
  for (let i = -2; i <= 2; i++) flameBlade(p, -R * 0.4, i * R * 0.35, -1, i * 0.12, R * (2.6 - Math.abs(i) * 0.5), R * 0.45, N(3, i + 5) * 4, N, 30 + i, H, BIG_LAYERS, 0.8, 2);
  for (let y = -R - 1; y <= R + 1; y++) for (let x = -R - 1; x <= R + 1; x++) {
    const d = Math.hypot(x, y), a = Math.atan2(y, x) / TAU, rim = R + 0.9 * pnoise(a * 8 + ph * 8, 8, 3); if (d > rim) continue;
    const sw = pnoise(a * 6 - ph * 12 + d * 0.4, 6, 4), h = 1 - d / rim + 0.25 * sw + (x > 0 ? 0.08 : 0);
    px(p, x, y, rim - d < 1.1 ? H[6] : h > 0.7 ? H[0] : h > 0.52 ? H[1] : h > 0.36 ? H[2] : h > 0.2 ? H[4] : H[5]);
  }
  p.glow(0, 0, R * 3, H[3], 0.4);
  looped(t, D, 14, o.seed, (r) => ({ y: r.range(-R, R), v: r.range(25, 55), life: r.range(0.25, 0.5), ph: r.range(0, 6) }),
    (q, age) => { const k = clamp(1 - age / q.life); ember(p, -R - age * q.v, q.y * (1 + age), k, q.ph > 4 ? 2 : 1, E, q.ph + age * 30); });
}
