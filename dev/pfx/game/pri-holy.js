// 회귀의 들판 — 프리스트 연성 성화 불꽃 덩이(회차 110 C5, 루프): 흰빛 심지의 둥근 불꽃 덩이 + 뒤로 나부끼는 금빛 불꽃 혀 (Claude)
// +x = 날아가는 방향 (게임 rot), 기도 단계마다 커짐은 게임 s(공 반지름 6 → 9) / 화염술사 주황 불꽃과 구분: 흰빛·금빛만, 주황·빨강 없음
import { fit, TAU } from "../../core/index.js";
import { GD, LW, px } from "./pri-pal.js";
export const meta = {
  name: "Priest holy fire ball", desc: "A round ball of white-cored fire with golden tongues of flame streaming behind it.",
  tags: ["game", "projectile", "fire", "loop"], size: [40, 24], origin: [26, 12], duration: 0.2, loop: true, fps: 20, bg: "ground",
  options: { r: 6 },
};
export function draw(p, t, o) {
  const G = fit(GD, 7), W = fit(LW, 5), R = o.r, ph = (t / meta.duration) * TAU;
  for (let i = 0; i < 5; i++) {                                                   // 뒤로 나부끼는 불꽃 혀
    const off = (i - 2) * R * 0.32, L = R * (1.6 + 0.5 * Math.sin(ph + i * 1.7));
    for (let s = 0; s < L; s += 0.5) { const u = s / L, y = off * (1 - u * 0.5) + Math.sin(ph * 2 + u * 6 + i) * u * 1.5, w = (1 - u) * 1.4;
      for (let v = -w; v <= w; v += 0.5) px(p, -R * 0.4 - s, y + v, u < 0.3 ? G[6] : u < 0.7 ? G[5] : G[3], 0.9 * (1 - u)); }
  }
  for (let y = -R; y <= R; y++) for (let x = -R; x <= R; x++) { const d = Math.hypot(x, y) / R; if (d > 1) continue;
    px(p, x, y, d < 0.45 ? W[4] : d < 0.75 ? W[2] : G[5], d > 0.85 ? 0.8 : 1); }
  p.glow(0, 0, R * 2.2, G[5], 0.35);
}
