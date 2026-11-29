// 회귀의 들판 — 프리스트 연성 결박진 빛 사슬(회차 110 C5): 원 둘레 매듭점에서 빛 사슬이 솟아 적에게 뻗어 감고 조여짐 (끌어당김 없음) (Claude)
// 원점 = 둘레 매듭점, +x 60칸 끝 = 묶을 적 (게임 rot·sx = 거리/60, 적마다 1번) / 사슬 고리 = 가로·세로로 번갈아 놓인 금빛 고리, 끝에 적을 감는 짧은 고리 둘
import { fit, clamp, ease } from "../../core/index.js";
import { GD, LW, px } from "./pri-pal.js";
export const meta = {
  name: "Priest light chain", desc: "A chain of golden light links shoots from a knot on the circle to the enemy, loops around it and pulls taut with a shiver.",
  tags: ["game", "chain", "bind"], size: [84, 28], origin: [6, 14], duration: 0.6, loop: false, fps: 30, bg: "ground",
  options: { len: 60 },
};
export function draw(p, t, o) {
  const G = fit(GD, 7), W = fit(LW, 5), L = o.len, go = ease.outCubic(clamp(t / 0.15)), al = 1 - clamp((t - 0.38) / 0.22), shiv = t > 0.15 && t < 0.3 ? Math.sin(t * 120) * 0.8 : 0;
  const n = Math.floor((L / 6) * go);
  for (let i = 0; i < n; i++) {                                                     // 사슬 고리 (6칸 간격, 번갈아 눕고 섬)
    const cx = 3 + i * 6, cy = shiv * Math.sin(i), flat = i % 2 === 0, rx = flat ? 3.4 : 2.2, ry = flat ? 1.6 : 2.6;
    for (let a = 0; a < Math.PI * 2; a += 0.25) px(p, cx + Math.cos(a) * rx, cy + Math.sin(a) * ry, Math.sin(a) < -0.3 ? W[3] : flat ? G[5] : G[4], al);
  }
  if (go >= 1) for (let j = 0; j < 2; j++) {                                        // 적을 감는 고리
    const k = clamp((t - 0.15 - j * 0.05) / 0.1), r = 9 - j * 2.5 - k * 1.5;
    for (let a = 0; a < Math.PI * 2 * k; a += 0.12) px(p, L + Math.cos(a + j) * r, Math.sin(a + j) * r * 0.6 + j * 2 - 1, j ? G[4] : G[6], al);
  }
  if (t < 0.12) p.glow(3, 0, 6, W[4], 0.5 * (1 - t / 0.12));
}
