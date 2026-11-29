// 회귀의 들판 — 사령술사 인물 각성 A 궁극기 영혼 방출 시작(0.6초): 등불 뚜껑이 튀어 열리며 작은 영혼들이 분수처럼 쏟아져 사방으로 흩어짐 (Claude, 회차 110)
// 원점 = 등불 / 이어지는 날아가는 영혼 하나하나는 nec-mote (4초 동안 20개, 게임이 위치를 정함)
import { fit, clamp, ease, TAU, rng } from "../../core/index.js";
import { NV, SC, AS, px, flame } from "./nec-pal.js";
export const meta = {
  name: "Necro soul spill", desc: "The lantern lid springs open and a fountain of small souls spills up and out in every direction.",
  tags: ["game", "burst", "ult"], size: [84, 84], origin: [42, 46], duration: 0.6, loop: false, fps: 30, bg: "ground",
  options: { n: 12, seed: 23 },
};
export function draw(p, t, o) {
  const V = fit(NV, 7), S = fit(SC, 7), A = fit(AS, 7), f = 1 - clamp((t - 0.35) / 0.25);
  const lid = ease.outBack(clamp(t / 0.1)); for (let x = -3; x <= 3; x++) px(p, x + lid * 3, -5 - lid * 6, A[4], f);
  p.glow(0, -2, 14 * (1 - t), S[5], 0.8 * (1 - t / 0.6));
  for (let i = 0; i < o.n; i++) {                           // 분수처럼 위로 솟았다 퍼지는 작은 영혼
    const r = rng(o.seed, i), a = i / o.n * TAU + r.range(-0.2, 0.2), sp = r.range(24, 36), k = clamp(t / 0.5 - r.range(0, 0.15));
    if (k <= 0) continue; const e = ease.outCubic(k), x = Math.cos(a) * sp * e, y = Math.sin(a) * sp * e * 0.8 - Math.sin(Math.PI * k) * 12;
    flame(p, x, y, 1.6, 3.5, t * 25 + i, [V[5], S[3], S[4], S[6]], f);
    px(p, x - Math.cos(a) * 2, y - Math.sin(a) * 1.6 + 1, S[2], 0.5 * f);
  }
}
