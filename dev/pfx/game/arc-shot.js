// 회귀의 들판 — 궁수 화살 빛 꼬리(루프, vx·vy로 날아감): 가늘고 빠른 화살 + 연두 꼬리 (Claude, 회차 110 C2)
// focus = 집중 단계 0~3 (서 있을수록 빨라짐이 화면에서 보이게): 단계마다 꼬리가 길고 밝아짐, 3단계는 양옆 바람 가르는 줄
// silver = 무기 각성 공통 모습(DESIGN: 은빛 시위·화살 깃 빛 꼬리) — 깃 자리에서 흰빛 꼬리가 갈라져 나옴
// 원점 = 촉 끝, 화살은 +x 방향 (게임에서 rot = 날아가는 각도)
import { clamp } from "../../core/index.js";
import { cols, px, arrowTop } from "./arc-pal.js";
export const meta = {
  name: "Archer arrow streak", desc: "A thin fast arrow with a lime streak; longer and brighter at higher focus, a white fletch trail when awakened.",
  tags: ["game", "projectile", "loop"], size: [72, 16], origin: [64, 8], duration: 0.1, loop: true, fps: 40, bg: "ground",
  options: { focus: 0, silver: 0, body: 1, len: 9 },
};
export function draw(p, t, o) {
  const S = cols(), L = S.LG, A = S.AW, f = clamp(o.focus, 0, 3), fl = (t / meta.duration) < 0.5;
  const tail = 14 + f * 12, br = 0.45 + f * 0.17;
  for (let i = 0; i < tail; i += 0.5) {                                            // 꼬리: 촉 쪽 밝음 → 끝 흐림, 가는 1칸
    const k = i / tail, x = -o.len - i;
    px(p, x, 0, k < 0.3 ? L[6] : k < 0.65 ? L[5] : L[3], br * (1 - k));
    if (f >= 2 && k < 0.5) px(p, x, (fl ? 1 : -1) * 0.5, L[4], br * 0.5 * (1 - k * 2));
  }
  if (f >= 3) for (const s of [-1, 1]) for (let i = 0; i < 10; i++) px(p, -o.len - 2 - i * 1.6, s * (2.5 + i * 0.25), L[5], 0.45 * (1 - i / 10));   // 바람 가르는 줄
  if (o.silver) for (const s of [-1, 1]) for (let i = 0; i < 16; i += 0.5) px(p, -o.len - i, s * (1 + i * 0.12), A[3], 0.6 * (1 - i / 16));
  if (o.body) arrowTop(p, 0, 0, 1, 0, o.len, S);
  p.glow(0, 0, 2.5 + f * 0.6, L[5], 0.18 + f * 0.06);
}
