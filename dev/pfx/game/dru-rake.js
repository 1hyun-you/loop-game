// 회귀의 들판 — 드루이드 매 할퀴기(0.80 가안): 매가 스치며 남긴 짧은 갈고리 발톱 자국 2개(V자) + 깃털 한 줌 (Claude, 회차 110)
// 앞발 휩쓸기(큰 부채꼴 3줄)와 구분: 적 몸 위 작은 V자 2개 / 원점 = 맞은 적, 가로(+x) = 매 진행 방향
import { fit, clamp, ease, rng } from "../../core/index.js";
import { LF, BR, PL, MN, px } from "./dru-pal.js";
export const meta = {
  name: "Druid hawk rake", desc: "Two small hooked talon nicks in a V where the hawk grazed the target, plus a puff of feathers.",
  tags: ["game", "slash", "hit"], size: [40, 36], origin: [20, 18], duration: 0.35, loop: false, fps: 30, bg: "ground",
  options: { seed: 79 },
};
export function draw(p, t, o) {
  const G = fit(LF, 7), B = fit(BR, 7), Y = fit(PL, 6), M = fit(MN, 5), open = ease.outExpo(clamp(t / 0.05)), fade = clamp((t - 0.1) / 0.2);
  for (const sd of [-1, 1]) for (let s = 0; s <= 8 * open; s += 0.5) { const x = -6 + s, y = sd * (4 - s * 0.35) + Math.sin(s * 0.5) * 0.8 * sd;   // 갈고리 자국
    px(p, x, y, s > 6 ? Y[4] : M[3], 1 - fade); px(p, x, y + sd, G[4], (1 - fade) * 0.8); }
  for (let i = 0; i < 6; i++) { const r = rng(o.seed, i), k = clamp((t - 0.02) / 0.32); if (k <= 0 || k >= 1) continue;
    const a = r.range(-1.2, 1.2), d = 3 + k * r.range(6, 14), x = Math.cos(a) * d, y = Math.sin(a) * d + k * k * 6, aa = k * 6 + i;
    for (let s = -2; s <= 2; s++) px(p, x + Math.cos(aa) * s, y + Math.sin(aa) * s * 0.5, s < 0 ? B[5] : B[3], 1 - k); }
}
