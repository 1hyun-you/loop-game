// 회귀의 들판 — 프리스트 기도 단계 빛 입자(회차 110 C5, 루프): 여신 자리 둘레에서 빛 알갱이가 천천히 빨려 듦, 단계(lv 0~2)마다 수·밝기 증가 (Claude)
// hold = 넘치는 기도 4단계 모으는 중: 알갱이가 빠르게 좁게 돌고 가운데가 깜빡임 / 원점 = 여신 자리, 따라감(fol + oy)
import { fit, rng } from "../../core/index.js";
import { GD, LW, SK, px, soft } from "./pri-pal.js";
export const meta = {
  name: "Priest prayer motes", desc: "Motes of light drift slowly into the goddess above the priest's head, more and brighter at each prayer stage; the hold version spins tight and flickers.",
  tags: ["game", "aura", "loop"], size: [96, 96], origin: [48, 48], duration: 1.0, loop: true, fps: 20, bg: "ground",
  options: { lv: 1, hold: 0, seed: 5 },
};
export function draw(p, t, o) {
  const G = fit(GD, 7), W = fit(LW, 5), S = fit(SK, 5), H = !!o.hold, lv = H ? 3 : Math.max(0, Math.min(2, o.lv | 0)), n = 4 + lv * 4, ph = t / meta.duration;
  soft(p, 0, 0, 10 + lv * 5, G[4], 0.08 + lv * 0.05 + (H ? 0.08 * (0.5 + 0.5 * Math.sin(ph * Math.PI * 12)) : 0));
  for (let i = 0; i < n; i++) {
    const r = rng(o.seed, i), u = (ph * (H ? 2 : 1) + i / n) % 1, a = r.range(0, Math.PI * 2) + u * (H ? 5 : 1.4), d = (H ? 18 : 30 + lv * 4) * (1 - u);
    const x = Math.cos(a) * d, y = Math.sin(a) * d * 0.75 + (H ? 0 : 6 * (1 - u)), al = Math.sin(Math.PI * u) * (0.5 + lv * 0.17);
    px(p, x, y, u > 0.7 ? W[4] : lv >= 2 && i % 3 === 0 ? S[2] : G[5], al);
  }
  if (H && Math.sin(ph * Math.PI * 12) > 0.3) { px(p, 0, 0, W[4], 1); px(p, 1, 0, G[6], 0.8); px(p, -1, 0, G[6], 0.8); px(p, 0, 1, G[6], 0.8); px(p, 0, -1, G[6], 0.8); }
}
