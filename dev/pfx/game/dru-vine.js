// 회귀의 들판 — 드루이드 가시 덩굴(0.80 가안): 적 발밑 흙이 갈라지며 가시 줄기가 솟아 나선으로 휘감고 끝이 찌름 (Claude, 회차 110)
// 늑대 = 가는 초록 줄기 5가닥, 곰 = 굵은 갈색 줄기 4가닥 / big = 자연의 응답·숲 분출(굵게), aw = 무기 각성(잎·꽃망울)
// 원점 = 적 발밑, R = 솟는 반경(칸, 게임 반경 35 ≈ 28칸), 위(-y)로 솟음
import { fit, clamp, ease, rng } from "../../core/index.js";
import { LF, BR, PL, SOIL, px, stem, barb, leaf } from "./dru-pal.js";
export const meta = {
  name: "Druid vine", desc: "Thorny stems burst out of cracked soil, twist up around the target and stab at the top.",
  tags: ["game", "nature", "hit"], size: [72, 80], origin: [36, 58], duration: 0.6, loop: false, fps: 30, bg: "ground",
  options: { R: 28, bear: 0, big: 0, aw: 0, seed: 5 },
};
export function draw(p, t, o) {
  const G = fit(LF, 7), B = fit(BR, 7), Y = fit(PL, 6), S = fit(SOIL, 6), bear = !!o.bear, R = o.R * (o.big ? 1.15 : 1);
  const n = bear ? 4 : 5, W = (bear ? 3.2 : 2) * (o.big ? 1.35 : 1), H = R * 1.25;
  const up = ease.outBack(clamp((t - 0.03) / 0.17)), hold = clamp((t - 0.42) / 0.18), al = 1 - hold;
  // 갈라진 흙 (발밑 타원, 바닥)
  const ck = clamp(t / 0.08);
  for (let i = 0; i < 9; i++) {
    const r = rng(o.seed, i), a = (i / 9) * 6.283 + r.range(-0.2, 0.2), L = R * r.range(0.45, 0.8) * ck;
    for (let s = 2; s < L; s += 0.7) px(p, Math.cos(a) * s, Math.sin(a) * s * 0.55 + 1, s > L * 0.7 ? S[3] : S[1], 0.85 * al);
  }
  for (let i = 0; i < 10; i++) { const r = rng(o.seed, i + 30), k = clamp((t - 0.02) / 0.3); if (k <= 0 || k >= 1) continue;   // 튀는 흙덩이
    const a = r.range(0, 6.283), d = R * (0.3 + 0.6 * k), z = -Math.sin(Math.PI * k) * r.range(4, 10);
    px(p, Math.cos(a) * d, Math.sin(a) * d * 0.55 + z, r.chance(0.5) ? S[4] : S[2], 1 - k); }
  if (up <= 0) return;
  // 줄기: 둘레에서 나와 가운데 축을 나선으로 감아 오름 (뒤쪽 줄기는 어둡게)
  for (let i = 0; i < n; i++) {
    const r = rng(o.seed, i + 60), a0 = (i / n) * 6.283 + r.range(-0.3, 0.3), turns = (bear ? 0.55 : 0.8) * (i % 2 ? -1 : 1), top = H * r.range(0.75, 1.05) * up;
    const pts = [];
    for (let k = 0; k <= 14; k++) { const u = k / 14, rad = R * 0.62 * (1 - u * 0.85), a = a0 + turns * 6.283 * u; pts.push([Math.cos(a) * rad, Math.sin(a) * rad * 0.55 - top * u]); }
    const back = Math.sin(a0) < 0, C = bear ? B : G;
    stem(p, pts, u => W * (1 - u * 0.55), (u, e, dx, dy) => (e > 0.75 ? C[back ? 2 : 2] : dx < 0 ? C[back ? 5 : 6] : C[back ? 4 : 5]), al);
    if (bear) for (let k = 3; k <= 12; k += 3) { const [x, y] = pts[k]; px(p, x - 0.5, y - 0.5, G[4], al); }   // 곰 줄기 이끼 점
    for (let k = 3; k < 13; k += 3) { const [x, y] = pts[k], [x1, y1] = pts[k + 1], d = Math.atan2(y1 - y, x1 - x), sd = k % 2 ? 1 : -1; barb(p, x + Math.cos(d + sd * 1.57) * W * 0.4, y + Math.sin(d + sd * 1.57) * W * 0.4, d + sd * 1.1, bear ? 2.6 : 2, C[back ? 2 : 5], al); }   // 가시
    const [tx, ty] = pts[14];
    if (t > 0.16 && t < 0.3) { const k = (t - 0.16) / 0.14; px(p, tx, ty - 1, Y[5], 1 - k); px(p, tx, ty, Y[3], 1 - k); p.glow(tx, ty, 4, Y[3], 0.35 * (1 - k)); }   // 찌르는 끝 번쩍임 (꽃가루 노랑, 작게)
    if (o.aw && i % 2 === 0 && up >= 1) { const [lx, ly] = pts[8]; leaf(p, lx + 3, ly, -0.5 + i, 3.2, 1.6, [G[2], G[4], G[6]], al); px(p, tx, ty - 2, Y[4], al); px(p, tx + 1, ty - 2, Y[2], al); }   // 무기 각성: 잎·꽃망울
  }
  // 시들어 떨어지는 조각
  if (hold > 0) for (let i = 0; i < 6; i++) { const r = rng(o.seed, i + 90), k = hold; px(p, r.range(-R * 0.4, R * 0.4), -r.range(4, H * 0.8) + k * 14, bear ? B[4] : G[4], 1 - k); }
}
