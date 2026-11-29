// 회귀의 들판 — 프리스트 3단계 0.3초 모으기(회차 110 C5): 머리 위 여신 자리로 빛 알갱이가 소용돌이치며 빨려 들고 마지막에 점 하나로 번쩍 (Claude)
// 원점 = 여신 자리(프리스트 머리 위 약 40), 따라감(fol + oy) / 축복 일제 발동 빛 파동(pri-pray) 직전에 재생
import { fit, clamp, ease, rng } from "../../core/index.js";
import { GD, LW, SK, px, glint } from "./pri-pal.js";
export const meta = {
  name: "Priest gathering", desc: "Motes of golden light spiral into a single point above the priest's head, ending in a small bright flash.",
  tags: ["game", "charge", "light"], size: [96, 96], origin: [48, 48], duration: 0.36, loop: false, fps: 30, bg: "ground",
  options: { radius: 40, seed: 3 },
};
export function draw(p, t, o) {
  const G = fit(GD, 7), W = fit(LW, 5), S = fit(SK, 5), k = clamp(t / 0.3);
  for (let i = 0; i < 14; i++) {
    const r = rng(o.seed, i), a0 = r.range(0, Math.PI * 2), d0 = o.radius * r.range(0.6, 1), kk = clamp(k * r.range(1, 1.3));
    for (let s = 0; s < 4; s++) {                                     // 꼬리 3칸
      const q = Math.max(0, kk - s * 0.04), d = d0 * (1 - ease.inQuad(q)), a = a0 + q * 2.4;
      if (q >= 1) continue;
      px(p, Math.cos(a) * d, Math.sin(a) * d * 0.8, s ? G[4] : (i % 3 ? G[6] : W[4]), (1 - s * 0.28) * (0.4 + 0.6 * q));
    }
  }
  p.glow(0, 0, 6 + 10 * k, G[5], 0.35 * k);
  if (t > 0.27) { const f = clamp((t - 0.27) / 0.09); glint(p, 0, 0, Math.round(4 + 6 * f), W[4], S[2], 1 - f * 0.6); }
}
