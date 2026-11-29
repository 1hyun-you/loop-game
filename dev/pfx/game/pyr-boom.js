// 회귀의 들판 — 화염구 작은 폭발: 위에서 본 불덩이 뭉치가 사방으로 피어올랐다 재로 식음 (Claude, 회차 110 C1)
// 고리 없음 — 불 뭉치(퍼프)가 꽃처럼 번짐 / 발현 A 큰 불꽃은 같은 효과를 반경 1.6배로 (게임 s), 불 거두기 실림도 크기만
import { clamp, ease, rng, TAU, fit } from "../../core/index.js";
import { firePuff, ember, soft } from "../fire/_lib.js";
import { HOT, EMB, ASH, SCORCH, px } from "./pyr-pal.js";
export const meta = {
  name: "Pyro burst", desc: "Seen from above, the fireball bursts: a golden flash, then a bloom of flame puffs rolling outward that cool to ash over a scorched patch.",
  tags: ["game", "fire", "explosion"], size: [100, 100], origin: [50, 50], duration: 0.45, loop: false, fps: 30, bg: "ground",
  options: { radius: 35, seed: 21 },
};
export function draw(p, t, o) {
  const H = HOT(), E = EMB(), A = fit(ASH, 5), SC = fit(SCORCH, 4), R = o.radius, end = clamp((t - 0.3) / 0.15);
  // 그을린 자리 (옅게)
  for (let i = 0; i < 26; i++) { const r = rng(o.seed, 90 + i), a = r.range(0, TAU), d = r.range(0, R * 0.55); soft(p, Math.cos(a) * d, Math.sin(a) * d, r.range(2, 4), SC[2], 0.35 * clamp(t / 0.1) * (1 - end)); }
  if (t < 0.07) { const k = t / 0.07; soft(p, 0, 0, R * (0.25 + 0.3 * k), H[1], 0.9 * (1 - k)); p.glow(0, 0, R * 1.1, H[2], 0.6 * (1 - k)); }
  for (let i = 0; i < 16; i++) {
    const r = rng(o.seed, i), a = r.range(0, TAU), born = r.range(0, 0.06), life = r.range(0.22, 0.36), k = clamp((t - born) / life);
    if (k <= 0 || k >= 1) continue;
    const d = R * r.range(0.25, 0.85) * ease.outCubic(k), x = Math.cos(a) * d, y = Math.sin(a) * d;
    if (k > 0.75) { soft(p, x, y, R * 0.12 * (1 + k), A[2 + (i % 2)], 0.5 * (1 - k) / 0.25); continue; }
    firePuff(p, x, y, 1 - k, R * r.range(0.13, 0.2), r.range(0, 1), H, 0.14, Math.cos(a) * 0.4, Math.sin(a) * 0.4 - 0.6);
  }
  for (let i = 0; i < 10; i++) {
    const r = rng(o.seed, 40 + i), a = r.range(0, TAU), k = clamp((t - 0.02) / r.range(0.25, 0.4)); if (k <= 0 || k >= 1) continue;
    const d = R * (0.3 + 0.8 * ease.outCubic(k)); ember(p, Math.cos(a) * d, Math.sin(a) * d, 1 - k, 1, E, i * 2 + t * 40);
  }
  if (t < 0.18) px(p, 0, 0, H[0], 1 - t / 0.18);
}
