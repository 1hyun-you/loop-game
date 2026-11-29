// 회귀의 들판 — 드루이드 곰 전환 내려찍기(0.80 가안, 바닥 층): 가운데 곰 앞발 자국이 눌리고, 풀이 바깥으로 쓰러지며 흙덩이·잎이 튐 (Claude, 회차 110)
// 광전사 대지 분쇄(갈라짐·끊긴 고리)와 구분: 고리·균열 없이 발자국 + 바깥으로 눕는 풀결 + 흙덩이 / 원점 = 드루이드 발밑, R칸(게임 110 ≈ 88칸)
import { fit, clamp, ease, rng, TAU } from "../../core/index.js";
import { LF, BR, PL, SOIL, px, leaf } from "./dru-pal.js";
export const meta = {
  name: "Druid bear slam", desc: "A huge bear paw print presses into the ground; grass flattens outward and clods of earth and leaves fly.",
  tags: ["game", "ground", "impact"], size: [200, 200], origin: [100, 100], duration: 0.6, loop: false, fps: 30, bg: "ground",
  options: { R: 88, k: 1, seed: 21 },
};
export function draw(p, t, o) {
  const G = fit(LF, 7), B = fit(BR, 7), Y = fit(PL, 6), S = fit(SOIL, 6), R = o.R, al = 1 - clamp((t - 0.38) / 0.22);
  const hit = ease.outExpo(clamp(t / 0.06)), wave = ease.outCubic(clamp(t / 0.3));
  // 앞발 자국: 큰 발바닥 + 발가락 4개 (눌린 흙, 위쪽 테두리 밝게)
  const sc = 2.6 * hit, pad = (cx, cy, rx, ry) => { for (let y = -ry - 1; y <= ry + 1; y += 0.5) for (let x = -rx - 1; x <= rx + 1; x += 0.5) { const e = (x * x) / (rx * rx) + (y * y) / (ry * ry);
    if (e <= 1) px(p, cx + x, cy + y, e > 0.6 && y < 0 ? S[0] : S[1], al); else if (e <= 1.45 && y > 0) px(p, cx + x, cy + y, S[4], 0.8 * al); } };
  if (hit > 0.05) { pad(0, 3 * sc, 8 * sc, 5.5 * sc); for (let i = 0; i < 4; i++) pad((-6 + i * 4) * sc, (-5 - (i === 1 || i === 2 ? 1.5 : 0)) * sc, 1.8 * sc, 2.3 * sc); }
  // 바깥으로 쓰러지는 풀결: 짧은 풀잎 획이 바깥을 향해 눕고 물결처럼 퍼짐
  for (let i = 0; i < 120; i++) {
    const r = rng(o.seed, i), a = r.range(0, TAU), d = R * Math.sqrt(r.range(0.08, 1)), front = R * wave;
    if (d > front) continue; const k = clamp((front - d) / (R * 0.35)), L = r.range(5, 9) * k, x = Math.cos(a) * d, y = Math.sin(a) * d;
    for (let s = 0; s < L; s += 0.6) px(p, x + Math.cos(a) * s, y + Math.sin(a) * s, s > L * 0.6 ? G[6] : G[4], al * (d > front - R * 0.12 ? 1 : 0.75));
  }
  // 흙덩이·잎이 바깥으로 튐 (그림자 포함), 가장자리 흙먼지 뭉치
  for (let i = 0; i < 18; i++) { const r = rng(o.seed, i + 200), a = r.range(0, TAU), k = clamp((t - 0.02) / r.range(0.35, 0.5)); if (k <= 0 || k >= 1) continue;
    const d = 8 + R * 0.75 * ease.outQuad(k), z = Math.sin(Math.PI * k) * r.range(8, 20), x = Math.cos(a) * d, y = Math.sin(a) * d;
    px(p, x, y, S[0], 0.35 * (1 - k)); if (i % 3) { px(p, x, y - z, S[4], 1 - k * 0.5); px(p, x + 1, y - z, S[3], 1 - k * 0.5); px(p, x, y - z + 1, S[2], 1 - k * 0.5); } else leaf(p, x, y - z, a + k * 6, 2.2, 1.1, [G[2], G[4], G[6]], 1 - k); }
  for (let i = 0; i < 12; i++) { const r = rng(o.seed, i + 400), a = (i / 12) * TAU + r.range(-0.2, 0.2), k = clamp((t - 0.05) / 0.5); if (k <= 0 || k >= 1) continue;
    const d = R * (0.55 + 0.4 * ease.outQuad(k)); p.disc(Math.cos(a) * d, Math.sin(a) * d, 5 + 5 * k, S[4], dd => 0.4 * (1 - k) * (1 - dd)); }
  if (t < 0.1) p.glow(0, 0, 18 * o.k, Y[2], 0.4 * (1 - t / 0.1));
}
