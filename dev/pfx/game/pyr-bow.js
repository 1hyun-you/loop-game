// 회귀의 들판 — 연성 불씨살 (화염구 + 장궁) ① 불로 빚은 활: 화염술사 앞에 불꽃 활이 생겨 시위를 당겼다 놓고 흩어짐 (Claude, 회차 110 C1)
// 위에서 본 활(활 등이 +x 쪽으로 휨), +x = 쏘는 방향 / 원점 = 화염술사, s = 1 / 화살은 pyr-arrow
import { clamp, ease } from "../../core/index.js";
import { noiseFor, flameBlade, ember } from "../fire/_lib.js";
import { HOT, EMB, px } from "./pyr-pal.js";
export const meta = {
  name: "Pyro fire bow", desc: "A bow made of fire appears in front of the caster, its burning string drawn back and released with a snap, then the bow breaks into embers.",
  tags: ["game", "fire", "bow"], size: [52, 60], origin: [16, 30], duration: 0.36, loop: false, fps: 30, bg: "ground",
  options: { seed: 57 },
};
const NL = noiseFor(0);
export function draw(p, t, o) {
  const H = HOT(), E = EMB(), N = (r, s = 0, off = 0) => NL(t, r, s, off), born = ease.outCubic(clamp(t / 0.08)), gone = clamp((t - 0.22) / 0.14);
  const draw_ = t < 0.16 ? ease.outQuad(t / 0.16) : Math.max(0, 1 - (t - 0.16) / 0.04), H2 = 22 * born;   // 시위 당김 0~1, 0.16초에 놓음
  const bx = (y) => 12 - 7 * (y / 22) * (y / 22);                       // 활 등 곡선
  if (gone < 1) {
    for (let y = -H2; y <= H2; y += 0.5) { const x = bx(y); for (let s = -1; s <= 1; s += 0.5) px(p, x + s, y, Math.abs(s) < 0.6 ? H[1] : H[4], 1 - gone); }
    for (const sg of [-1, 1]) flameBlade(p, bx(H2 * sg), H2 * sg, -0.2, sg, 5 * (1 - gone), 1.6, 0, N, 3 + sg, H);
    const sx = bx(H2) - 12 * draw_;                                        // 시위: 양 끝 → 당긴 점
    for (let u = 0; u <= 1; u += 0.03) { const y = -H2 + 2 * H2 * u, x = bx(H2) + (sx - bx(H2)) * (1 - Math.abs(2 * u - 1)); px(p, x, y, H[3], 1 - gone); }
    p.glow(10, 0, 18, H[3], 0.3 * (1 - gone));
  }
  if (t > 0.16 && t < 0.22) p.glowLine(0, 0, 30, 0, 4, H[1], 0.6 * (1 - (t - 0.16) / 0.06));
  if (gone > 0) for (let i = 0; i < 10; i++) { const y = -H2 + 2 * H2 * (i + 0.5) / 10; ember(p, bx(y) + gone * 6, y - gone * 8, 1 - gone, 1, E, i + t * 30); }
}
