// 회귀의 들판 — 사령술사 무기 각성 B 폭혼(1.6초): 죽은 자리에 남은 영혼이 1.2초 부풀며 빠르게 맥박치다 터져, 영혼 조각이 사방으로 꽂히듯 흩어짐 (Claude, 회차 110)
// 고리 없음(조종 울림과 구분) — 눈물방울 조각 방사 + 중심 번쩍임, 끝에 작은 영혼 1개가 남아 위로 뜸(게임이 등불로 보냄)
// 원점 = 죽은 적 자리, radius = 폭발 반경 (게임 60 → 48칸)
import { fit, clamp, ease, TAU, rng } from "../../core/index.js";
import { NV, SC, px, flame } from "./nec-pal.js";
export const meta = {
  name: "Necro soul burst", desc: "A lingering soul swells and throbs faster and faster, then bursts: tear-shaped soul shards stab outward in every direction.",
  tags: ["game", "explode", "soul"], size: [120, 116], origin: [60, 62], duration: 1.6, loop: false, fps: 30, bg: "ground",
  options: { radius: 48, grow: 1.2, seed: 9 },
};
export function draw(p, t, o) {
  const V = fit(NV, 7), S = fit(SC, 7), R = o.radius, G = o.grow;
  if (t < G) {                                              // 부풂: 맥박이 점점 빨라짐
    const k = t / G, beat = Math.sin(k * k * 40) * 0.5 + 0.5, r = 3 + 6 * k + beat * 1.5 * k;
    p.disc(0, -4, r + 3, V[4], 0.25 + 0.2 * k);
    flame(p, 0, -2, r, r * 1.6, t * 14, [V[5], S[3], S[4], k > 0.7 && beat > 0.6 ? S[6] : S[5]], 0.9);
    p.glow(0, -4, r * 2.2, S[4], 0.2 + 0.4 * k * beat);
    for (let i = 0; i < 4; i++) { const a = i / 4 * TAU + t * 3; px(p, Math.cos(a) * (r + 4), -4 + Math.sin(a) * (r + 4) * 0.7, S[3], 0.6 * k); }
    return;
  }
  const u = (t - G) / (meta.duration - G), e = ease.outQuart(clamp(u / 0.6));
  if (u < 0.18) { p.disc(0, -2, 10 * (1 - u * 3), S[5], 0.9); p.glow(0, -2, 22, S[5], 0.8 * (1 - u / 0.18)); }
  for (let i = 0; i < 12; i++) {                            // 영혼 조각: 끝이 바깥을 향한 눈물방울
    const r = rng(o.seed, i), a = i / 12 * TAU + r.range(-0.2, 0.2), d = R * (0.55 + r.range(0, 0.45)) * e, len = 7 * (1 - u) + 2, f = 1 - clamp((u - 0.35) / 0.65);
    if (f <= 0) continue; const ca = Math.cos(a), sa = Math.sin(a);
    for (let s = 0; s <= len; s += 0.5) { const w = (s / len) * 1.8 + 0.3, x = ca * (d - s), y = sa * (d - s) * 0.85 - 2;
      for (let q = -w; q <= w; q += 0.5) px(p, x - sa * q, y + ca * q, q * q < 0.3 ? S[5] : s < len * 0.3 ? S[3] : V[5], f * (s < len * 0.2 ? 1 : 0.75)); }
    p.glow(ca * d, sa * d * 0.85 - 2, 4, S[4], 0.3 * f);
  }
  if (u > 0.4) { const k = (u - 0.4) / 0.6; flame(p, 0, -4 - k * 10, 2, 4, t * 20, [V[5], S[3], S[4], S[6]], 1 - k); }
}
