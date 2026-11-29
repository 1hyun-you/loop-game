// 회귀의 들판 — 드루이드 포자 버섯(연성 가시 덩굴 + 화염구, 0.80 가안): 적 무리 발밑에서 큰 버섯 갓이 순식간에 부풀다(0.25초) '펑' — 갓 조각과 포자 구름이 퍼지고 곧 사라짐 (Claude, 회차 110)
// 불 사용 금지(숲의 수호자) → 빛·불꽃 없이 포자 구름 / 갓 = 갈색 바탕 크림 점(붉은 갓 금지) / 원점 = 버섯 자리, 반경 R칸(게임 45 ≈ 36칸)
// cap = 0이면 갓 그리기 생략(GPT 포자 버섯 48칸 그림을 쓸 때, 펑 구간만)
import { fit, clamp, ease, rng, TAU } from "../../core/index.js";
import { BR, PL, MN, SOIL, px } from "./dru-pal.js";
export const meta = {
  name: "Druid spore mushroom", desc: "A big mushroom cap swells up out of the ground and pops into a spreading cloud of spores and cap bits.",
  tags: ["game", "explosion"], size: [104, 96], origin: [52, 56], duration: 0.7, loop: false, fps: 30, bg: "ground",
  options: { R: 36, cap: 1, seed: 97 },
};
export function draw(p, t, o) {
  const B = fit(BR, 7), Y = fit(PL, 6), M = fit(MN, 5), S = fit(SOIL, 6), R = o.R, T0 = 0.25;
  if (t < T0) { const g = ease.outBack(t / T0), cr = 4 + 10 * g, h = cr * 0.75, wob = Math.sin(t * 60) * 0.5 * g;
    for (let x = -cr * 1.3; x <= cr * 1.3; x++) px(p, x, 1, S[1], 0.7);   // 들린 흙
    if (!o.cap) return;
    for (let x = -2; x <= 2; x++) for (let y = 0; y > -h * 0.6; y--) px(p, x, y, x < 0 ? M[3] : M[2]);   // 대
    const by = -h * 0.55; for (let y = -h; y <= 0; y += 0.5) for (let x = -cr - 1; x <= cr + 1; x += 0.5) { const e = Math.hypot(x / (cr + wob), y / h); if (e > 1) continue;   // 갓 (반구)
      px(p, x, by + y, e > 0.85 || y > -1 ? B[2] : x + y < -cr * 0.4 ? B[5] : B[4]); }
    for (const [sx, sy] of [[-0.4, -0.9], [0.3, -1.1], [0.55, -0.65], [-0.1, -0.6]]) px(p, sx * cr, by + sy * h * 0.7, M[3]);   // 크림 점
    return; }
  const k = (t - T0) / (meta.duration - T0), e = ease.outCubic(clamp(k / 0.6)), al = 1 - clamp((k - 0.35) / 0.65);
  for (let i = 0; i < 16; i++) { const g = rng(o.seed, i), a = (i / 16) * TAU + g.range(-0.2, 0.2), d = R * e * g.range(0.35, 0.95);   // 포자 구름 뭉치
    p.disc(Math.cos(a) * d, Math.sin(a) * d * 0.75 - 4, R * 0.22 * (0.6 + e * 0.5), i % 3 ? S[5] : Y[1], dd => 0.5 * al * (1 - dd * dd)); }
  p.disc(0, -4, R * 0.45 * e, S[5], dd => 0.4 * al * (1 - dd));
  for (let i = 0; i < 30; i++) { const g = rng(o.seed, i + 40), a = g.range(0, TAU), d = R * e * g.range(0.2, 1.1);   // 포자 점 (노랑 작게)
    px(p, Math.cos(a) * d, Math.sin(a) * d * 0.75 - 4 - k * 6, i % 4 ? Y[2] : Y[4], al); }
  if (o.cap) for (let i = 0; i < 8; i++) { const g = rng(o.seed, i + 90), a = g.range(0, TAU), d = 4 + k * g.range(16, 30), z = Math.sin(Math.PI * clamp(k * 1.3)) * g.range(8, 16);   // 갓 조각
    if (k * 1.3 >= 1) break; px(p, Math.cos(a) * d, Math.sin(a) * d * 0.6 - z, B[4], 1 - k); px(p, Math.cos(a) * d + 1, Math.sin(a) * d * 0.6 - z, B[2], 1 - k); }
}
