// 회귀의 들판 — 드루이드 가시꽃(무기 각성 B, 0.80 가안): 솟은 자리에 꽃이 확 피고, 꽃 둘레 6방향으로 가시 줄기가 땅을 따라 쭉 뻗음 (Claude, 회차 110)
// 원점 = 꽃 가운데, 줄기 길이 L칸(게임 90 ≈ 72칸), 첫 줄기 방향 = +x (게임에서 rot = 무작위 시작 방향) / 꽃잎은 크림·노랑 (분홍 금지)
import { fit, clamp, ease, rng, TAU } from "../../core/index.js";
import { LF, BR, PL, MN, px, stem, barb } from "./dru-pal.js";
export const meta = {
  name: "Druid thorn bloom", desc: "A flower snaps open and six thorny stems shoot out along the ground around it.",
  tags: ["game", "nature", "burst"], size: [168, 168], origin: [84, 84], duration: 0.6, loop: false, fps: 30, bg: "ground",
  options: { L: 72, bear: 0, seed: 17 },
};
export function draw(p, t, o) {
  const G = fit(LF, 7), B = fit(BR, 7), Y = fit(PL, 6), M = fit(MN, 5), C = o.bear ? B : G, W = o.bear ? 3.2 : 2;
  const open = ease.outBack(clamp(t / 0.1)), shoot = ease.outCubic(clamp((t - 0.05) / 0.15)), al = 1 - clamp((t - 0.4) / 0.2);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * TAU, L = o.L * shoot, pts = [];
    for (let k = 0; k <= 16; k++) { const u = k / 16, s = L * u, w = Math.sin(u * 8 + i * 2) * 2 * u; pts.push([Math.cos(a) * s - Math.sin(a) * w, Math.sin(a) * s + Math.cos(a) * w]); }
    stem(p, pts, u => W * (1 - u * 0.5), (u, e, dx, dy) => (e > 0.75 ? C[2] : dy < 0 ? C[6] : C[4]), al);
    for (let k = 3; k < 16; k += 2) { const [x, y] = pts[k], [x1, y1] = pts[k + 1], d = Math.atan2(y1 - y, x1 - x); barb(p, x, y, d + (k % 4 === 1 ? 1.1 : -1.1), o.bear ? 2.6 : 2, C[5], al); }
    const [tx, ty] = pts[16]; if (shoot > 0.2 && t < 0.3) { px(p, tx, ty, Y[4], al); p.glow(tx, ty, 3, Y[3], 0.3 * al); }
  }
  // 꽃: 꽃잎 6장 (크림 → 노랑), 가운데 꽃술
  const r0 = 9 * open;
  for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU + TAU / 12;
    for (let s = 1; s < r0; s += 0.5) { const hw = 3.6 * Math.sin(Math.PI * (s / r0)) * open; for (let q = -hw; q <= hw; q += 0.5) {
      const x = Math.cos(a) * s - Math.sin(a) * q, y = Math.sin(a) * s + Math.cos(a) * q; px(p, x, y, q < -hw * 0.3 ? M[4] : s > r0 * 0.7 ? M[2] : M[3], al); } } }
  for (let y = -2; y <= 2; y++) for (let x = -2; x <= 2; x++) if (x * x + y * y <= 5) px(p, x, y, x + y < 0 ? Y[4] : Y[2], al);
  if (t < 0.12) p.glow(0, 0, 12, Y[3], 0.45 * (1 - t / 0.12));
  for (let i = 0; i < 10; i++) { const r = rng(o.seed, i), k = clamp((t - 0.05) / 0.35); if (k <= 0 || k >= 1) continue; const a = r.range(0, TAU), d = 6 + k * r.range(10, 26);
    px(p, Math.cos(a) * d, Math.sin(a) * d - Math.sin(Math.PI * k) * 6, k < 0.5 ? Y[4] : Y[2], 1 - k); }   // 흩날리는 꽃가루
}
