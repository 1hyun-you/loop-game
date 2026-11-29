// 회귀의 들판 — 엔지니어 연성 용접 토치 불꽃 줄기 (Claude, 회차 110 C3, 루프): 노즐(원점) → 적(+x, len칸), 사거리 140 기준(최대 112칸)
// 파란 용접 불꽃이 곧게 뻗는 원뿔 줄기(가운데 밝은 청백 → 가장자리 짙은 파랑, 살짝 일렁임) + 닿은 자리 눈부신 점 + 주황 용접 똥 튐
// heat(0~1) = 이어 지진 단계: 적이 달아오르는 붉은 빛이 커지고 진해짐 / 전기 울타리(지그재그 번개)와 구분 = 곧은 불꽃 줄기, 끊김 없음
import { clamp, rng, TAU } from "../../core/index.js";
import { pal, px } from "./eng-pal.js";
export const meta = {
  name: "Engineer welding torch", desc: "A straight cone of blue welding flame from nozzle to target, a blinding contact point, orange weld spatter, and the target glowing hotter the longer it is held.",
  tags: ["game", "beam", "loop"], size: [140, 48], origin: [10, 24], duration: 0.2, loop: true, fps: 30, bg: "ground",
  options: { len: 100, heat: 0, seed: 17 },
};
export function draw(p, t, o) {
  const P = pal(), L = o.len, ph = t / meta.duration, H = clamp(o.heat);
  p.disc(L, 0, 4 + 6 * H, (q) => (q < 0.5 ? P.H[4] : P.H[2]), 0.18 + 0.32 * H);    // 달아오르는 적 (붉은 열기)
  if (H > 0.3) p.glow(L, 0, 8 + 8 * H, P.H[3], 0.25 * H);
  for (let x = 0; x <= L; x += 0.5) { const u = x / L, w = 1.2 + 2.4 * Math.sin(Math.PI * Math.min(1, u * 1.25)) * (1 - 0.35 * u), yc = Math.sin(u * 7 - ph * TAU) * 0.7 * u;   // 불꽃 줄기
    for (let s = -w; s <= w; s += 0.5) { const e = Math.abs(s) / w; px(p, x, yc + s, e < 0.3 ? P.B[6] : e < 0.6 ? P.B[4] : P.B[2], e < 0.6 ? 1 : 0.55); } }
  p.glowLine(0, 0, L, 0, 5, P.B[3], 0.35);
  px(p, L, 0, P.B[6]); p.disc(L, 0, 2.5, P.B[6], 1); p.glow(L, 0, 9, P.B[4], 0.7);    // 닿은 자리
  for (let i = 0; i < 8; i++) { const r = rng(o.seed, i, Math.floor(ph * 2)), q = (ph * 2 + i / 8) % 1, a = Math.PI + r.range(-1.3, 1.3);   // 용접 똥 (튀어 나가며 떨어짐)
    const d = 2 + q * r.range(6, 14); px(p, L + Math.cos(a) * d, Math.sin(a) * d + q * q * 4, q < 0.4 ? P.H[6] : P.H[4], 1 - q); }
  px(p, 0, 0, P.B[5]); p.glow(0, 0, 4, P.B[3], 0.5);                                // 노즐
}
