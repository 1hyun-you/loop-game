// 회귀의 들판 — 무기 각성 B 폭렬 창 '박힘' (1초): 땅에 비스듬히 박힌 불의 창 토막, 밑동 균열이 점점 빠르게 맥박치며 불똥을 튀김 (Claude, 회차 110 C1)
// 1초 뒤 pyr-blast(폭발)로 이어짐 / 원점 = 박힌 자리
import { clamp, rng, fit } from "../../core/index.js";
import { spark, soft } from "../fire/_lib.js";
import { HOT, SCORCH, px } from "./pyr-pal.js";
export const meta = {
  name: "Pyro stuck spear", desc: "A stub of the fire spear stuck slanted in the ground; cracks round its foot glow and pulse faster and faster, spitting sparks, building to the blast.",
  tags: ["game", "fire", "charge"], size: [48, 48], origin: [24, 30], duration: 1.0, loop: false, fps: 30, bg: "ground",
  options: { seed: 51 },
};
export function draw(p, t, o) {
  const H = HOT(), SC = fit(SCORCH, 4), heat = clamp(t / 1.0), ph = Math.sin(t * t * 60);   // 점점 빨라지는 맥박
  const pulse = 0.5 + 0.5 * ph, hot = heat * 0.6 + pulse * 0.4;
  soft(p, 0, 0, 7, SC[1], 0.6);
  for (let i = 0; i < 5; i++) { const r = rng(o.seed, i), a = r.range(0, 6.28), L = r.range(5, 9) * (0.6 + heat * 0.6);   // 밑동 균열
    for (let d = 2; d < L; d += 0.5) px(p, Math.cos(a) * d + Math.sin(d) * 0.6, Math.sin(a) * d * 0.6, d / L < hot ? H[2] : H[5], 0.9); }
  for (let d = 0; d <= 16; d += 0.5) { const x = -d * 0.55, y = -d * 0.85, w = d > 12 ? 0.6 : 1.2;   // 비스듬히 박힌 창대 (끝은 바닥 속)
    for (let s = -w; s <= w; s += 0.5) px(p, x + s, y, Math.abs(s) < 0.6 ? (hot > 0.6 ? H[0] : H[2]) : H[4], 1); }
  p.glow(0, 0, 8 + heat * 10, H[2], 0.25 + 0.35 * hot); p.glow(-5, -8, 6, H[3], 0.2 + 0.2 * pulse);
  for (let i = 0; i < 12; i++) { const r = rng(o.seed, 20 + i), born = r.range(0, 0.9), k = clamp((t - born) / 0.18); if (k <= 0 || k >= 1) continue;
    const vx = r.range(-40, 40), vy = r.range(-50, -15); spark(p, vx * k * 0.2, vy * k * 0.2, vx, vy, 1 - k, [H[1], H[3], H[5], H[7]]); }
}
