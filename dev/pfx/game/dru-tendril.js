// 회귀의 들판 — 드루이드 얽는 덩굴(발현 A, 0.80 가안): 솟은 자리에서 옆 적까지 땅을 기어 뻗는 줄기, 끝에서 고리로 감김 (Claude, 회차 110)
// 원점 = 처음 솟은 자리, +x 끝(len칸) = 옆 적 발밑, 게임에서 각도(dir)·길이 배율(sx = 거리 ÷ len×1.25)을 정함
import { fit, clamp, ease, rng } from "../../core/index.js";
import { LF, BR, PL, px, stem, barb, leaf } from "./dru-pal.js";
export const meta = {
  name: "Druid tendril", desc: "A vine creeps along the ground from one target to the next and coils up at the end.",
  tags: ["game", "nature", "line"], size: [76, 36], origin: [6, 22], duration: 0.55, loop: false, fps: 30, bg: "ground",
  options: { len: 56, bear: 0, seed: 7 },
};
export function draw(p, t, o) {
  const G = fit(LF, 7), B = fit(BR, 7), Y = fit(PL, 6), C = o.bear ? B : G, L = o.len, W = o.bear ? 3 : 1.9;
  const g = ease.outCubic(clamp(t / 0.16)), al = 1 - clamp((t - 0.4) / 0.15), pts = [];
  for (let k = 0; k <= 20; k++) { const u = (k / 20) * g; pts.push([L * u, Math.sin(u * 9 + o.seed) * 2.2 * Math.sin(Math.PI * u)]); }
  stem(p, pts, u => W * (1 - u * 0.3), (u, e, dx, dy) => (e > 0.75 ? C[2] : dy < 0 ? C[6] : C[4]), al);
  for (let k = 2; k < 20; k += 3) { const [x, y] = pts[k], [x1, y1] = pts[k + 1]; barb(p, x, y, Math.atan2(y1 - y, x1 - x) + (k % 2 ? 1.2 : -1.2), 2, C[5], al); }
  for (let k = 5; k < 18; k += 6) { const [x, y] = pts[k]; leaf(p, x, y - 2.5, -1.1 + k * 0.2, 2.6, 1.3, [G[2], G[4], G[6]], al); }
  if (g < 1) { const [x, y] = pts[20]; px(p, x, y, Y[4], 0.9); p.glow(x, y, 3, Y[3], 0.3); return; }   // 뻗는 끝 (꽃가루 점)
  // 끝: 적 발밑에서 위로 감기는 작은 고리 2바퀴
  const c = ease.outBack(clamp((t - 0.16) / 0.12));
  const coil = []; for (let k = 0; k <= 16; k++) { const u = k / 16, a = u * 6.283 * 1.6; coil.push([L + Math.cos(a) * 4 * (1 - u * 0.3), Math.sin(a) * 2 - 14 * u * c]); }
  stem(p, coil, W * 0.9, (u, e, dx, dy) => (Math.sin(u * 10) > 0 ? C[4] : C[2]), al);
  if (t > 0.26 && t < 0.38) { const k = (t - 0.26) / 0.12; px(p, L, -14 * c - 1, Y[5], 1 - k); p.glow(L, -14 * c, 3, Y[3], 0.3 * (1 - k)); }
  for (let i = 0; i < 4; i++) { const r = rng(o.seed, i), k = clamp((t - 0.16) / 0.25); if (k > 0 && k < 1) px(p, L + r.range(-6, 6) * k, r.range(-3, 2) - 4 * Math.sin(Math.PI * k), C[4], 1 - k); }
}
