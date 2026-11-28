// 회귀의 들판 — 도적 긴 선·큰 가르기(0.78): 가늘고 긴 은빛 줄이 단숨에 그어짐 (Claude, 회차 108)
// heavy = 그림자 균열 큰 가르기: 먹색 몸통이 굵게 벌어지고 은빛 날 테·청록 불티 / 기본 = 긴 선(발현 B) 실선
// 원점 = 줄 시작점, +x 방향으로 len칸 (게임에서 sx로 길이를 맞춤)
import { fit, clamp, ease, rng } from "../../core/index.js";
import { SH, SV, TL, px } from "./rog-pal.js";
export const meta = {
  name: "Rogue line", desc: "A long thin silver line is drawn in one stroke; the heavy version opens a dark gash edged in silver.",
  tags: ["game", "slash", "line"], size: [104, 24], origin: [4, 12], duration: 0.35, loop: false, fps: 30, bg: "ground",
  options: { len: 96, heavy: 0, seed: 5 },
};
export function draw(p, t, o) {
  const S = fit(SV, 7), K = fit(SH, 7), T = fit(TL, 5), L = o.len, hv = !!o.heavy;
  const head = ease.outExpo(clamp(t / 0.07)) * L, tailK = clamp((t - 0.12) / 0.2), tail = tailK * L * 0.9;
  for (let x = Math.floor(tail); x <= head; x++) {
    const u = x / L, w = (hv ? 3.2 : 0.9) * Math.sin(Math.PI * clamp(u * 1.05)) + (hv ? 0.6 : 0.3);
    for (let s = -w; s <= w; s += 0.5) {
      const e = Math.abs(s) / w;
      const c = t < 0.06 ? (e < 0.5 ? S[6] : S[4]) : hv ? (s < -w * 0.45 ? S[5] : e < 0.55 ? K[0] : K[2]) : e < 0.5 ? S[5] : S[3];
      px(p, x, s, c, e > 0.75 ? 0.75 : 1);
    }
  }
  if (t < 0.1) p.glowLine(tail, 0, head, 0, hv ? 5 : 3, S[4], 0.4 * (1 - t / 0.1));
  // 머리 쪽 번쩍임 + 날을 따라 튀는 불티
  if (t < 0.12) { const a = 1 - t / 0.12; p.glow(head, 0, hv ? 6 : 4, hv ? T[2] : S[5], 0.5 * a); }
  for (let i = 0; i < (hv ? 12 : 6); i++) {
    const r = rng(o.seed, i), x0 = r.range(0.1, 0.95) * L, born = (x0 / L) * 0.07, k = clamp((t - born) / 0.22); if (k <= 0 || k >= 1) continue;
    const vy = r.range(5, 12) * r.sign(), vx = r.range(-3, 8);
    px(p, x0 + vx * k, vy * k, hv && i % 3 === 0 ? T[3] : k < 0.5 ? S[6] : S[3], 1 - k);
  }
}
