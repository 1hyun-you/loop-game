// 회귀의 들판 — 궁수 연성 미늘 줄화살 줄(0.25초, 1번 떨림): 궁수와 적 사이 팽팽한 가는 줄이 파르르 떨림 / reel = 되감기(0.2초) (Claude, 회차 110 C2)
// 규칙: 줄이 이어진 동안 0.25초마다 줄이 떨리며 파고듦(잡아당기지 않음), 적이 쓰러지면 줄을 되감아 다음 적에게 다시 박음
// 원점 = 궁수, +x 방향 len칸(게임에서 rot·sx로 적까지 맞춤, 매 0.25초 다시 재생) / 옛 임시 줄 선(drawA63 lk63) 대체 가안
import { clamp, ease } from "../../core/index.js";
import { cols, px } from "./arc-pal.js";
export const meta = {
  name: "Archer barbed line", desc: "A taut thin line between archer and target quivers once; the reel version snaps back in slack zigzags.",
  tags: ["game", "line", "tether"], size: [128, 24], origin: [4, 12], duration: 0.25, loop: false, fps: 30, bg: "ground",
  options: { len: 112, reel: 0 },
};
export function draw(p, t, o) {
  const S = cols(), L = S.LG, A = S.AW, W = S.WD, Ln = o.len, k = clamp(t / meta.duration);
  if (o.reel) {                                                                            // 되감기: 끝이 궁수 쪽으로 빨려 오며 느슨한 지그재그
    const end = Ln * (1 - ease.inQuad(clamp(t / 0.2)));
    for (let x = 0; x <= end; x += 0.5) px(p, x, Math.sin(x * 0.6) * 2.2 * (x / Math.max(1, end)), W[5], 0.9);
    px(p, end, 0, A[3]); px(p, end + 1, 0, L[5]);
    return;
  }
  const amp = 2.4 * Math.sin(k * Math.PI * 6) * (1 - k);                                   // 떨림: 가운데가 가장 크게
  for (let x = 0; x <= Ln; x += 0.5) { const u = x / Ln, y = amp * Math.sin(Math.PI * u); px(p, x, y, W[6], 0.95); if (Math.abs(amp) > 1) px(p, x, -y * 0.6, W[4], 0.35); }
  for (let x = 0; x <= Ln; x += 3) px(p, x, amp * Math.sin(Math.PI * x / Ln), A[2], 0.4);  // 줄 결
  if (k < 0.4) { const a = 1 - k / 0.4; p.glow(Ln, 0, 4, L[5], 0.4 * a); }
}
