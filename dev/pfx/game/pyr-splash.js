// 회귀의 들판 — 연성 불씨살 ③ 화살 꽂힘 (0.3초): 맞은 자리에서 불꽃 조각이 화살이 날던 방향(+x) 부채꼴로 튀어 나감 (Claude, 회차 110 C1)
// 방향 있는 튐 — 화염구 폭발(사방 퍼프)과 구분 / 원점 = 맞은 자리, dir = 화살 방향, s = 화살 크기 배율(1 ~ 1.67)
import { clamp, ease, rng } from "../../core/index.js";
import { spark, solid, firePuff } from "../fire/_lib.js";
import { HOT } from "./pyr-pal.js";
export const meta = {
  name: "Pyro arrow hit", desc: "Where the fire arrow strikes, a fan of flame shards and sparks sprays on forward in the arrow's direction from a small bright puff.",
  tags: ["game", "fire", "hit", "directional"], size: [64, 48], origin: [16, 24], duration: 0.3, loop: false, fps: 30, bg: "ground",
  options: { seed: 61 },
};
export function draw(p, t, o) {
  const H = HOT(), k = clamp(t / 0.3);
  if (t < 0.16) firePuff(p, 0, 0, 1 - t / 0.16, 6, 0.1, H, 0.25);
  for (let i = 0; i < 12; i++) { const r = rng(o.seed, i), a = r.range(-0.7, 0.7), sp = r.range(80, 170), kk = clamp((t - r.range(0, 0.04)) / r.range(0.15, 0.26)); if (kk <= 0 || kk >= 1) continue;
    const d = sp * 0.22 * ease.outCubic(kk), x = Math.cos(a) * d, y = Math.sin(a) * d;
    if (i % 3 === 0) solid(p, x, y, 1.6 * (1 - kk), H[3]); else spark(p, x, y, Math.cos(a) * sp, Math.sin(a) * sp, 1 - kk, [H[1], H[3], H[5], H[7]]); }
  if (k < 0.3) p.glow(4, 0, 12, H[1], 0.5 * (1 - k / 0.3));
}
