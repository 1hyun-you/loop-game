// 회귀의 들판 — 무기 각성 A 불기둥 (1.5초): 바닥에 둥근 불 자리가 열리고 그 안에서 주황·황금 불꽃 혀가 높이 솟구침 (Claude, 회차 110 C1)
// 살짝 위에서 내려다본 화면: 바닥 자리는 납작한 타원, 불꽃 혀는 화면 위쪽으로 섬 / 광전사 분화(붉은 flame-pillar)와 색·모양 구분(여러 갈래 혀 묶음)
// 원점 = 기둥 바닥 가운데, radius = 게임 반경(칸) — s = 게임 반경 ÷ 50
import { clamp, ease, rng, TAU, fit } from "../../core/index.js";
import { noiseFor, flameTongue, ember, soft, BIG_LAYERS } from "../fire/_lib.js";
import { HOT, EMB, SCORCH, px } from "./pyr-pal.js";
export const meta = {
  name: "Pyro pillar", desc: "A round patch of fire opens on the ground and a bundle of orange and golden flame tongues roars up out of it for a second and a half, shedding embers, then sinks back.",
  tags: ["game", "fire", "pillar"], size: [130, 170], origin: [65, 130], duration: 1.5, loop: false, fps: 24, bg: "ground",
  options: { radius: 50, seed: 31 },
};
const NL = noiseFor(0);
export function draw(p, t, o) {
  const H = HOT(), E = EMB(), SC = fit(SCORCH, 4), R = o.radius, N = (r, s = 0, off = 0) => NL(t, r, s, off);
  const up = ease.outBack(clamp(t / 0.18)), down = 1 - ease.inCubic(clamp((t - 1.15) / 0.35)), g = up * down, ry = 0.5;
  // 바닥: 그을린 타원 + 빛나는 불 자리
  const fl = clamp(t / 0.1) * (1 - clamp((t - 1.3) / 0.2));
  for (let y = -R * ry; y <= R * ry; y++) for (let x = -R; x <= R; x++) { const d = Math.hypot(x / R, y / (R * ry)); if (d > 1) continue;
    px(p, x, y, d > 0.8 ? SC[1] : d > 0.5 ? H[6] : H[5], (d > 0.8 ? 0.55 : 0.4) * fl); }
  p.glow(0, 0, R * 1.2, H[3], 0.35 * g);
  // 불꽃 혀 묶음: 뒤(위)에서 앞(아래) 순서로
  const T = [];
  for (let i = 0; i < 11; i++) { const r = rng(o.seed, i), a = r.range(0, TAU), d = r.range(0, 0.75); T.push({ x: Math.cos(a) * R * d, y: Math.sin(a) * R * d * ry, h: R * r.range(1.1, 2.0) * (1 - d * 0.4), w: R * r.range(0.16, 0.26), n: i }); }
  T.sort((a, b) => a.y - b.y);
  for (const q of T) flameTongue(p, q.x, q.y, q.h * g * (0.85 + 0.15 * N(5, q.n)), q.w * (0.6 + 0.4 * g), N(2, q.n + 40) * 4, N, q.n, H, BIG_LAYERS, 0.8, 1.6);
  // 솟아오르는 불티
  for (let i = 0; i < 26; i++) {
    const r = rng(o.seed, 100 + i), born = r.range(0, 1.2), life = r.range(0.35, 0.6), k = clamp((t - born) / life); if (k <= 0 || k >= 1) continue;
    const x = r.range(-R * 0.6, R * 0.6) + Math.sin(k * 6 + i) * 3, y = r.range(-R * 0.2, R * 0.2) - R * (0.6 + 1.6 * k);
    ember(p, x, y, 1 - k, i % 4 ? 1 : 2, E, i + t * 30);
  }
  if (t < 0.08) p.glow(0, -R * 0.3, R * 0.8, H[1], 0.6 * (1 - t / 0.08));
}
