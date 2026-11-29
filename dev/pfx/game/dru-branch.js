// 회귀의 들판 — 드루이드 수호목 가지 내려치기(0.80 가안): 거대한 가지 그림자가 덮쳐 오다 쾅 — 잔가지 자국 홈 3줄·나무 조각·잎 폭발 (Claude, 회차 110)
// 곰 내려찍기(발자국·풀결)와 구분: 길쭉한 가지 그림자 → 평행한 잔가지 홈 + 나무 조각·잎 / 원점 = 맞는 자리, R칸(게임 90 ≈ 72칸), 가지가 오는 방향 = -x 쪽(게임 rot = 고목 → 대상 방향)
import { fit, clamp, ease, rng, TAU } from "../../core/index.js";
import { LF, BR, PL, SOIL, px, leaf } from "./dru-pal.js";
export const meta = {
  name: "Druid branch smash", desc: "A huge branch's shadow sweeps in and slams down: three twig gouges, wood splinters and an explosion of leaves.",
  tags: ["game", "ground", "impact"], size: [184, 184], origin: [92, 92], duration: 0.6, loop: false, fps: 30, bg: "ground",
  options: { R: 72, seed: 43 },
};
export function draw(p, t, o) {
  const G = fit(LF, 7), B = fit(BR, 7), Y = fit(PL, 6), S = fit(SOIL, 6), R = o.R, T0 = 0.14;
  if (t < T0) { const u = ease.inQuad(t / T0), len = R * (1.6 - 0.6 * u), w = 10 + 8 * (1 - u), cx = -R * 0.5 * (1 - u);   // 덮쳐 오는 가지 그림자 (점점 작고 짙게)
    for (let x = -len; x <= len * 0.4; x += 1) { const ww = w * (1 - Math.abs(x) / (len * 1.4)); for (let y = -ww; y <= ww; y += 1) p.blend(cx + x, y, G[0], 0.15 + 0.35 * u); }
    return; }
  const k = (t - T0) / (meta.duration - T0), al = 1 - clamp((k - 0.5) / 0.5);
  // 잔가지 홈 3줄 (가지 방향 +x로 평행, 패인 흙)
  for (let j = -1; j <= 1; j++) { const y0 = j * 11, L = R * (j ? 0.75 : 0.95);
    for (let x = -L; x <= L * 0.6; x += 0.5) { const w = 2.2 * Math.sin(Math.PI * (x + L) / (L * 1.6)); for (let y = -w; y <= w; y += 0.5) px(p, x, y0 + y + Math.sin(x * 0.2 + j) * 1.5, y < -w * 0.4 ? S[0] : S[1], al); px(p, x, y0 + w + 1 + Math.sin(x * 0.2 + j) * 1.5, S[4], 0.7 * al); } }
  // 나무 조각 + 잎 폭발 (바깥으로)
  for (let i = 0; i < 26; i++) { const r = rng(o.seed, i), a = r.range(0, TAU), kk = clamp(k * r.range(1, 1.4)); if (kk >= 1) continue;
    const d = 6 + R * 0.85 * ease.outCubic(kk), z = Math.sin(Math.PI * kk) * r.range(6, 18), x = Math.cos(a) * d, y = Math.sin(a) * d - z;
    if (i % 2) { const ca = a + kk * 9; for (let s = -2; s <= 2; s++) px(p, x + Math.cos(ca) * s, y + Math.sin(ca) * s, s < 0 ? B[5] : B[3], 1 - kk); }
    else leaf(p, x, y, a + kk * 10, 2.6, 1.3, [G[2], G[4], G[6]], 1 - kk); }
  for (let i = 0; i < 8; i++) { const r = rng(o.seed, i + 80), a = r.range(0, TAU), d = R * (0.3 + 0.5 * ease.outQuad(k)); p.disc(Math.cos(a) * d, Math.sin(a) * d, 6 + 6 * k, S[4], dd => 0.35 * (1 - k) * (1 - dd)); }
  if (k < 0.15) p.glow(0, 0, 20, Y[2], 0.45 * (1 - k / 0.15));
}
