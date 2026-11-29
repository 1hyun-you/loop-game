// 회귀의 들판 — 궁수 움찔(0.4초, 적을 따라감): 맞은 적 양옆에 떨리는 짧은 꺾쇠 2쌍 + 발밑 미끄러진 자국 (Claude, 회차 110 C2)
// 규칙: 전용·연성 화살에 맞은 적 0.4초 이동 -40% — '맞아서 몸이 굳었다'가 보이게 몸 바깥쪽에서만 그림(적 그림을 가리지 않음)
// 다시 맞으면 새로 시작(게임에서 같은 적의 기존 인스턴스를 지우고 다시 재생) / 우는살 '멈칫 0.2초'도 같은 상태라 같은 효과(maxT 0.2)
// r = 적 반지름(칸), 원점 = 적 중심
import { clamp } from "../../core/index.js";
import { cols, px } from "./arc-pal.js";
export const meta = {
  name: "Archer flinch", desc: "Two pairs of short jittering brackets beside a struck enemy and a brief skid mark under it.",
  tags: ["game", "status"], size: [64, 56], origin: [32, 28], duration: 0.4, loop: false, fps: 30, bg: "ground",
  options: { r: 14 },
};
export function draw(p, t, o) {
  const S = cols(), L = S.LG, W = S.WD, k = clamp(t / meta.duration), R = o.r + 4;
  const jit = (Math.floor(t * 40) % 2 ? 1 : -1) * (1 - k) * 1.2, a = k < 0.75 ? 0.95 : (1 - k) / 0.25 * 0.95;
  for (const s of [-1, 1]) {
    const x = s * (R + jit);
    for (let y = -4; y <= 4; y++) px(p, x, y, Math.abs(y) > 2 ? L[3] : L[5], a);                 // 세로 꺾쇠
    px(p, x - s, -4, L[4], a); px(p, x - s, 4, L[4], a);
    const x2 = s * (R + 3 - jit);
    for (let y = -2; y <= 2; y++) px(p, x2, y, L[4], a * 0.6);                                     // 바깥 잔상
  }
  for (let x = -R * 0.6; x <= R * 0.6; x += 1) px(p, x, o.r + 2, W[4], 0.5 * (1 - k));             // 발밑 미끄러진 자국
}
