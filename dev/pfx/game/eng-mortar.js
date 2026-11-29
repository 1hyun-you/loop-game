// 회귀의 들판 — 엔지니어 박격포 곡사 착탄 (Claude, 회차 110 C3, 무기 각성 B): 반경 80 기준(64칸)
// 위에서 떨어진 포탄이 땅에 박혀 흙이 솟구침: 검게 팬 자리 + 짧은 갈라짐 → 흙덩이가 그림자와 함께 사방으로 튀어 오름 → 위로 솟는 흙먼지 기둥
// 결전 병기 폭발(파란 섬광·구리 파편)과 구분 = 흙색 중심, 작은 섬광, 팬 자리 / 무기 각성 = 주색 + 포인트 테두리 → 첫 순간 구리 테 빛만 짧게
import { clamp, ease, rng, TAU } from "../../core/index.js";
import { pal, px, bar } from "./eng-pal.js";
export const meta = {
  name: "Engineer mortar impact", desc: "A lobbed shell slams into the ground: a scorched pit with short cracks, dirt clods thrown up and out with shadows, a column of dust rising.",
  tags: ["game", "explosion", "ground"], size: [176, 176], origin: [88, 96], duration: 0.7, loop: false, fps: 30, bg: "ground",
  options: { radius: 64, seed: 13 },
};
export function draw(p, t, o) {
  const P = pal(), R = o.radius, f = clamp((t - 0.4) / 0.3);
  const pit = R * 0.24;                                                              // 팬 자리 + 갈라짐
  p.disc(0, 0, pit, (q) => (q < 0.6 ? P.D[0] : P.D[1]), 0.9 * (1 - f));
  for (let i = 0; i < 6; i++) { const r = rng(o.seed, i), a = i / 6 * TAU + r.range(-0.3, 0.3), L = pit + R * r.range(0.15, 0.3) * ease.outCubic(clamp(t / 0.1));
    bar(p, Math.cos(a) * pit * 0.8, Math.sin(a) * pit * 0.8, Math.cos(a) * L, Math.sin(a) * L, 1, P.D[0], 0.85 * (1 - f)); }
  for (let i = 0; i < 9; i++) { const r = rng(o.seed, i + 20), a = r.range(0, TAU), d = R * r.range(0.45, 0.85) * ease.outCubic(clamp(t / 0.3));   // 바닥 흙먼지
    p.disc(Math.cos(a) * d, Math.sin(a) * d * 0.85, R * r.range(0.08, 0.12), (q, ang) => (Math.cos(ang + 2.3) > 0.3 ? P.D[5] : P.D[3]), 0.45 * (1 - f)); }
  for (let i = 0; i < 6; i++) { const r = rng(o.seed, i + 40), k = clamp(t / 0.65), h = R * r.range(0.25, 0.6) * ease.outCubic(k);   // 솟는 흙먼지 기둥
    p.disc(r.range(-0.12, 0.12) * R, -h, R * r.range(0.09, 0.14) * (0.6 + k), (q) => (q < 0.5 ? P.D[4] : P.D[2]), 0.5 * (1 - k)); }
  for (let i = 0; i < 18; i++) { const r = rng(o.seed, i + 60), a = r.range(0, TAU), k = clamp((t - 0.02) / r.range(0.4, 0.55)); if (k <= 0 || k >= 1) continue;   // 튀는 흙덩이 + 그림자
    const d = R * r.range(0.3, 1.0) * k, x = Math.cos(a) * d, y = Math.sin(a) * d * 0.85, up = Math.sin(k * Math.PI) * R * r.range(0.15, 0.35), s = r.range(1, 2.2);
    p.disc(x, y, s * 0.8, P.D[0], 0.35); p.disc(x, y - up, s, (q) => (q < 0.5 ? P.D[5] : P.D[3]), 1); }
  if (t < 0.07) { p.disc(0, 0, pit * 0.9, (q) => (q < 0.5 ? P.H[5] : P.C[3]), 1); p.glow(0, 0, R * 0.8, P.H[3], 0.7 * (1 - t / 0.07)); p.glowRing(0, 0, pit * 1.3, 3, P.C[4], 0.5); }
}
