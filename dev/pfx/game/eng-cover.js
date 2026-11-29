// 회귀의 들판 — 엔지니어 엄호 사격 조준 표시 (Claude, 회차 110 C3): 캐릭터에게 바짝 붙은 적(반경 60)을 기계가 먼저 쏠 때, 그 적 위 (0.35초, 적 따라가기)
// 파란 조준 꺾쇠 4개가 바깥에서 적 둘레로 '착' 좁혀 들고 가운데 십자 눈금이 한 번 반짝 / 도적 잠행 표식(머리 위 청록 마름모)과 구분
import { clamp, ease } from "../../core/index.js";
import { pal, px } from "./eng-pal.js";
export const meta = {
  name: "Engineer cover lock", desc: "Four blue targeting brackets snap inward around an enemy pressing the hero, with a brief crosshair tick at the center.",
  tags: ["game", "marker"], size: [56, 56], origin: [28, 28], duration: 0.35, loop: false, fps: 30, bg: "ground",
  options: { radius: 10 },
};
export function draw(p, t, o) {
  const P = pal(), k = ease.outBack(clamp(t / 0.12)), f = clamp((t - 0.22) / 0.13), r = o.radius + 3 + (1 - k) * 12, L = 4;
  for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const x = sx * r, y = sy * r;
    for (let d = 0; d <= L; d += 0.5) { px(p, x - sx * d, y, P.B[4], 1 - f); px(p, x, y - sy * d, P.B[4], 1 - f); } px(p, x, y, P.B[6], 1 - f); }
  if (t > 0.1 && t < 0.24) { for (let d = -2; d <= 2; d += 0.5) { px(p, d, 0, P.B[5], 0.8); px(p, 0, d, P.B[5], 0.8); } p.glow(0, 0, 5, P.B[3], 0.4); }
}
