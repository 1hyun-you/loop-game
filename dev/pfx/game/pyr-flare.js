// 회귀의 들판 — 연성 불꽃 정령 들이받기 (0.3초): 부딪힌 순간 불꽃이 바람개비처럼 휘돌며 '확' 번졌다 오그라듦 (Claude, 회차 110 C1)
// 휘어진 불꽃 6갈래가 돌며 퍼짐 — 폭렬 창의 곧은 불줄기·화염구 퍼프와 모양 구분 / 원점 = 부딪힌 자리, s = 1 (게임 번짐 반경 18 기준 약 20칸)
import { clamp, ease, rng, TAU } from "../../core/index.js";
import { noiseFor, flameBlade, solid } from "../fire/_lib.js";
import { HOT } from "./pyr-pal.js";
export const meta = {
  name: "Pyro sprite flare", desc: "On impact the fire spirit's flames flare out in a quick whirl: six curved licks spin outward like a pinwheel around a bright heart, then shrink back.",
  tags: ["game", "fire", "hit"], size: [64, 64], origin: [32, 32], duration: 0.3, loop: false, fps: 30, bg: "ground",
  options: { seed: 67 },
};
const NL = noiseFor(0);
export function draw(p, t, o) {
  const H = HOT(), N = (r, s = 0, off = 0) => NL(t, r, s, off), k = clamp(t / 0.3), g = Math.sin(Math.PI * Math.min(1, k * 1.25)), spin = ease.outCubic(k) * 1.6, a0 = rng(o.seed, 0).range(0, TAU);
  for (let i = 0; i < 6; i++) { const a = a0 + i * TAU / 6 + spin; flameBlade(p, Math.cos(a) * 3, Math.sin(a) * 3, Math.cos(a), Math.sin(a), 20 * g, 3.4 * g, 7 * g, N, i, H, undefined, 0.6, 1); }
  solid(p, 0, 0, 5 * (1 - k), H[2]); solid(p, -0.5, -0.5, 2.5 * (1 - k), H[0]); p.glow(0, 0, 18, H[2], 0.5 * (1 - k));
}
