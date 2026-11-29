// 회귀의 들판 — 궁수 무기 각성 A 속사 연발(루프 1.5초 동안, 궁수를 따라감): 빠르게 떨리는 은빛 시위 + 앞으로 쏟아지는 짧은 빛줄 (Claude, 회차 110 C2)
// 규칙: 5번째 발동마다 1.5초 초당 10발 — '시위를 빠르게 당기는 동작'을 시위 떨림(0.1초 1번 = 1발)으로 보여 줌, 화살 자체는 arc-shot
// 원점 = 궁수, +x = 겨눈 방향(rot)
import { clamp, rng } from "../../core/index.js";
import { cols, px } from "./arc-pal.js";
export const meta = {
  name: "Archer rapid volley", desc: "A silver bowstring snaps back and forth every tenth of a second while short streaks pour forward.",
  tags: ["game", "loop", "buff"], size: [72, 48], origin: [16, 24], duration: 0.1, loop: true, fps: 40, bg: "ground",
  options: { seed: 2 },
};
export function draw(p, t, o) {
  const S = cols(), L = S.LG, A = S.AW, W = S.WD, k = clamp(t / meta.duration), pull = k < 0.35 ? k / 0.35 : 1 - (k - 0.35) / 0.65;
  for (let s = -12; s <= 12; s += 0.5) {                                                   // 활대 (갈색 호)
    const x = 10 - (s * s) / 30;
    px(p, x, s, Math.abs(s) > 9 ? W[5] : W[4]);
  }
  const bx = 10 - 144 / 30 - pull * 6;                                                     // 시위: 양끝 → 당긴 점
  for (let s = -12; s <= 12; s += 0.5) { const x = bx + (10 - 144 / 30 - bx) * Math.abs(s) / 12; px(p, x, s, A[3], 0.95); }
  if (pull < 0.2) for (let s = -10; s <= 10; s += 2) px(p, bx + 1.5, s, A[4], 0.6);       // 튕긴 순간 떨림 잔상
  for (let i = 0; i < 4; i++) {
    const r = rng(o.seed, Math.floor(t * 40) + i * 7), y = r.range(-6, 6), x0 = 14 + ((k + i / 4) % 1) * 46;
    for (let d = 0; d < 7; d++) px(p, x0 + d, y, d > 4 ? A[4] : L[5], 0.75 * (1 - (x0 - 14) / 50));
  }
  p.glow(bx, 0, 4, L[5], 0.25 + 0.2 * (1 - pull));
}
