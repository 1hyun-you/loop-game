// 회귀의 들판 — 연성 불넝쿨 (화염구 + 가시 덩굴) (1.2초): 발밑 균열에서 불꽃 넝쿨 두 가닥이 솟아 다리부터 몸통까지 나선으로 감아 오르고, 0.25초마다 죄며 번쩍, 끝나면 재로 바스러짐 (Claude, 회차 110 C1)
// 기둥 모양 아님(감아 오르는 줄기 + 불꽃 봉오리) / 원점 = 적 중심, 적 반경 12 기준 — s = 적 반경 ÷ 12, 적을 따라감
import { clamp, ease, rng, fit } from "../../core/index.js";
import { noiseFor, flameTongue, ember, soft } from "../fire/_lib.js";
import { HOT, EMB, ASH, SCORCH, px } from "./pyr-pal.js";
export const meta = {
  name: "Pyro fire vine", desc: "Two vines of fire burst from glowing cracks at the enemy's feet and coil up its body in a spiral, squeezing tight with a flash every quarter second, then crumble to ash.",
  tags: ["game", "fire", "bind"], size: [56, 72], origin: [28, 38], duration: 1.2, loop: false, fps: 24, bg: "ground",
  options: { seed: 79 },
};
const NL = noiseFor(0);
export function draw(p, t, o) {
  const H = HOT(), E = EMB(), A = fit(ASH, 5), SC = fit(SCORCH, 4), N = (r, s = 0, off = 0) => NL(t, r, s, off), r0 = 12;
  const grow = ease.outCubic(clamp(t / 0.35)), burn = clamp((t - 1.0) / 0.2), sq = Math.max(0, Math.cos(((t - 0.35) % 0.25) / 0.25 * Math.PI * 2)) * (t > 0.35 && t < 1 ? 1 : 0);   // 죄는 맥박
  const foot = r0 * 0.95, top = -r0 * 1.3, rr = (r0 + 2) * (1 - 0.12 * sq);
  for (let i = 0; i < 4; i++) { const r = rng(o.seed, i), a = r.range(0, 6.28), L = r.range(5, 10) * clamp(t / 0.1);   // 발밑 균열
    for (let d = 3; d < L; d += 0.5) px(p, Math.cos(a) * d, foot + Math.sin(a) * d * 0.45, burn > 0 ? SC[2] : H[4], 0.8 * (1 - burn)); }
  // 넝쿨 두 가닥: 뒤쪽(sin < 0) 먼저 어둡게, 앞쪽 나중에 밝게
  const pts = [];
  for (let s = 0; s < 2; s++) for (let u = 0; u <= grow; u += 0.004) { const a = u * 13 + s * Math.PI, y = foot + (top - foot) * u + Math.sin(a) * rr * 0.42, x = Math.cos(a) * rr * (1 - u * 0.25); pts.push([x, y, Math.sin(a) > 0, u, s]); }
  for (const front of [false, true]) for (const [x, y, f, u] of pts) { if (f !== front) continue;
    const c = burn > 0 ? (burn > 0.5 ? A[2] : A[4]) : !front ? H[6] : sq > 0.6 ? H[1] : u > grow - 0.06 ? H[2] : H[4];
    const fa = (front ? 1 : 0.45) * (1 - burn * burn); px(p, x, y, c, fa); px(p, x, y + 0.8, burn > 0 ? A[1] : front ? H[5] : H[7], fa); }
  // 불꽃 봉오리: 앞쪽 줄기 마디마다 작은 불꽃
  if (burn < 1) for (let j = 0; j < 7; j++) { const u = (j + 0.5) / 7; if (u > grow) break; const s = j % 2, a = u * 13 + s * Math.PI; if (Math.sin(a) <= 0) continue;
    const x = Math.cos(a) * rr * (1 - u * 0.25), y = foot + (top - foot) * u + Math.sin(a) * rr * 0.42; flameTongue(p, x, y, (4 + 2 * sq) * (1 - burn), 1.4, N(3, j), N, 10 + j, H); }
  if (sq > 0.5) p.glow(0, 0, 16, H[2], 0.3 * sq); else p.glow(0, foot, 10, H[3], 0.2 * (1 - burn));
  if (burn > 0) for (let i = 0; i < 10; i++) { const r = rng(o.seed, 30 + i), x = r.range(-rr, rr), y = r.range(top, foot);
    soft(p, x, y - burn * 5, 1.5 + burn * 2, A[3], 0.4 * (1 - burn)); ember(p, x, y - burn * 10, 1 - burn, 1, E, i + t * 30); }
}
