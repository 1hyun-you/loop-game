// 회귀의 들판 — 불꽃 한 송이 (루프): 작은 불꽃 혀 + 황금 속불 + 빛 (Claude, 회차 110 C1)
// 쓰는 곳: 인물 각성 A 불 거두기 — 몸 주위를 도는 불꽃(최대 5개)·죽은 적에서 돌아오는 불꽃(vx·vy) / 지팡이 끝 불꽃(무기 각성 = s 크게)
// 원점 = 불꽃 밑동 가운데
import { noiseFor, flameTongue, solid } from "../fire/_lib.js";
import { HOT } from "./pyr-pal.js";
export const meta = {
  name: "Pyro wisp", desc: "A single small flame: a flickering orange tongue round a golden heart, with its own soft light.",
  tags: ["game", "fire", "loop"], size: [20, 26], origin: [10, 18], duration: 0.6, loop: true, fps: 20, bg: "ground",
  options: { size: 1, seed: 7 },
};
const D = meta.duration, NL = noiseFor(D);
export function draw(p, t, o) {
  const H = HOT(), N = (r, s = 0, off = 0) => NL(t, r, s, off), k = o.size;
  solid(p, 0, 0, 2.6 * k, H[4]); flameTongue(p, 0, 1, (9 + 2 * N(5, 1)) * k, 3.2 * k, N(3, 2) * 2, N, 3, H);
  p.glow(0, -2, 7 * k, H[3], 0.35);
}
