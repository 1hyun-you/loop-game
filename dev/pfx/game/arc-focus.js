// 회귀의 들판 — 궁수 집중(루프, 바닥 층, 궁수를 따라감): 발밑 바깥에서 안쪽을 가리키는 깃 모양 표식 (Claude, 회차 110 C2)
// 규칙 '움직이면 느리게, 멈추면 빠르게'를 화면에 표시: level 1 = 앞뒤 2개, 2 = 4방향, 3 = 4방향 + 사이 4개 + 흰빛 끝 + 맥동
// 고리 대신 끊긴 표식(같은 고리 반복 금지), 궁수를 가리지 않게 몸 반지름 바깥(r) / 움직이면 게임에서 바로 끔
import { TAU } from "../../core/index.js";
import { cols, px } from "./arc-pal.js";
export const meta = {
  name: "Archer focus", desc: "Feather-shaped marks around the feet pointing inward; more and brighter marks the longer the archer stands still.",
  tags: ["game", "ground", "loop", "status"], size: [72, 72], origin: [36, 36], duration: 0.6, loop: true, fps: 30, bg: "ground",
  options: { level: 1, r: 24 },
};
export function draw(p, t, o) {
  const S = cols(), L = S.LG, A = S.AW, W = S.WD, lv = o.level, ph = Math.sin((t / meta.duration) * TAU);
  const n = lv >= 3 ? 8 : lv >= 2 ? 4 : 2, R = o.r - (lv >= 3 ? ph * 1.2 : 0);
  for (let i = 0; i < n; i++) {
    const a = (lv === 1 ? Math.PI / 2 : 0) + i * TAU / n, big = i % (n / (lv >= 2 ? 4 : 2)) === 0, len = big ? 6 : 4;
    const ux = Math.cos(a), uy = Math.sin(a), nx = -uy, ny = ux;
    for (let d = 0; d < len; d += 0.5) {                                                 // 깃 줄기 (바깥 → 안쪽 촉)
      const x = ux * (R + d), y = uy * (R + d), e = d / len;
      px(p, x, y, e < 0.25 ? (lv >= 3 ? A[3] : L[6]) : L[4], 0.85);
      if (d > 1.5) { const w = (d - 1.5) * 0.5; px(p, x + nx * w, y + ny * w, L[3], 0.7); px(p, x - nx * w, y - ny * w, L[3], 0.7); }   // 깃 갈래
    }
    px(p, ux * (R + len + 0.5), uy * (R + len + 0.5), W[3], 0.6);
  }
  if (lv >= 3) p.glow(0, 0, o.r * 0.9, L[4], 0.08 + 0.05 * ph);
}
