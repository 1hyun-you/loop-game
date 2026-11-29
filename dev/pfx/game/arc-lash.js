// 회귀의 들판 — 궁수 연성 가시줄 화살 덩굴 튀어 나감(0.3초): 꽂힌 적에서 곁의 적까지 가시 덩굴 한 가닥이 휘어지며 뻗음 (Claude, 회차 110 C2)
// 원점 = 꽂힌 적, +x 방향 len칸(게임에서 rot·sx로 곁의 적까지 맞춤) / 끝에 닿으면 그 적에 arc-wrap
import { clamp, ease } from "../../core/index.js";
import { cols, px } from "./arc-pal.js";
export const meta = {
  name: "Archer thorn lash", desc: "A single thorny vine whips out in a curve from the struck enemy to a neighbor.",
  tags: ["game", "line"], size: [64, 32], origin: [4, 16], duration: 0.3, loop: false, fps: 30, bg: "ground",
  options: { len: 48 },
};
export function draw(p, t, o) {
  const S = cols(), L = S.LG, W = S.WD, k = clamp(t / meta.duration), head = ease.outCubic(clamp(k / 0.5)) * o.len, a = k < 0.6 ? 1 : (1 - k) / 0.4;
  for (let x = 0; x <= head; x += 0.5) {
    const u = x / o.len, y = Math.sin(u * Math.PI) * -6 + Math.sin(u * 12 - k * 10) * 1.2 * (1 - u);
    px(p, x, y, W[4], a); px(p, x, y + 0.7, W[2], a * 0.6);
    if (Math.floor(x) % 5 === 0 && x > 2) px(p, x, y - 1.5, L[5], a);                       // 가시
  }
}
