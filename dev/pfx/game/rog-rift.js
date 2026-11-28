// 회귀의 들판 — 도적 그림자 균열(0.78, 바닥 층 루프): 땅에 그어진 검은 틈, 안에서 그림자 연기·청록 불씨가 솟음 (Claude, 회차 108)
// 길이 128칸 가로(+x), 가운데가 원점, 게임에서 각도·길이(sx)·남은 시간(life)을 정함
import { fit, clamp, rng, TAU } from "../../core/index.js";
import { SH, SV, TL, px } from "./rog-pal.js";
export const meta = {
  name: "Rogue rift", desc: "A jagged black crack in the ground; shadow wisps and teal motes seep up out of it.",
  tags: ["game", "ground", "loop"], size: [140, 44], origin: [70, 24], duration: 0.8, loop: true, fps: 20, bg: "ground",
  options: { len: 128, seed: 11 },
};
export function draw(p, t, o) {
  const K = fit(SH, 7), T = fit(TL, 5), L = o.len / 2, ph = t / meta.duration;
  // 틈의 모양: 들쭉날쭉한 폭 (씨앗 고정)
  for (let x = -L; x <= L; x++) {
    const u = (x + L) / (2 * L), r = rng(o.seed, x + 999), env = Math.sin(Math.PI * u);
    const yc = Math.sin(x * 0.21) * 1.2 + Math.sin(x * 0.07 + 1) * 1.6, w = env * (2.2 + r.range(0, 1.6)) + 0.4;
    for (let s = -w - 1; s <= w + 1; s += 0.5) {
      const e = Math.abs(s) / w;
      if (e > 1) { px(p, x, yc + s, K[4], 0.55 * env); continue; }   // 틈 테두리 (갈라진 흙 밝은 면)
      const glow = e < 0.35 && Math.sin(x * 0.4 - ph * TAU * 2) > 0.88;
      px(p, x, yc + s, glow ? T[1] : e < 0.6 ? K[0] : K[1], 1);
    }
  }
  // 솟는 그림자 연기 (위로 흐르며 옅어짐)
  for (let i = 0; i < 14; i++) {
    const r = rng(o.seed, i), x0 = r.range(-L * 0.85, L * 0.85), off = r.next(), k = (ph + off) % 1, h = r.range(10, 18);
    const x = x0 + Math.sin(k * 5 + i) * 2, y = -k * h, rad = 2.6 * (1 - k) + 0.6;
    p.disc(x, y, rad, K[3], 0.45 * (1 - k));
  }
  // 청록 불씨 (작게, 포인트색)
  for (let i = 0; i < 6; i++) {
    const r = rng(o.seed, i + 50), x0 = r.range(-L * 0.7, L * 0.7), k = (ph * 1.3 + r.next()) % 1;
    px(p, x0, -k * 14, k < 0.5 ? T[3] : T[2], 1 - k);
  }
}
