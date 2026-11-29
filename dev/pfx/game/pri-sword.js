// 회귀의 들판 — 프리스트 연성 성검(회차 110 C5): 빛의 검(무기 그림 없음)이 곁을 110도 휩쓸고 지나간 자리에 금빛 초승달 잔광 (Claude)
// 원점 = 프리스트, +x = 휘두르는 가운데 방향 (게임 rot), 사거리 86칸 / 칼날 = 곧은 흰빛 심지 + 금빛 테, 끝에 하늘빛 반짝임
// 광전사 붉은 베기·도적 은빛 칼자국과 색·곧은 빛 칼날로 구분 / big = 일제 발동(굵고 밝게, 범위는 s 1.5)
import { fit, clamp, ease } from "../../core/index.js";
import { GD, LW, SK, px, beamPx, glint } from "./pri-pal.js";
export const meta = {
  name: "Priest holy sword sweep", desc: "A straight blade of white-gold light sweeps 110 degrees beside the priest, leaving a golden crescent afterglow and a sky glint at the tip.",
  tags: ["game", "slash", "sweep"], size: [196, 196], origin: [98, 98], duration: 0.32, loop: false, fps: 30, bg: "ground",
  options: { radius: 86, arc: 110, big: 0 },
};
export function draw(p, t, o) {
  const G = fit(GD, 7), W = fit(LW, 5), S = fit(SK, 5), R = o.radius, h = (o.arc / 360) * Math.PI, B = !!o.big;
  const sw = ease.outCubic(clamp(t / 0.13)), cur = -h + 2 * h * sw, fade = clamp((t - 0.1) / 0.22);
  // 초승달 잔광: 지나간 각도만, 바깥이 굵고 밝음, 칼날에서 멀수록 옅음
  const E = Math.ceil(R + 2);
  for (let y = -E; y <= E; y++) for (let x = -E; x <= E; x++) {
    const d = Math.hypot(x, y), a = Math.atan2(y, x); if (a < -h || a > cur || d > R || d < 14) continue;
    const behind = (cur - a) / (2 * h + 1e-6), wv = (B ? 22 : 16) * (1 - behind * 0.8), v = (R - d) / wv; if (v > 1) continue;
    const al = (1 - fade) * (1 - behind) * (v < 0.25 ? 0.95 : 0.55 * (1 - v));
    px(p, x, y, v < 0.18 ? W[4] : v < 0.45 ? G[5] : G[3], al);
  }
  if (t < 0.16) {                                                             // 칼날
    const ux = Math.cos(cur), uy = Math.sin(cur), al = 1 - clamp((t - 0.12) / 0.04);
    beamPx(p, ux * 16, uy * 16, ux * R, uy * R, B ? 3.2 : 2.4, (x, y, u, v) => px(p, x, y, v < 0.4 ? W[4] : G[5], al * (u > 0.92 ? 0.8 : 1)));
    p.glowLine(ux * 16, uy * 16, ux * R, uy * R, B ? 8 : 5, G[5], 0.3 * al);
    glint(p, Math.round(ux * R), Math.round(uy * R), B ? 6 : 4, W[4], S[2], al);
  }
}
