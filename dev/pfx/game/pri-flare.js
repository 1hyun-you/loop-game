// 회귀의 들판 — 프리스트 금빛 촛대 크게 타오름(회차 110 C5, 일제 발동 때 촛대가 가득 찬 경우): 촛불이 위로 길게 솟고 빛 웅덩이가 한 번 확 밝아지며 넓어짐 (Claude)
// 원점 = 촛대 발밑, 반경 70칸(일제 발동 범위 +50%는 s 1.5), 불꽃은 화면 위쪽(-y)으로
import { fit, clamp, ease, rng } from "../../core/index.js";
import { GD, LW, SK, px, soft } from "./pri-pal.js";
export const meta = {
  name: "Priest candle flare", desc: "The candle flame leaps tall and the pool of candlelight flares bright and wide for a moment.",
  tags: ["game", "fire", "burst"], size: [160, 200], origin: [80, 120], duration: 0.5, loop: false, fps: 30, bg: "ground",
  options: { radius: 70, seed: 8 },
};
export function draw(p, t, o) {
  const G = fit(GD, 7), W = fit(LW, 5), S = fit(SK, 5), R = o.radius, k = clamp(t / meta.duration), al = 1 - ease.inQuad(k);
  soft(p, 0, 0, R * (0.7 + 0.3 * ease.outCubic(k)), G[5], 0.4 * al, 0.9);       // 빛 웅덩이 확
  const H = 70 * Math.sin(Math.PI * Math.min(1, k * 1.4)), base = -14;          // 솟는 불꽃 혀 (촛불 자리부터)
  for (let y = 0; y < H; y++) { const u = y / H, w = 5 * (1 - u) * (0.6 + 0.4 * Math.sin(u * 9 + t * 40)) + 0.5, sx = Math.sin(u * 5 + t * 30) * 2 * u;
    for (let x = -w; x <= w; x += 0.6) { const e = Math.abs(x) / w; px(p, sx + x, base - y, e < 0.35 ? W[4] : u > 0.6 ? G[4] : G[5], al * (e > 0.7 ? 0.6 : 0.95)); } }
  for (let i = 0; i < 12; i++) { const r = rng(o.seed, i), a = r.range(-Math.PI, 0), d = r.range(10, R) * ease.outCubic(k); px(p, Math.cos(a) * d, base + Math.sin(a) * d * 0.8 - k * 10, i % 4 ? G[6] : S[2], al); }
  if (t < 0.08) p.glow(0, base, 18, W[4], 0.6 * (1 - t / 0.08));
}
