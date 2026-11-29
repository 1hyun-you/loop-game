// 회귀의 들판 — 연성 X자 불칼금 (화염구 + 단검) 한 줄: 불꽃 칼날이 적 몸에 가는 금을 긋고, 그 금이 불붙어 작은 불꽃이 줄지어 섰다가 식은 자국으로 사라짐 (Claude, 회차 110 C1)
// 게임: 첫 줄 rot = a + 45°, 0.2초 뒤 둘째 줄 rot = a − 45° (엇갈려 X자) / len = 반길이(칸), s = (적 반경 + 7) ÷ 16
// 도적 은빛 칼자국(가늘고 차가움)·광전사 굵은 붉은 칼자국과 구분 — 금 위에 불꽃이 줄지어 섬
import { clamp, ease, rng } from "../../core/index.js";
import { noiseFor, flameTongue, ember } from "../fire/_lib.js";
import { HOT, EMB, px } from "./pyr-pal.js";
export const meta = {
  name: "Pyro fire cut", desc: "A flaming blade draws a thin cut across the target; the cut catches fire, a row of little flames stands up along it, then it cools to a dim ember line and fades.",
  tags: ["game", "fire", "slash", "hit"], size: [56, 44], origin: [28, 26], duration: 0.5, loop: false, fps: 30, bg: "ground",
  options: { len: 16, seed: 53 },
};
const NL = noiseFor(0);
export function draw(p, t, o) {
  const H = HOT(), E = EMB(), L = o.len, N = (r, s = 0, off = 0) => NL(t, r, s, off), open = ease.outExpo(clamp(t / 0.05)), cool = clamp((t - 0.12) / 0.3), end = clamp((t - 0.38) / 0.12);
  for (let x = -L; x <= -L + 2 * L * open; x += 0.5) { const u = (x + L) / (2 * L), w = Math.sin(Math.PI * u) * 1.1 + 0.3;
    for (let s = -w; s <= w; s += 0.5) px(p, x, s, t < 0.06 ? H[0] : cool < 0.4 ? (Math.abs(s) < 0.6 ? H[1] : H[3]) : cool < 0.8 ? H[4] : H[6], 1 - end); }
  if (t < 0.08) p.glowLine(-L, 0, -L + 2 * L * open, 0, 4, H[1], 0.5 * (1 - t / 0.08));
  const fl = Math.sin(Math.PI * clamp((t - 0.04) / 0.34));                // 금 위에 줄지어 선 불꽃
  if (fl > 0) for (let i = 0; i < 5; i++) { const x = -L * 0.75 + i * L * 0.375, h = (4 + 3 * Math.sin(Math.PI * (i + 0.5) / 5)) * fl * (0.8 + 0.3 * N(5, i)); flameTongue(p, x, 0, h, 1.6, N(3, i) * 1.5, N, 10 + i, H); }
  p.glowLine(-L, 0, L, 0, 5, H[3], 0.25 * fl);
  for (let i = 0; i < 6; i++) { const r = rng(o.seed, i), k = clamp((t - r.range(0.05, 0.25)) / 0.25); if (k <= 0 || k >= 1) continue;
    ember(p, r.range(-L, L), -3 - k * 12, 1 - k, 1, E, i + t * 30); }
}
