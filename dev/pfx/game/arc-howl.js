// 회귀의 들판 — 궁수 연성 우는살 소리 고리(0.45초): 꽂힌 자리에서 끊어진 소리 물결 3겹이 톱니처럼 떨리며 퍼짐 + 떨리는 꽂힌 화살 (Claude, 회차 110 C2)
// 규칙: 꽂힌 자리에서 큰 소리 고리가 퍼짐(반경 140 → 112칸) — 궁수 효과 중 고리는 이것 하나뿐, 끊긴 조각·톱니 떨림으로 광전사(밝은 실선)·도적(먹색 물결)과 구분
// 원점 = 꽂힌 자리
import { clamp, ease, TAU } from "../../core/index.js";
import { cols, px } from "./arc-pal.js";
export const meta = {
  name: "Archer whistle howl", desc: "Three broken, jagged sound rings burst out from where the whistling arrow stuck, the arrow trembling at the center.",
  tags: ["game", "wave", "ground"], size: [240, 240], origin: [120, 120], duration: 0.45, loop: false, fps: 30, bg: "ground",
  options: { R: 112 },
};
export function draw(p, t, o) {
  const S = cols(), L = S.LG, A = S.AW, W = S.WD, R = o.R;
  for (let j = 0; j < 3; j++) {
    const k = clamp((t - j * 0.06) / (meta.duration - 0.12)); if (k <= 0 || k >= 1) continue;
    const r = R * (0.12 + 0.88 * ease.outCubic(k)), al = (1 - k) * (j ? 0.6 : 0.9), seg = 14 + j * 4, off = j * 0.4;
    for (let a = 0; a < TAU; a += 0.7 / r) {
      const sg = ((a + off) / TAU * seg) % 1; if (sg > 0.62) continue;                      // 끊어진 조각
      const z = (Math.floor(a * r / 2.2) % 2 ? 1 : -1) * 1.4 * (1 - k);                    // 톱니 떨림
      const x = Math.cos(a) * (r + z), y = Math.sin(a) * (r + z);
      px(p, x, y, j ? L[4] : sg < 0.15 ? A[3] : L[5], al);
      if (!j) px(p, Math.cos(a) * (r + z - 1.2), Math.sin(a) * (r + z - 1.2), L[3], al * 0.6);
    }
  }
  const sh = Math.sin(t * 90) * (1 - clamp(t / 0.35));                                     // 떨리는 꽂힌 화살
  for (let s = -2; s <= 2; s++) { px(p, s + sh, 0, Math.abs(s) > 1 ? L[5] : A[3]); px(p, sh, s, Math.abs(s) > 1 ? L[4] : A[3]); }
  px(p, sh, 0, W[4]);
  if (t < 0.1) p.glow(0, 0, 14, L[5], 0.5 * (1 - t / 0.1));
}
