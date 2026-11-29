// 회귀의 들판 — 궁수 연성 사냥칼 맞음(0.45초): 적 몸에 짧은 상처 선이 그어지고, 칼이 발밑 바닥에 꽂혔다 흐려짐 (Claude, 회차 110 C2)
// 규칙: 칼이 회전하며 날아가 상처 선을 남기고 바닥에 꽂혔다 사라짐 / 원점 = 적 중심, +x = 칼이 날아온 방향(rot), 꽂힌 칼은 아래(+y) dy칸
import { clamp, ease } from "../../core/index.js";
import { cols, px } from "./arc-pal.js";
export const meta = {
  name: "Archer knife cut", desc: "A short cut line opens across the enemy, and the knife stands stuck in the ground below before fading.",
  tags: ["game", "slash", "hit"], size: [40, 48], origin: [20, 18], duration: 0.45, loop: false, fps: 30, bg: "ground",
  options: { dy: 12 },
};
export function draw(p, t, o) {
  const S = cols(), L = S.LG, A = S.AW, W = S.WD, k = clamp(t / meta.duration);
  const h = ease.outExpo(clamp(k / 0.15)), ca = k < 0.4 ? 1 : 1 - (k - 0.4) / 0.6;
  for (let i = -8; i <= -8 + 16 * h; i += 0.5) { const e = Math.abs(i) / 8; px(p, i * 0.9, i * 0.45, e < 0.5 ? A[4] : L[5], ca); px(p, i * 0.9, i * 0.45 + 1, L[2], ca * 0.5); }   // 상처 선 (사선 1줄)
  if (k > 0.12) {                                                                          // 바닥에 꽂힌 칼 (위에서 본 짧은 날 + 손잡이 끝)
    const a = 1 - clamp((k - 0.6) / 0.4), y = o.dy;
    px(p, 0, y, W[4], a); px(p, 1, y, W[3], a); px(p, 0, y - 1, W[5], a); px(p, -1, y + 1, A[2], a); px(p, -2, y + 2, A[3], a * 0.8);
    if (k < 0.3) for (let i = 0; i < 4; i++) p.disc((i - 1.5) * 3, y + 2, 1.2, W[4], 0.5 * (1 - (k - 0.12) / 0.18));
  }
}
