// 회귀의 들판 — 드루이드 수호목 솟음(0.80 가안, 바닥 층): 고목이 솟는 자리에서 굵은 뿌리가 땅을 가르며 사방으로 뻗고 흙이 들림 (Claude, 회차 110)
// 고목 그림 자체는 GPT 도트(수호목 192칸) 대상 → 이 효과는 솟는 자리의 뿌리·흙만 / 원점 = 고목 밑동(드루이드 등 뒤 30)
import { fit, clamp, ease, rng, TAU } from "../../core/index.js";
import { LF, BR, SOIL, px, stem } from "./dru-pal.js";
export const meta = {
  name: "Druid guardian tree rise", desc: "Thick roots split the ground and spread out from where the great tree rises; soil heaves up.",
  tags: ["game", "ground", "summon"], size: [140, 100], origin: [70, 52], duration: 0.7, loop: false, fps: 30, bg: "ground",
  options: { seed: 41 },
};
export function draw(p, t, o) {
  const B = fit(BR, 7), G = fit(LF, 7), S = fit(SOIL, 6), g = ease.outCubic(clamp(t / 0.4)), al = 1 - clamp((t - 0.5) / 0.2) * 0.4;
  p.disc(0, 0, 22 * g, S[1], d => 0.6 * (1 - d * 0.5));   // 들린 흙 자리
  for (let i = 0; i < 7; i++) { const r = rng(o.seed, i), a = (i / 7) * TAU + r.range(-0.3, 0.3), L = r.range(34, 60) * g, pts = [];
    for (let k = 0; k <= 12; k++) { const u = k / 12, s = L * u, w = Math.sin(u * 6 + i) * 3; pts.push([Math.cos(a) * s - Math.sin(a) * w, (Math.sin(a) * s + Math.cos(a) * w) * 0.6]); }
    stem(p, pts, u => 4.5 * (1 - u * 0.8) + 0.5, (u, e, dx, dy) => (e > 0.75 ? B[1] : dy < 0 ? B[5] : B[3]), al);
    const [ex, ey] = pts[12]; px(p, ex, ey, G[4], al); }
  for (let i = 0; i < 20; i++) { const r = rng(o.seed, i + 50), k = clamp((t - r.range(0, 0.15)) / 0.45); if (k <= 0 || k >= 1) continue;
    const a = r.range(0, TAU), d = 8 + k * r.range(16, 40), z = Math.sin(Math.PI * k) * r.range(6, 16); px(p, Math.cos(a) * d, Math.sin(a) * d * 0.6 - z, S[i % 2 ? 4 : 3], 1 - k); }
}
