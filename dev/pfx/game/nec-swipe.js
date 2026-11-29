// 회귀의 들판 — 사령술사 망령 할퀴기(0.25초): 반투명 소매 끝이 그은 듯한 휘어진 한 줄 + 꼬리 안개 (Claude, 회차 110)
// 발톱 3줄 사용 안 함(드루이드 늑대 대표 표현) — 한 줄 초승달 / small = 1: 작은 망령 쪼기 (짧은 찌름 + 점 2개)
// 원점 = 망령 앞 맞는 자리, +x = 망령이 바라보는 방향 (게임에서 각도)
import { fit, clamp, ease } from "../../core/index.js";
import { NV, SC, px } from "./nec-pal.js";
export const meta = {
  name: "Necro wraith swipe", desc: "A single curved translucent streak, as if a ghostly sleeve raked across, trailing two wisps of mist; the small version is a short peck.",
  tags: ["game", "slash", "hit"], size: [36, 32], origin: [18, 16], duration: 0.25, loop: false, fps: 30, bg: "ground",
  options: { small: 0 },
};
export function draw(p, t, o) {
  const V = fit(NV, 7), S = fit(SC, 7), go = ease.outExpo(clamp(t / 0.06)), f = 1 - clamp((t - 0.08) / 0.17);
  if (o.small) {                                            // 쪼기: 앞으로 짧게 찌른 자국
    for (let x = -6; x <= -6 + 10 * go; x += 0.5) { const w = 0.8 * (1 - Math.abs(x) / 7); px(p, x, 0, S[4], f); if (w > 0.3) { px(p, x, -1, V[5], 0.6 * f); px(p, x, 1, V[5], 0.6 * f); } }
    px(p, 5, -2, S[5], f); px(p, 6, 2, S[3], f * 0.8); p.glow(4, 0, 3, S[4], 0.3 * f); return;
  }
  for (let i = 0; i <= 40 * go; i++) {                      // 휘어진 한 줄 (위 → 아래로 그음)
    const u = i / 40, a = -1.2 + u * 2.4, x = Math.cos(a) * 10 - 4, y = Math.sin(a) * 12, w = 1.6 * Math.sin(Math.PI * u) + 0.3, tail = Math.min(f * 1.5, 1 - (1 - f) * (1.3 - u));
    if (tail <= 0.02) continue;
    for (let s = -w - 1.5; s <= w; s += 0.5) px(p, x + Math.cos(a) * s, y + Math.sin(a) * s, s < -w ? V[4] : Math.abs(s) < w * 0.4 ? S[5] : S[3], tail * (s < -w ? 0.45 : 0.85));
  }
  for (let i = 0; i < 2; i++) { const k = clamp((t - 0.04) / 0.2), y = -6 + i * 12; p.disc(-6 - k * 6, y, 2.4 * (1 - k) + 0.6, V[4], 0.4 * (1 - k)); }   // 꼬리 안개
}
