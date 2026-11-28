// 회귀의 들판 — 도적 치명타 반짝임(0.78): 칼끝에 맺히는 작은 은빛 네 갈래 별 + 청록 심 (Claude, 회차 108)
// '가벼운 동작은 가벼운 효과' — 화면을 덮지 않는 작은 크기
import { fit, clamp, ease } from "../../core/index.js";
import { SV, TL, px } from "./rog-pal.js";
export const meta = {
  name: "Rogue glint", desc: "A small four-point silver star with a teal heart flashes and shrinks.",
  tags: ["game", "crit", "hit"], size: [36, 36], origin: [18, 18], duration: 0.32, loop: false, fps: 30, bg: "ground",
  options: { arm: 11 },
};
export function draw(p, t, o) {
  const S = fit(SV, 7), T = fit(TL, 5), k = t / meta.duration, A = o.arm * (k < 0.2 ? ease.outBack(k / 0.2) : 1 - ease.inQuad((k - 0.2) / 0.8));
  if (A < 0.5) return;
  const d = A * 0.45;
  for (const [ux, uy, L] of [[1, 0, A], [-1, 0, A], [0, 1, A * 0.8], [0, -1, A * 0.8], [0.7, 0.7, d], [-0.7, -0.7, d], [0.7, -0.7, d], [-0.7, 0.7, d]])
    for (let i = 1; i <= L; i++) { const e = i / L; px(p, ux * i, uy * i, e < 0.35 ? S[6] : e < 0.7 ? S[4] : S[2], L === d ? 0.7 : 1); }
  px(p, 0, 0, T[4]); px(p, 1, 0, T[2]); px(p, -1, 0, T[2]); px(p, 0, 1, T[2]); px(p, 0, -1, T[2]);
  p.glow(0, 0, A * 0.7, T[2], 0.35 * (1 - k));
}
