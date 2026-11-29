// 회귀의 들판 — 프리스트 체력 회복(회차 110 C5): 몸 둘레에서 하늘빛·흰빛 알갱이가 살랑이며 위로 떠오르고 옅은 빛기둥이 잠깐 섬 (Claude)
// 회복 = 하늘빛·위로 천천히 (공격 = 금빛·바깥으로 빠르게) / 정화의 등불 회복·하늘의 대종 울림 회복 공용, 원점 = 발밑, 따라감(fol)
import { fit, clamp, rng } from "../../core/index.js";
import { LW, SK, px } from "./pri-pal.js";
export const meta = {
  name: "Priest mend", desc: "Pale-sky and white motes sway gently upward around the body while a faint column of light rises and fades.",
  tags: ["game", "heal", "light"], size: [48, 72], origin: [24, 60], duration: 0.7, loop: false, fps: 24, bg: "ground",
  options: { seed: 4, n: 9 },
};
export function draw(p, t, o) {
  const W = fit(LW, 5), S = fit(SK, 5), k = clamp(t / meta.duration);
  const col = Math.sin(Math.PI * k) * 0.22;                                  // 옅은 빛기둥 (위로 갈수록 옅음)
  for (let y = -50; y <= 2; y++) for (let x = -9; x <= 9; x++) { const e = Math.abs(x) / 9; px(p, x, y, S[3], col * (1 - e * e) * (1 + y / 52)); }
  for (let i = 0; i < o.n; i++) {
    const r = rng(o.seed, i), t0 = r.range(0, 0.3), q = clamp((t - t0) / 0.4); if (q <= 0 || q >= 1) continue;
    const x = r.range(-13, 13) + Math.sin(q * 6 + i) * 2, y = -r.range(0, 14) - q * r.range(26, 40), al = Math.sin(Math.PI * q);
    px(p, x, y, i % 3 ? S[2] : W[4], al); if (i % 2 === 0) { px(p, x, y + 1, S[3], al * 0.5); px(p, x - 1, y, S[3], al * 0.4); px(p, x + 1, y, S[3], al * 0.4); }
  }
}
