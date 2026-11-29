// 회귀의 들판 — 드루이드 자연의 응답(인물 각성 B, 0.80 가안, 바닥 층): 땅에서 가시 싹이 파도처럼 줄지어 솟으며 바깥으로 번짐 (Claude, 회차 110)
// arc = 0 → 곰 원형(반경 R, 게임 150 ≈ 120칸), arc = 100 → 늑대 앞쪽 부채꼴(+x 방향, 길이 L 게임 200 ≈ 160칸) / 맞은 적 위는 dru-vine big
import { fit, clamp, ease, rng, TAU } from "../../core/index.js";
import { LF, BR, PL, SOIL, px, barb } from "./dru-pal.js";
export const meta = {
  name: "Druid nature's answer", desc: "Rows of thorn shoots pop out of the ground in a wave that rolls outward, as a ring or a forward fan.",
  tags: ["game", "ground", "burst"], size: [344, 344], origin: [172, 172], duration: 0.65, loop: false, fps: 30, bg: "ground",
  options: { R: 120, arc: 0, seed: 31 },
};
export function draw(p, t, o) {
  const G = fit(LF, 7), B = fit(BR, 7), Y = fit(PL, 6), S = fit(SOIL, 6), fan = o.arc > 0, half = (o.arc * Math.PI) / 360, R = o.R;
  const front = R * ease.outQuad(clamp(t / 0.35)), N = fan ? 90 : 130;
  for (let i = 0; i < N; i++) {
    const r = rng(o.seed, i), d = R * Math.sqrt(r.range(0.04, 1)), a = fan ? r.range(-half, half) : r.range(0, TAU);
    if (d > front) continue; const age = (front - d) / (R * 0.45), k = clamp(age), up = k < 0.35 ? ease.outBack(k / 0.35) : 1 - (k - 0.35) / 0.65 * 0.9;
    if (age > 1) continue; const x = Math.cos(a) * d, y = Math.sin(a) * d, h = r.range(9, 15) * up, bear = i % 4 === 0, C = bear ? B : G;
    for (let s = -2; s <= 2; s++) px(p, x + s, y + 1, S[1], 0.7 * (1 - k * 0.6));   // 갈라진 흙 자리
    for (let s = 0; s < h; s += 0.5) { const w = 1.8 * (1 - s / Math.max(1, h)); for (let q = -w; q <= w; q += 0.5) px(p, x + q, y - s, q < 0 ? C[6] : C[4], 1 - k * 0.5); }
    if (h > 4) barb(p, x, y - h * 0.5, i % 2 ? -0.6 : Math.PI + 0.6, 2, C[5], 1 - k * 0.5);
    if (k < 0.2 && up > 0.8) px(p, x, y - h - 0.5, Y[4], 1 - k * 4);
  }
  // 물결 앞머리: 들뜬 흙먼지 띠 (끊긴 점무늬로, 매끈한 고리 아님)
  for (let i = 0; i < (fan ? 40 : 70); i++) { const r = rng(o.seed, i + 500), a = fan ? r.range(-half, half) : r.range(0, TAU), d = front + r.range(-4, 3);
    if (t > 0.4) break; p.disc(Math.cos(a) * d, Math.sin(a) * d, r.range(1.5, 3), S[4], 0.35 * (1 - t / 0.4)); }
}
