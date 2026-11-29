// 회귀의 들판 — 프리스트 연성 금빛 촛대 빛 범위(회차 110 C5, 바닥 층 루프 10초): 촛대(그림 따로) 둘레의 따뜻한 빛 웅덩이 (Claude)
// 테두리 실선 없이 가장자리가 촛불처럼 일렁임, 가운데(촛대 자리) 밝고 바깥으로 옅음, 열기 알갱이가 위로 / 반경 70칸 = 게임 빛 반경 70
import { fit, TAU, noise } from "../../core/index.js";
import { GD, LW, px } from "./pri-pal.js";
export const meta = {
  name: "Priest candle glow", desc: "A warm pool of candlelight around the golden candlestand, its edge flickering like a flame with no outline, heat motes drifting up.",
  tags: ["game", "ground", "aura", "loop"], size: [160, 160], origin: [80, 80], duration: 1.0, loop: true, fps: 12, bg: "ground",
  options: { radius: 70 },
};
export function draw(p, t, o) {
  const G = fit(GD, 7), W = fit(LW, 5), R = o.radius, ph = t / meta.duration, E = Math.ceil(R + 6);
  for (let y = -E; y <= E; y++) for (let x = -E; x <= E; x++) {
    const d = Math.hypot(x, y), a = Math.atan2(y, x), edge = R * (0.96 + 0.035 * Math.sin(a * 5 + ph * TAU * 2) + 0.025 * Math.sin(a * 11 - ph * TAU * 3));
    if (d > edge) continue;
    const u = d / edge, al = 0.06 + 0.16 * (1 - u) * (1 - u) + (u > 0.86 ? 0.07 * (1 - (1 - u) / 0.14) : 0);
    px(p, x, y, u < 0.25 ? G[5] : G[4], al);
  }
  for (let i = 0; i < 8; i++) {                                                     // 열기 알갱이
    const u = (ph * 1.5 + i / 8) % 1, a = i * 2.39, d = R * (0.2 + 0.6 * ((i * 0.37) % 1)), x = Math.cos(a) * d + Math.sin(u * 8 + i) * 1.5, y = Math.sin(a) * d - u * 14;
    px(p, x, y, u < 0.5 ? G[6] : G[4], Math.sin(Math.PI * u) * 0.7);
  }
  p.glow(0, -14, 10, G[5], 0.22 + 0.06 * noise(ph * 8, 3));                         // 촛불 자리 빛 (촛대 그림 위쪽)
}
