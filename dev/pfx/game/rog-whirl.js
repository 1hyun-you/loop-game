// 회귀의 들판 — 대역 통나무 회전 반격(0.78): 위에서 본 통나무가 한 바퀴 돌며 그린 은빛 원 궤적 + 튀는 나무 가시 파편 (Claude, 회차 108)
// 광전사 회오리 베기(spin-slash)와 모양 구분: 칼날 고리가 아니라 가는 궤적 1줄 + 갈색 나뭇조각
import { fit, clamp, ease, rng, TAU } from "../../core/index.js";
import { SV, TL, px } from "./rog-pal.js";
export const meta = {
  name: "Rogue log whirl", desc: "Seen from above, the decoy log spins once: a thin silver circular trail chases around it while wooden splinters fly off.",
  tags: ["game", "spin"], size: [100, 100], origin: [50, 50], duration: 0.4, loop: false, fps: 30, bg: "ground",
  options: { radius: 44, seed: 19 },
};
const WOOD = ["#3e2a16", "#7a5530", "#a8804e"];
export function draw(p, t, o) {
  const S = fit(SV, 7), T = fit(TL, 5), W = fit(WOOD, 3), R = o.radius, head = ease.outCubic(clamp(t / 0.25)) * TAU, fade = clamp((t - 0.22) / 0.18);
  for (let a = Math.max(0, head - TAU * 0.7); a <= head; a += 0.6 / R) {
    const k = (head - a) / (TAU * 0.7), x = Math.cos(a) * R, y = Math.sin(a) * R;
    px(p, x, y, k < 0.15 ? S[6] : k < 0.5 ? S[4] : S[2], (1 - k) * (1 - fade));
    if (k < 0.3) px(p, Math.cos(a) * (R - 1), Math.sin(a) * (R - 1), S[3], (1 - k) * (1 - fade) * 0.8);
  }
  if (t < 0.25) { const x = Math.cos(head) * R, y = Math.sin(head) * R; p.glow(x, y, 4, T[2], 0.4); }
  for (let i = 0; i < 10; i++) {
    const r = rng(o.seed, i), a = r.range(0, TAU), k = clamp((t - r.range(0, 0.15)) / 0.25); if (k <= 0 || k >= 1) continue;
    const d = R * (0.3 + 0.8 * ease.outCubic(k)), x = Math.cos(a) * d, y = Math.sin(a) * d;
    px(p, x, y, W[i % 3], 1 - k); px(p, x + Math.cos(a), y + Math.sin(a), W[1], 1 - k);
  }
}
