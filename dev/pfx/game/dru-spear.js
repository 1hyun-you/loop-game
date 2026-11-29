// 회귀의 들판 — 드루이드 가시 창(발현 B, 0.80 가안): 굵은 가시 하나가 땅을 뚫고 곧게 솟아 적을 꿰어 들어 올림 → 부서져 내려앉음 (Claude, 회차 110)
// 원점 = 적 발밑, 위(-y)로 솟음 / 들어 올림 0.4초 동안 유지, 적 그림을 같은 시간 위로 띄우는 건 게임 쪽
import { fit, clamp, ease, rng } from "../../core/index.js";
import { LF, BR, PL, SOIL, px, barb } from "./dru-pal.js";
export const meta = {
  name: "Druid thorn spear", desc: "One thick thorn punches up out of the soil, skewers the target, holds, then crumbles.",
  tags: ["game", "nature", "hit"], size: [56, 76], origin: [28, 62], duration: 0.6, loop: false, fps: 30, bg: "ground",
  options: { bear: 0, seed: 9 },
};
export function draw(p, t, o) {
  const G = fit(LF, 7), B = fit(BR, 7), Y = fit(PL, 6), S = fit(SOIL, 6), bear = !!o.bear, H = bear ? 46 : 40, W = bear ? 5.5 : 4;
  const up = ease.outExpo(clamp(t / 0.07)), crumb = clamp((t - 0.45) / 0.15), h = H * up * (1 - crumb * 0.7);
  // 뚫린 흙 둘레 (터진 흙 조각이 사방으로)
  for (let i = 0; i < 14; i++) { const r = rng(o.seed, i), a = r.range(0, 6.283), k = clamp((t - 0.01) / 0.28); if (k <= 0 || k >= 1) continue;
    const d = 4 + k * r.range(8, 18), z = -Math.sin(Math.PI * k) * r.range(6, 14); px(p, Math.cos(a) * d, Math.sin(a) * d * 0.5 + z, r.chance(0.5) ? S[4] : S[2], 1 - k * 0.8); }
  for (let x = -8; x <= 8; x++) { const e = Math.abs(x) / 8; px(p, x, Math.round(Math.sqrt(Math.max(0, 1 - e * e)) * 2.5), S[1], 0.9 * (1 - crumb)); px(p, x, -Math.round(Math.sqrt(Math.max(0, 1 - e * e)) * 2.5), S[3], 0.7 * (1 - crumb)); }
  if (h < 1) return;
  // 가시 몸통: 아래 굵고 끝이 뾰족, 왼쪽 밝은 면 (빛 왼쪽 위), 곰 = 갈색 나무 가시, 늑대 = 초록 가시
  const C = bear ? B : G;
  for (let y = 0; y >= -h; y -= 0.5) {
    const u = -y / h, hw = W * (1 - Math.pow(u, 1.4)) + 0.4;
    for (let x = -hw; x <= hw; x += 0.5) { const e = x / hw; px(p, x, y, e < -0.45 ? C[5] : e > 0.5 ? C[1] : u > 0.85 ? C[6] : C[3], crumb > 0 ? 1 - crumb * 0.6 : 1); }
  }
  for (let k = 0; k < 5; k++) { const y = -h * (0.18 + k * 0.15), hw = W * (1 - Math.pow(0.18 + k * 0.15, 1.4)); barb(p, (k % 2 ? 1 : -1) * hw, y, k % 2 ? -0.5 : Math.PI + 0.5, bear ? 4 : 3, C[k % 2 ? 2 : 5]); }
  if (bear) for (let k = 1; k < 5; k++) px(p, -1, -h * k * 0.2, G[4]);   // 이끼 줄
  if (t < 0.16) { const k = t / 0.16; px(p, 0, -h - 1, Y[5], 1 - k); p.glowLine(0, 0, 0, -h, 3, Y[2], 0.25 * (1 - k)); p.glow(0, -h, 5, Y[3], 0.5 * (1 - k)); }   // 꿰는 순간 끝 번쩍임
  if (crumb > 0) for (let i = 0; i < 10; i++) { const r = rng(o.seed, i + 40); px(p, r.range(-W, W) + r.range(-6, 6) * crumb, -r.range(0, H) * (1 - crumb * 0.4) + crumb * 10, C[r.chance(0.5) ? 4 : 2], 1 - crumb); }
}
