// 회귀의 들판 — 도적 인물 각성 A 3번째 연격 X자(0.78): 은빛 두 줄이 차례로 엇갈려 그어지고 청록 빛이 터짐 (Claude, 회차 108)
// 회차 108 색 결정: 옛 '붉은 X자' → 청록·은백 X자 (붉은색은 각성 B 상처 전용, DESIGN 10장 '인물 각성 = 포인트색 크게')
import { fit, clamp, ease, rng, TAU } from "../../core/index.js";
import { SH, SV, TL, px } from "./rog-pal.js";
export const meta = {
  name: "Rogue X", desc: "Two big silver cuts cross one after another with dark shadow bodies, and a teal flash bursts where they meet.",
  tags: ["game", "slash", "crit"], size: [116, 116], origin: [58, 58], duration: 0.45, loop: false, fps: 30, bg: "ground",
  options: { radius: 46, seed: 9 },
};
function cut(p, t, R, ang, S, K, T) {
  if (t <= 0) return;
  const open = ease.outExpo(clamp(t / 0.06)), shrink = clamp((t - 0.16) / 0.2), ux = Math.cos(ang), uy = Math.sin(ang), n = 70;
  for (let i = 0; i <= n * open; i++) {
    const u = i / n, d = -R + 2 * R * u, w = 3.4 * Math.sin(Math.PI * u) * (1 - shrink) + 0.4;
    if (u < shrink * 0.8) continue;
    for (let s = -w; s <= w; s += 0.5) {
      const e = Math.abs(s) / w, c = t < 0.05 ? (e < 0.5 ? S[6] : T[3]) : e < 0.3 ? S[6] : e < 0.6 ? T[2] : s < 0 ? T[1] : K[1];
      px(p, ux * d - uy * s, uy * d + ux * s, c, e > 0.8 ? 0.7 : 1);
    }
  }
  if (t < 0.1) p.glowLine(-ux * R, -uy * R, ux * R * (2 * open - 1), uy * R * (2 * open - 1), 6, T[2], 0.45 * (1 - t / 0.1));
}
export function draw(p, t, o) {
  const S = fit(SV, 7), K = fit(SH, 7), T = fit(TL, 5), R = o.radius;
  cut(p, t, R, -Math.PI / 4, S, K, T); cut(p, t - 0.07, R, Math.PI / 4, S, K, T);
  if (t > 0.07 && t < 0.3) { const k = (t - 0.07) / 0.23; p.glow(0, 0, 14 * (1 - k * 0.5), T[2], 0.6 * (1 - k)); p.glowRing(0, 0, 8 + k * R * 0.8, 3, T[3], 0.4 * (1 - k)); }
  for (let i = 0; i < 14; i++) {                                       // 교차점에서 튀는 은빛·청록 불티
    const r = rng(o.seed, i), a = r.range(0, TAU), k = clamp((t - 0.08) / 0.3); if (k <= 0 || k >= 1) continue;
    const d = r.range(10, R * 0.8) * ease.outCubic(k); px(p, Math.cos(a) * d, Math.sin(a) * d, i % 3 ? S[5] : T[3], 1 - k);
  }
}
