// 회귀의 들판 — 드루이드 칼잎 맞음(0.80 가안): 적 몸 위로 잎 날이 그은 가는 초록 선 + 잘린 잎 조각 2~3개가 흩날림 (Claude, 회차 110)
// 도적 은빛 칼자국(직선 은백)과 구분: 살짝 휜 초록 선 + 잎 조각 / 원점 = 맞은 자리, 가로(+x) = 잎이 날아온 방향
import { fit, clamp, ease, rng } from "../../core/index.js";
import { LF, BR, PL, px, leaf } from "./dru-pal.js";
export const meta = {
  name: "Druid leaf cut", desc: "A thin curved green cut where the leaf passed, with a few clipped leaf bits fluttering off.",
  tags: ["game", "slash", "hit"], size: [44, 32], origin: [22, 16], duration: 0.32, loop: false, fps: 30, bg: "ground",
  options: { bear: 0, seed: 71 },
};
export function draw(p, t, o) {
  const G = fit(LF, 7), B = fit(BR, 7), Y = fit(PL, 6), C = o.bear ? B : G, open = ease.outExpo(clamp(t / 0.05)), fade = clamp((t - 0.08) / 0.22);
  for (let x = -12; x <= -12 + 24 * open; x += 0.5) { const u = (x + 12) / 24, y = -Math.sin(u * Math.PI) * 3 + u * 2, a = (1 - fade * (1 - u * 0.5));
    px(p, x, y, t < 0.06 ? Y[4] : C[6], a); px(p, x, y + 1, C[4], a * 0.8); }
  for (let i = 0; i < 3; i++) { const r = rng(o.seed, i), k = clamp((t - 0.03) / 0.28); if (k <= 0 || k >= 1) continue;
    leaf(p, r.range(-4, 8) + k * r.range(6, 12), -k * r.range(6, 12) + k * k * 10, k * 8 + i, 1.8, 0.9, o.bear ? [B[2], B[4], B[6]] : [G[2], G[4], G[6]], 1 - k); }
}
