// 회귀의 들판 — 도적 연성 숨죽인 파문(0.78, 바닥 층): 소리 없이 일렁이는 어두운 물결이 퍼짐 (back = 되돌아오며 좁아짐) (Claude, 회차 108)
// 광전사 고리(밝은 붉은 실선 고리)와 구분: 굽이치는 먹색 물결 + 뒤따르는 잔물결, 밝은 색은 물결 마루 몇 점뿐
import { fit, clamp, ease, TAU } from "../../core/index.js";
import { SH, TL, px } from "./rog-pal.js";
export const meta = {
  name: "Rogue silent ripple", desc: "A dark wavering ripple spreads without a sound, two fainter ripples trailing it; the back version folds inward.",
  tags: ["game", "ground", "wave"], size: [248, 248], origin: [124, 124], duration: 0.45, loop: false, fps: 30, bg: "ground",
  options: { radius: 112, back: 0 },
};
export function draw(p, t, o) {
  const K = fit(SH, 7), T = fit(TL, 5), R = o.radius, k = clamp(t / meta.duration), g = o.back ? 1 - ease.inOutQuad(k) * 0.8 : 0.15 + 0.85 * ease.outCubic(k);
  for (let j = 0; j < 3; j++) {
    const r = R * g * (1 - j * 0.18), al = (1 - k * 0.8) * (j ? 0.45 / j : 0.85), w = j ? 1.2 : 2.4;
    if (r < 4) continue;
    const step = 0.8 / r;
    for (let a = 0; a < TAU; a += step) {
      const rr = r + Math.sin(a * 9 + t * 18 + j) * 2.2;
      for (let s = -w; s <= w; s += 0.6) { const x = Math.cos(a) * (rr + s), y = Math.sin(a) * (rr + s);
        px(p, x, y, s < -w * 0.4 ? K[4] : K[1], al * (Math.abs(s) > w * 0.7 ? 0.6 : 1)); }
      if (!j && Math.sin(a * 9 + t * 18) > 0.97) px(p, Math.cos(a) * (rr - w), Math.sin(a) * (rr - w), T[2], al);
    }
  }
}
