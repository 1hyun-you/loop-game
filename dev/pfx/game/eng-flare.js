// 회귀의 들판 — 엔지니어 인물 각성 A 궁극기 총지휘 신호탄 (Claude, 회차 110 C3): 원점 = 엔지니어, 위(−y)로 90칸 솟음 (1.2초)
// 구리 불티 꼬리·연기를 끌며 솟는 신호탄 → 꼭대기에서 파란 여덟 갈래 별로 터짐(궁극기 = 포인트색 크게) → 구리 불씨가 천천히 떨어짐 / 옛 붉은 신호탄(#ff5a3a) 대체
import { clamp, ease, rng, TAU } from "../../core/index.js";
import { pal, px } from "./eng-pal.js";
export const meta = {
  name: "Engineer signal flare", desc: "A flare streaks upward trailing copper sparks and smoke, bursts into a blue eight-pointed star at the top, and copper embers drift slowly down.",
  tags: ["game", "ult"], size: [128, 168], origin: [64, 140], duration: 1.2, loop: false, fps: 30, bg: "ground",
  options: { height: 96, seed: 24 },
};
export function draw(p, t, o) {
  const P = pal(), H = o.height, up = ease.outCubic(clamp(t / 0.5)), y = -H * up, burst = t >= 0.5, bk = clamp((t - 0.5) / 0.7);
  for (let i = 0; i < 10; i++) { const q = i / 10, yy = y * (1 - q * 0.9), r = rng(o.seed, i), fade = burst ? 1 - bk : 1;   // 연기 꼬리
    if (yy > y + 2 || !burst) p.disc(r.range(-1, 1), yy + q * 4, 1.5 + q * 3, (d) => (d < 0.5 ? P.S[5] : P.S[3]), 0.35 * (1 - q) * fade); }
  if (!burst) { for (let i = 0; i < 6; i++) { const r = rng(o.seed, i + 20, Math.floor(t * 30)); px(p, r.range(-2, 2), y + r.range(2, 10), i % 2 ? P.C[6] : P.H[4], 0.9); }
    p.disc(0, y, 2, P.C[6], 1); p.glow(0, y, 8, P.H[4], 0.7); return; }
  const s = 20 * ease.outCubic(clamp(bk / 0.25)), al = 1 - clamp((bk - 0.2) / 0.5);    // 파란 별
  for (let b = 0; b < 8; b++) { const a = b / 8 * TAU, L = s * (b % 2 ? 0.6 : 1);
    for (let d = 0; d <= L; d += 0.5) px(p, Math.cos(a) * d, y + Math.sin(a) * d, d < L * 0.4 ? P.B[6] : P.B[4], al * (1 - d / (L + 1) * 0.5)); }
  p.glow(0, y, 30, P.B[3], 0.8 * al);
  for (let i = 0; i < 16; i++) { const r = rng(o.seed, i + 40), a = r.range(0, TAU), d = r.range(8, 26) * ease.outCubic(clamp(bk / 0.4));   // 떨어지는 불씨
    px(p, Math.cos(a) * d, y + Math.sin(a) * d + bk * bk * 30, i % 3 ? P.C[5] : P.B[5], 1 - bk); }
}
