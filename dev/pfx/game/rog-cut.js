// 회귀의 들판 — 도적 단검 칼자국(0.78): 적 몸 위 짧고 가는 은빛 한 줄 (Claude, 회차 108)
// dark = 그림자가 그은 자국: 먹색 몸통 + 은빛 날 테 + 끝에 청록 번쩍임 / 기본 = 은빛 실선 + 작은 불티
// 가로(+x) 방향 기준, 게임에서 각도·크기를 정함 (광전사 굵은 사선 칼자국과 굵기·색으로 구분)
import { fit, clamp, ease, rng } from "../../core/index.js";
import { SH, SV, TL, px } from "./rog-pal.js";
export const meta = {
  name: "Rogue cut", desc: "A short thin silver cut flicks across the target; the shadow version is a dark smear edged in silver with a teal glint.",
  tags: ["game", "slash", "hit"], size: [44, 24], origin: [22, 12], duration: 0.3, loop: false, fps: 30, bg: "ground",
  options: { len: 14, dark: 0, seed: 3 },
};
export function draw(p, t, o) {
  const S = fit(SV, 7), K = fit(SH, 7), T = fit(TL, 5), L = o.len, dk = !!o.dark;
  const open = ease.outExpo(clamp(t / 0.05)), fade = clamp((t - 0.1) / 0.2), n = 40;
  for (let i = 0; i <= n * open; i++) {
    const u = i / n, x = -L + 2 * L * u, y = Math.sin(u * Math.PI) * -1.5, w = (dk ? 1.8 : 1.0) * Math.sin(Math.PI * u) + 0.4;
    const tail = 1 - fade * (1 - u * 0.6);                    // 꼬리(시작점)부터 사라짐
    if (tail <= 0.02) continue;
    for (let s = -w; s <= w; s += 0.5) {
      const e = Math.abs(s) / w;
      let c;
      if (dk) c = t < 0.05 ? (e < 0.4 ? S[6] : S[4]) : s < -w * 0.35 ? S[4] : e < 0.5 ? K[1] : K[3];   // 위쪽 날 테만 은빛
      else c = t < 0.05 ? S[6] : e < 0.45 ? S[5] : S[3];
      px(p, x, y + s, c, tail * (e > 0.7 ? 0.7 : 1));
    }
  }
  if (t < 0.08) p.glowLine(-L, 0, -L + 2 * L * open, 0, 3, dk ? T[2] : S[4], 0.35 * (1 - t / 0.08));
  // 불티: 날 끝에서 위쪽으로 흩어지는 은빛 점 (그림자 자국은 청록 1점 추가)
  for (let i = 0; i < 5; i++) {
    const r = rng(o.seed, i), k = clamp((t - 0.03) / 0.22); if (k <= 0 || k >= 1) continue;
    const x0 = r.range(-L * 0.3, L * 0.9), vx = r.range(4, 14), vy = r.range(-14, -5);
    px(p, x0 + vx * k, vy * k, k < 0.5 ? S[6] : S[3], 1 - k);
  }
  if (dk && t > 0.03 && t < 0.2) { const k = (t - 0.03) / 0.17, x = L - 1, a = 1 - k;   // 날 끝 청록 번쩍임 (작게)
    px(p, x, -1, T[4], a); px(p, x - 1, -1, T[2], a); px(p, x + 1, -1, T[2], a); px(p, x, -2, T[2], a * 0.8); px(p, x, 0, T[2], a * 0.8); p.glow(x, -1, 3, T[2], 0.3 * a); }
}
