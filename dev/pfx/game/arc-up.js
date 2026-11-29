// 회귀의 들판 — 궁수 사냥 개시 첫 장면(0.35초): 하늘로 쏘아 올린 화살이 화면 위쪽으로 빠르게 작아지며 사라짐 (Claude, 회차 110 C2)
// 위에서 보는 화면이라 '하늘로'는 화면 위쪽(-y)으로 날아가며 꼬리가 짧아지는 것으로 표현, 시위 튕김 번쩍임 / 하늘 화살 장면은 이 궁극기에만
// 원점 = 궁수
import { clamp, ease } from "../../core/index.js";
import { cols, px } from "./arc-pal.js";
export const meta = {
  name: "Archer hunt launch", desc: "An arrow shot straight up shrinks away toward the top of the screen with a snap of light at the bow.",
  tags: ["game", "ultimate"], size: [40, 136], origin: [20, 120], duration: 0.35, loop: false, fps: 30, bg: "ground",
  options: {},
};
export function draw(p, t, o) {
  const S = cols(), L = S.LG, A = S.AW, k = clamp(t / meta.duration), y = -ease.outCubic(k) * 110, tail = 26 * (1 - k * 0.7);
  for (let d = 0; d < tail; d += 0.5) { const e = d / tail; px(p, 0, y + d, e < 0.2 ? A[4] : e < 0.6 ? L[6] : L[4], (1 - e) * (1 - k * 0.5)); px(p, e < 0.4 ? 0.5 : 0, y + d, L[5], 0.4 * (1 - e)); }
  p.glow(0, y, 4 * (1 - k * 0.6), L[5], 0.45);
  if (k < 0.35) { const a = 1 - k / 0.35; p.glow(0, 0, 10, L[5], 0.5 * a); for (let s = -9; s <= 9; s++) px(p, s, 2, A[3], a * 0.9); }   // 시위 튕김
}
