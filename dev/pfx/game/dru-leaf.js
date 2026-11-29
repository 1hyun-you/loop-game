// 회귀의 들판 — 드루이드 칼잎(연성 가시 덩굴 + 단검, 0.80 가안, 루프·날아감): 날 선 잎 한 장이 팽그르르 돌며 흩날리듯 날아감, 뒤에 옅은 잎 잔상 (Claude, 회차 110)
// 늑대 = 가늘고 빠른 초록 잎, 곰 = 넓은 갈색 잎 / 원점 = 잎 가운데, 진행 방향 +x(게임 rot·vx·vy), 맞은 자리는 dru-leafcut
import { fit, TAU } from "../../core/index.js";
import { LF, BR, PL, px, leaf } from "./dru-pal.js";
export const meta = {
  name: "Druid blade leaf", desc: "A sharp-edged leaf spins and flutters forward, leaving a faint trail of leaf afterimages.",
  tags: ["game", "projectile", "loop"], size: [40, 24], origin: [26, 12], duration: 0.2, loop: true, fps: 40, bg: "ground",
  options: { bear: 0 },
};
export function draw(p, t, o) {
  const G = fit(LF, 7), B = fit(BR, 7), Y = fit(PL, 6), bear = !!o.bear, ph = (t / meta.duration) * TAU, C = bear ? [B[2], B[4], B[6]] : [G[3], G[5], G[6]];
  const L = bear ? 5.5 : 5, W = bear ? 2.6 : 1.6;
  for (let k = 3; k >= 1; k--) { const a = ph - k * 0.7; leaf(p, -k * 5, Math.sin(ph * 2 - k) * 1, a, L * (1 - k * 0.15), W * (1 - k * 0.2), C, 0.18 * (4 - k)); }   // 잔상
  const a = ph, sq = 0.45 + 0.55 * Math.abs(Math.cos(ph * 2));   // 회전 + 뒤집힘(납작해짐)
  leaf(p, 0, Math.sin(ph * 2) * 1, a, L, W * sq, C);
  px(p, Math.cos(a) * L, Math.sin(a) * L + Math.sin(ph * 2), Y[4]);   // 날 끝 반짝
}
