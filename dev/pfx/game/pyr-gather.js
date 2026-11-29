// 회귀의 들판 — 불꽃 모으기 (0.3초): 주변 불씨가 소용돌이치며 몸으로 빨려 들어와 한 점에서 번쩍 (Claude, 회차 110 C1)
// 쓰는 곳: 화염 해방 앞 0.25초 모으기, 불사조 소환(몸 주위 불꽃이 모여 불사조) / 원점 = 화염술사
import { clamp, ease, rng, TAU } from "../../core/index.js";
import { solid, soft } from "../fire/_lib.js";
import { HOT, px } from "./pyr-pal.js";
export const meta = {
  name: "Pyro gather", desc: "Embers and little flames swirl in from all around and are drawn into the caster, meeting in a bright golden point.",
  tags: ["game", "fire", "charge"], size: [100, 100], origin: [50, 50], duration: 0.32, loop: false, fps: 30, bg: "ground",
  options: { radius: 40, seed: 81 },
};
export function draw(p, t, o) {
  const H = HOT(), R = o.radius;
  for (let i = 0; i < 12; i++) {
    const r = rng(o.seed, i), a0 = r.range(0, TAU), k = ease.inCubic(clamp(t / r.range(0.22, 0.28))); if (k >= 1) continue;
    const d = R * r.range(0.7, 1) * (1 - k), a = a0 + k * 2.2;
    for (let j = 0; j < 5; j++) { const dd = d + j * 2.2 * (1 - k * 0.5), aa = a - j * 0.09; px(p, Math.cos(aa) * dd, Math.sin(aa) * dd, j === 0 ? H[1] : j < 3 ? H[3] : H[5], 1 - j * 0.18); }
    solid(p, Math.cos(a) * d, Math.sin(a) * d, 1.2, H[2]); p.glow(Math.cos(a) * d, Math.sin(a) * d, 4, H[3], 0.3);
  }
  const c = clamp((t - 0.16) / 0.1), f = 1 - clamp((t - 0.27) / 0.05); if (c > 0 && f > 0) { soft(p, 0, 0, 3 + c * 7, H[1], 0.8 * f); p.glow(0, 0, 10 + c * 14, H[1], 0.6 * c * f); }
}
