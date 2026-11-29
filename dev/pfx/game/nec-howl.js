// 회귀의 들판 — 사령술사 조종 망령 울부짖음(0.45초): 망령 입에서 구불구불한 외침 줄기 8갈래가 뻗고, 끝에 옅은 안개가 터짐 (Claude, 회차 110)
// 종 울림(끊긴 둘레)·폭발(조각·불꽃)과 구분: 가는 지그재그 줄기 방사 / 원점 = 망령 자리, radius = 반경 (60 → 48칸)
import { fit, clamp, ease, TAU } from "../../core/index.js";
import { NV, SC, px } from "./nec-pal.js";
export const meta = {
  name: "Necro wraith howl", desc: "Eight jagged streaks of a ghostly scream shoot out from the wraith's mouth and burst into faint mist at their ends.",
  tags: ["game", "sound", "aoe"], size: [108, 108], origin: [54, 56], duration: 0.45, loop: false, fps: 30, bg: "ground",
  options: { radius: 48 },
};
export function draw(p, t, o) {
  const V = fit(NV, 7), S = fit(SC, 7), R = o.radius, e = ease.outCubic(clamp(t / 0.25)), f = 1 - clamp((t - 0.2) / 0.25);
  for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + 0.2, ca = Math.cos(a), sa = Math.sin(a), L = R * e;
    for (let s = 6; s < L; s += 0.7) { const z = ((Math.floor(s / 3) % 2) ? 1 : -1) * 1.3 * (s / R), x = ca * s - sa * z, y = (sa * s + ca * z) * 0.9;
      px(p, x, y, s > L - 6 ? S[5] : S[3], f * (0.4 + 0.5 * s / R)); px(p, x, y + 1, V[4], 0.35 * f); }
    p.disc(ca * L, sa * L * 0.9, 3 * e, V[5], 0.35 * f); }
  if (t < 0.12) p.glow(0, -4, 8, S[4], 0.6 * (1 - t / 0.12));
}
