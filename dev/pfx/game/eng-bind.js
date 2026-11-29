// 회귀의 들판 — 엔지니어 연성 철조망 묶임 (Claude, 회차 110 C3): 적 발치를 감는 가시철사, 묶임 0.5초 + 끝 0.15초 (적 따라가기)
// 철사가 발치 둘레를 두 바퀴 반 감으며 조여짐(가시 돌기·구리 반짝) → 묶임이 끝나면 철사가 끊어져 조각이 떨어지며 사라짐
// DESIGN 9장 '붙잡는 효과는 적 몸을 감는 모션' / 드루이드 덩굴(초록)과 구분 = 철회색 가시철사
import { clamp, ease, rng, TAU } from "../../core/index.js";
import { pal, px } from "./eng-pal.js";
export const meta = {
  name: "Engineer barbed bind", desc: "Barbed wire whips around a target's feet two and a half times and cinches tight, then snaps and falls away in pieces.",
  tags: ["game", "status"], size: [64, 56], origin: [32, 28], duration: 0.65, loop: false, fps: 30, bg: "ground",
  options: { radius: 10, seed: 20 },
};
export function draw(p, t, o) {
  const P = pal(), R = o.radius + 3, wrap = ease.outCubic(clamp(t / 0.12)) * 2.5 * TAU, cinch = 1 - 0.18 * ease.outCubic(clamp((t - 0.08) / 0.12));
  const snap = clamp((t - 0.5) / 0.15), yc = o.radius * 0.45;
  for (let a = 0; a <= wrap; a += 0.05) { const turn = a / TAU, rr = R * cinch * (1 - turn * 0.06), x = Math.cos(a) * rr, y = yc + Math.sin(a) * rr * 0.45 - turn * 2.2;
    if (snap > 0) { const r = rng(o.seed, Math.floor(a / 0.9)); const dx = Math.cos(r.range(0, TAU)) * snap * 6, dy = snap * snap * 8; px(p, x + dx, y + dy, P.F[4], 1 - snap); continue; }
    const front = Math.sin(a) > 0; px(p, x, y, front ? P.F[5] : P.F[2], front ? 1 : 0.7);
    if (Math.floor(a / 0.7) !== Math.floor((a - 0.05) / 0.7)) { px(p, x, y - 1.5, front ? P.F[4] : P.F[2]); if (front && (a * 7) % 5 < 1) px(p, x + 1, y, P.C[5]); } }   // 가시 돌기·구리 반짝
}
