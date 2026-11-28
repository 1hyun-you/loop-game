// 회귀의 들판 — 도적 그림자 연기(0.78): 그림자가 나타나거나 사라질 때 피어오르는 먹색 연기 (Claude, 회차 108)
// 위에서 본 둥근 연기 덩이 + 바깥으로 튀는 그림자 조각, 왼쪽 위가 밝은 면(DOT_STYLE 빛 방향)
// palette를 SMOKE로 바꾸면 대역 통나무 연막, radius로 크기 (잠행 = 크게)
import { fit, clamp, ease, rng, TAU } from "../../core/index.js";
import { SH, px } from "./rog-pal.js";
export const meta = {
  name: "Rogue puff", desc: "A dark puff of shadow smoke blooms and thins, scraps of shadow flicking outward.",
  tags: ["game", "smoke", "spawn"], size: [96, 88], origin: [48, 48], duration: 0.5, loop: false, fps: 30, bg: "ground",
  options: { palette: SH, radius: 14, n: 9, seed: 7 },
};
export function draw(p, t, o) {
  const C = fit(o.palette, 7), R = o.radius, g = ease.outCubic(clamp(t / 0.25)), fade = clamp((t - 0.2) / 0.3);
  for (let i = 0; i < o.n; i++) {
    const r = rng(o.seed, i), a = (i / o.n) * TAU + r.range(-0.3, 0.3), d = R * r.range(0.25, 0.75) * g;
    const x = Math.cos(a) * d, y = Math.sin(a) * d * 0.8 - t * R * 0.5, rad = R * r.range(0.4, 0.6) * (0.4 + 0.6 * g) * (1 - fade * 0.5);
    const al = (1 - fade) * 0.9;
    p.disc(x, y, rad, (dd, ang) => (dd > 0.75 ? C[1] : Math.cos(ang + 2.3) > 0.35 && dd > 0.3 ? C[4] : C[2]), al);
  }
  if (t < 0.12) p.disc(0, 0, R * 0.5 * (1 - t / 0.12), C[0], 0.9);   // 처음 순간 짙은 핵
  for (let i = 0; i < 8; i++) {                                    // 그림자 조각
    const r = rng(o.seed, i + 30), a = r.range(0, TAU), k = clamp(t / 0.4), d = R * (0.4 + 1.1 * ease.outCubic(k));
    if (k >= 1) continue; px(p, Math.cos(a) * d, Math.sin(a) * d * 0.8, i % 2 ? C[1] : C[3], 1 - k);
    px(p, Math.cos(a) * (d - 1), Math.sin(a) * (d - 1) * 0.8, C[2], (1 - k) * 0.6);
  }
}
