// 회귀의 들판 — 궁수 연성 불화살 폭발(0.45초): 무리 한가운데 바닥에 꽂힌 화살 → 호박빛 불덩이가 꽃잎처럼 터짐 + 갈색 그을음·불티 (Claude, 회차 110 C2)
// 규칙: 곧게 날아가 무리 한가운데 바닥에 꽂힘 → 화염구 모양 불덩이가 터짐 (하늘에서 떨어지지 않음, 불붙음 없음)
// 색: 불은 호박·노랑(EM, 가안) — 광전사 붉은색·화염술사 밝은 주황과 구분, 궁수 연두는 꽂힌 화살 깃·불티 끝에만 / 원점 = 꽂힌 자리, R = 폭발 반경(60 → 48칸)
import { clamp, ease, rng, TAU } from "../../core/index.js";
import { cols, px } from "./arc-pal.js";
export const meta = {
  name: "Archer fire arrow burst", desc: "An arrow stuck in the ground bursts into an amber fireball with ragged lobes, brown soot and embers.",
  tags: ["game", "explosion"], size: [112, 112], origin: [56, 58], duration: 0.45, loop: false, fps: 30, bg: "ground",
  options: { R: 46, seed: 13 },
};
export function draw(p, t, o) {
  const S = cols(), L = S.LG, W = S.WD, E = S.EM, k = clamp(t / meta.duration), R = o.R;
  const g = ease.outCubic(clamp(k / 0.45)), hot = 1 - clamp((k - 0.15) / 0.6);
  for (let i = 0; i < 9; i++) {                                                           // 그을음 (바깥, 나중까지 남음)
    const r = rng(o.seed, i), a = i * TAU / 9 + r.range(-0.3, 0.3), d = R * (0.55 + 0.4 * ease.outQuad(k));
    p.disc(Math.cos(a) * d, Math.sin(a) * d * 0.9, R * 0.16 * (0.6 + k * 0.6), i % 2 ? W[1] : W[2], 0.45 * (1 - k));
  }
  const rr = R * 0.82 * g;                                                                // 불덩이: 가장자리가 들쭉날쭉한 꽃잎
  for (let y = -rr - 6; y <= rr + 6; y += 1) for (let x = -rr - 6; x <= rr + 6; x += 1) {
    const a = Math.atan2(y, x), d = Math.hypot(x, y), edge = rr * (0.86 + 0.08 * Math.sin(a * 5 + t * 14) + 0.06 * Math.sin(a * 8 - t * 9 + o.seed)) * (1 - k * 0.35);
    if (d > edge) continue;
    const e = d / Math.max(1, edge), heat = (1 - e) * hot + 0.15;
    px(p, x, y, heat > 0.85 ? E[5] : heat > 0.62 ? E[4] : heat > 0.4 ? E[3] : heat > 0.22 ? E[2] : W[2], (e > 0.85 ? 0.7 : 0.92) * (k < 0.75 ? 1 : (1 - k) / 0.25));
  }
  p.glow(0, 0, R * 0.9, E[4], 0.4 * hot);
  for (let i = 0; i < 12; i++) {                                                          // 불티 (끝은 연두 한 점)
    const r = rng(o.seed, i + 40), a = r.range(0, TAU), d = ease.outQuad(k) * R * r.range(0.8, 1.25);
    px(p, Math.cos(a) * d, Math.sin(a) * d, i % 4 === 0 ? L[5] : E[4], 1 - k);
  }
  const fa = 1 - clamp((k - 0.7) / 0.3);                                                  // 꽂힌 화살 (위에서 본 깃 십자, 불 위에 남음)
  for (let s = -2; s <= 2; s++) { px(p, s, 0, Math.abs(s) > 1 ? L[4] : W[3], fa); px(p, 0, s, Math.abs(s) > 1 ? L[4] : W[3], fa); }
}
