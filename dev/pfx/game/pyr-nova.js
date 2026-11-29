// 회귀의 들판 — 기본 궁극기 화염 해방 (화면 절반): 몸 중심 황금 섬광 → 불꽃 혀가 늘어선 불의 벽이 사방으로 밀려 나가고, 지나간 자리는 그을음과 잔불 (Claude, 회차 110 C1)
// 앞 0.25초 모으기는 pyr-gather / 고리 선이 아니라 '서 있는 불꽃 벽'이 밀려남(뜨거운 숨의 투명 열기 고리와 구분)
// 원점 = 화염술사, radius 100칸 기준 — s = 게임 반경(화면 너비 × 0.5) ÷ 100
import { clamp, ease, rng, TAU, fit } from "../../core/index.js";
import { noiseFor, flameTongue, ember, soft } from "../fire/_lib.js";
import { HOT, EMB, SCORCH, px } from "./pyr-pal.js";
export const meta = {
  name: "Pyro release", desc: "A golden flash bursts from the caster, then a wall of standing flame tongues sweeps outward in every direction, leaving scorched ground and small fires that gutter out.",
  tags: ["game", "fire", "explosion", "ultimate"], size: [240, 250], origin: [120, 130], duration: 0.85, loop: false, fps: 30, bg: "ground",
  options: { radius: 100, seed: 71 },
};
const NL = noiseFor(0);
export function draw(p, t, o) {
  const H = HOT(), E = EMB(), SC = fit(SCORCH, 4), R = o.radius, N = (r, s = 0, off = 0) => NL(t, r, s, off);
  const k = ease.outCubic(clamp(t / 0.45)), F = R * (0.08 + 0.92 * k), wall = 1 - clamp((t - 0.35) / 0.25), gone = clamp((t - 0.6) / 0.25);
  // 지나간 자리: 그을음 + 옅은 불빛 (안쪽부터 사라짐)
  for (let i = 0; i < 70; i++) { const r = rng(o.seed, i), a = r.range(0, TAU), d = R * Math.sqrt(r.next()) * 0.95; if (d > F) continue;
    soft(p, Math.cos(a) * d, Math.sin(a) * d, r.range(5, 9), i % 3 ? SC[1] : H[6], (i % 3 ? 0.22 : 0.16) * (1 - gone)); }
  // 잔불: 작은 불꽃 혀
  for (let i = 0; i < 16; i++) { const r = rng(o.seed, 200 + i), a = r.range(0, TAU), d = R * r.range(0.2, 0.85); if (d > F) continue;
    const life = 1 - clamp((t - 0.3 - r.range(0, 0.3)) / 0.25); if (life > 0) flameTongue(p, Math.cos(a) * d, Math.sin(a) * d, 7 * life, 2, 0, N, 50 + i, H); }
  // 불의 벽: 둘레에 선 불꽃 혀 (뒤쪽부터)
  if (wall > 0) {
    const n = 68, T = [];
    for (let i = 0; i < n; i++) { const a = i * TAU / n + rng(o.seed, 300 + i).range(-0.05, 0.05); T.push({ x: Math.cos(a) * F, y: Math.sin(a) * F, i }); }
    T.sort((a, b) => a.y - b.y);
    const B = 12 * wall; for (let y = -F; y <= F; y++) for (let x = -F; x <= F; x++) { const d = Math.hypot(x, y), e = (F - d) / B; if (e < 0 || e > 1) continue; px(p, x, y, e < 0.3 ? H[3] : e < 0.6 ? H[5] : H[6], (1 - e) * 0.7 * wall); }
    for (const q of T) flameTongue(p, q.x, q.y, (16 + 18 * (1 - k)) * wall * (0.75 + 0.35 * N(6, q.i)), 6.5 * (0.5 + 0.5 * wall), N(2, q.i) * 3, N, q.i, H, undefined, 0.7, 1.4);
    p.glowRing(0, 0, F, 16, H[3], 0.35 * wall);
  }
  if (t < 0.12) { soft(p, 0, 0, R * (0.15 + t * 2), H[1], 0.85 * (1 - t / 0.12)); p.glow(0, 0, R * 0.9, H[1], 0.8 * (1 - t / 0.12)); }
  for (let i = 0; i < 30; i++) { const r = rng(o.seed, 400 + i), a = r.range(0, TAU), kk = clamp((t - r.range(0, 0.3)) / 0.45); if (kk <= 0 || kk >= 1) continue;
    const d = Math.min(F, R * r.range(0.2, 1)) - 4; ember(p, Math.cos(a) * d, Math.sin(a) * d - kk * 14, 1 - kk, i % 4 ? 1 : 2, E, i + t * 30); }
}
