// 회귀의 들판 — 궁수 연성 가시줄 화살 묶임(0.55초, 적을 따라감): 갈색 덩굴이 적 발밑을 한 점에서 감아 돌며 조이고, 연두 가시가 돋음 (Claude, 회차 110 C2)
// 규칙: 꽂히면 화살에 감아 둔 덩굴이 풀려 그 적과 곁의 최대 2마리 다리를 휘감아 묶음(0.5초) — 땅에서 솟는 덩굴 아님(드루이드와 구분), 덩굴은 갈색 위주
// 원점 = 적 중심, r = 적 반지름(칸) / 옛 임시 덩굴(F60 vines) 대체 가안
import { clamp, ease, TAU } from "../../core/index.js";
import { cols, px } from "./arc-pal.js";
export const meta = {
  name: "Archer thorn wrap", desc: "A brown vine coils around the enemy's legs from one point and cinches tight, sprouting lime thorns.",
  tags: ["game", "status", "root"], size: [64, 56], origin: [32, 24], duration: 0.55, loop: false, fps: 30, bg: "ground",
  options: { r: 14 },
};
export function draw(p, t, o) {
  const S = cols(), L = S.LG, W = S.WD, k = clamp(t / meta.duration), wind = ease.outCubic(clamp(k / 0.35)), tight = 1 - 0.18 * ease.outBack(clamp((k - 0.3) / 0.3));
  const a = k < 0.8 ? 1 : (1 - k) / 0.2, R = (o.r + 3) * tight, cy = o.r * 0.55;
  const end = wind * TAU * 1.6;
  for (let u = 0; u <= end; u += 0.05) {                                                   // 발밑 타원을 1.6바퀴 감음 (위에서 본 다리 높이)
    const rr = R * (1 - u / (TAU * 1.6) * 0.25), x = Math.cos(u + 2) * rr, y = cy + Math.sin(u + 2) * rr * 0.45, front = Math.sin(u + 2) > 0;
    px(p, x, y, front ? W[4] : W[2], a * (front ? 0.95 : 0.6));
    if (front) px(p, x, y + 1, W[1], a * 0.5);
    if (Math.floor(u * 3) % 4 === 0 && u > 0.3) { const nx = Math.cos(u + 2), ny = Math.sin(u + 2) * 0.45; px(p, x + nx * 1.5, y + ny * 1.5 - 0.5, L[5], a * clamp((k - 0.15) / 0.2)); }   // 가시
  }
}
