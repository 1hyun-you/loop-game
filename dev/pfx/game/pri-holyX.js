// 회귀의 들판 — 프리스트 연성 성화 폭발(회차 110 C5): 흰 불꽃이 터지며 가장자리가 금빛인 불꽃 혀 10갈래가 바깥으로 핌 → 금빛 불티로 사그라듦 (Claude)
// 반경 45칸 기준 (기도 0·1·2단계 35·45·55 = s 0.78·1·1.22), 불붙음 없음 → 바닥 그을음 없음 / 화염술사 주황 폭발과 색으로 구분
import { fit, clamp, ease, rng } from "../../core/index.js";
import { GD, LW, px, soft } from "./pri-pal.js";
export const meta = {
  name: "Priest holy fire burst", desc: "White fire bursts and opens into ten flame tongues edged in gold, which die down into golden embers.",
  tags: ["game", "explosion", "fire"], size: [120, 120], origin: [60, 60], duration: 0.42, loop: false, fps: 30, bg: "ground",
  options: { radius: 45, seed: 11 },
};
export function draw(p, t, o) {
  const G = fit(GD, 7), W = fit(LW, 5), R = o.radius, k = clamp(t / meta.duration), go = ease.outCubic(clamp(t / 0.2)), al = 1 - ease.inQuad(clamp((t - 0.1) / 0.32));
  soft(p, 0, 0, R * (0.4 + 0.6 * go), W[3], 0.6 * al, 1.2);
  for (let i = 0; i < 10; i++) {
    const r = rng(o.seed, i), a = (i / 10) * Math.PI * 2 + r.range(-0.2, 0.2), L = R * r.range(0.7, 1) * go, bend = r.range(-0.4, 0.4);
    for (let s = R * 0.15; s < L; s += 0.6) { const u = s / Math.max(1, L), w = 4.5 * Math.sin(Math.PI * Math.min(1, u * 1.2 + 0.1)) * (1 - k * 0.5) + 0.4, aa = a + bend * u * u;
      for (let v = -w; v <= w; v += 0.6) { const e = Math.abs(v) / w; px(p, Math.cos(aa) * s - Math.sin(aa) * v, Math.sin(aa) * s + Math.cos(aa) * v, e < 0.4 && u < 0.7 ? W[4] : e < 0.75 ? G[6] : G[4], al * (e > 0.75 ? 0.6 : 0.95)); } }
  }
  for (let i = 0; i < 14; i++) { const r = rng(o.seed, i + 30), a = r.range(0, Math.PI * 2), d = R * r.range(0.5, 1.15) * ease.outCubic(k); if (k < 0.3) continue;   // 불티
    px(p, Math.cos(a) * d, Math.sin(a) * d - k * 6, i % 3 ? G[5] : W[3], 1 - k); }
  if (t < 0.07) p.glow(0, 0, R * 0.8, W[4], 0.7 * (1 - t / 0.07));
}
