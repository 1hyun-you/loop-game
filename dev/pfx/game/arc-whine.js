// 회귀의 들판 — 궁수 연성 우는살 비행(루프, vx·vy로 날아감): 화살 뒤로 꺾쇠 모양 소리 자국 3개가 번갈아 깜빡이며 남음 (Claude, 회차 110 C2)
// 규칙: 날카로운 소리를 내며 멀리 날아감 — 소리를 ‹ 모양 꺾쇠로(고리 아님), 촉 쪽 우는살 통(갈색 둥근 마디) / 원점 = 촉 끝, +x 방향
import { cols, px, arrowTop } from "./arc-pal.js";
export const meta = {
  name: "Archer whistling arrow", desc: "A whistling arrow with a bulb near its head trails three flickering chevrons of sound.",
  tags: ["game", "projectile", "loop"], size: [64, 28], origin: [56, 14], duration: 0.12, loop: true, fps: 40, bg: "ground",
  options: { len: 10 },
};
export function draw(p, t, o) {
  const S = cols(), L = S.LG, A = S.AW, W = S.WD, ph = Math.floor((t / meta.duration) * 3);
  for (let i = 0; i < 3; i++) {
    const x0 = -o.len - 6 - i * 10, a = (i === ph ? 0.95 : 0.45) * (1 - i * 0.2), h = 4 + i * 1.5;
    for (let s = -h; s <= h; s += 0.5) px(p, x0 + Math.abs(s) * 0.9, s, Math.abs(s) < 1.5 ? A[3] : L[5], a);
  }
  arrowTop(p, 0, 0, 1, 0, o.len, S);
  p.disc(-3, 0, 1.6, W[4]); px(p, -3, -1, W[6]);                                           // 우는살 통
}
