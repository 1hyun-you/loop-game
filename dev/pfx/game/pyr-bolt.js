// 회귀의 들판 — 화염구(비행, 루프): 위에서 본 작은 불덩이 + 뒤로 흐르는 짧은 불꽃 꼬리 (Claude, 회차 110 C1)
// 오른쪽(+x)으로 날아가는 기준, 게임에서 dir·vx·vy로 방향·이동 / tail 1 = 무기 각성 공통 '화염구 불꽃 꼬리'(꼬리 길게 + 불티 줄)
// 위에서 본 화면이라 연기가 위로 솟지 않고 꼬리 방향으로만 흐름 (pixelfx fire/fireball은 옆모습 연기 → 새로 만듦)
import { clamp } from "../../core/index.js";
import { noiseFor, flameBlade, solid, ember, looped } from "../fire/_lib.js";
import { HOT, EMB } from "./pyr-pal.js";
export const meta = {
  name: "Pyro fireball", desc: "A small fireball seen from above flying right: a hot golden head with a short streaming orange tail; the awakened version trails a long tail and a line of embers.",
  tags: ["game", "fire", "projectile", "loop"], size: [72, 28], origin: [56, 14], duration: 0.6, loop: true, fps: 30, bg: "ground",
  options: { radius: 4, tail: 0, seed: 11 },
};
const D = meta.duration, NL = noiseFor(D);
export function draw(p, t, o) {
  const H = HOT(), E = EMB(), R = o.radius, L = o.tail ? 1.9 : 1, N = (r, s = 0, off = 0) => NL(t, r, s, off);
  flameBlade(p, 0, 0, -1, 0, 15 * L, R * 0.95, N(3, 1) * 2, N, 1, H);
  flameBlade(p, 0, -1, -1, 0, 10 * L, R * 0.7, -1.5 + N(4, 2), N, 2, H);
  flameBlade(p, 0, 1, -1, 0, 10 * L, R * 0.7, 1.5 + N(4, 3), N, 3, H);
  solid(p, 0, 0, R + 0.7, H[4]); solid(p, -0.2, -0.3, R * 0.75, H[2]); solid(p, 0.4, -0.6, R * 0.38, H[0]);
  p.glow(0, 0, R * 3.2, H[3], 0.32);
  looped(t, D, o.tail ? 16 : 6, o.seed, (r) => ({ y: r.range(-R, R), v: r.range(18, 34), life: r.range(0.2, 0.45), ph: r.range(0, 6) }),
    (q, age) => { const k = clamp(1 - age / q.life); ember(p, -R - age * q.v * L, q.y * (1 + age * 1.5), k, 1, E, q.ph + age * 30); });
}
