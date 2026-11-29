// 회귀의 들판 — 궁수 연성 매 할퀴기(0.25초): 매 발톱 2개가 갈고리처럼 휘어 긁고 지나간 자국 + 떨어지는 깃 1개 (Claude, 회차 110 C2)
// 규칙: 매가 가까이 온 적에게 날아가 할퀴고 돌아옴 — 드루이드 늑대 발톱 3줄(평행 직선)은 빌려 쓰지 않음: 2줄·안쪽으로 휜 갈고리
// 원점 = 맞은 적, +x = 매가 날아온 방향(rot) / 옛 3줄 할퀸 자국 대체
import { clamp, ease } from "../../core/index.js";
import { cols, px } from "./arc-pal.js";
export const meta = {
  name: "Archer hawk talons", desc: "Two hooked talon marks curl across the enemy and a single feather drifts away.",
  tags: ["game", "slash", "hit"], size: [40, 40], origin: [20, 20], duration: 0.25, loop: false, fps: 30, bg: "ground",
  options: {},
};
export function draw(p, t, o) {
  const S = cols(), L = S.LG, A = S.AW, W = S.WD, k = clamp(t / meta.duration), h = ease.outExpo(clamp(k / 0.3)), a = k < 0.5 ? 1 : 1 - (k - 0.5) / 0.5;
  for (const s of [-1, 1]) {
    for (let u = 0; u <= h; u += 0.04) {                                                  // 갈고리: 바깥에서 들어와 끝이 안쪽으로 말림
      const ang = 2.6 - u * 2.2, R = 10 - u * 3, x = Math.cos(ang) * R * -1 + 2, y = Math.sin(ang) * R * s * 0.9 + s * 2;
      px(p, x, y, u > 0.8 ? A[4] : L[5], a); if (u < 0.7) px(p, x, y + s * 0.8, W[2], a * 0.5);
    }
  }
  const fx = -4 - k * 10, fy = -8 + k * 6 + Math.sin(k * 10) * 2;                         // 깃 1개
  for (let d = -2; d <= 2; d++) px(p, fx + d * 0.6, fy + d * 0.5, d < 0 ? W[5] : W[3], a);
}
