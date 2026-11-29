// 회귀의 들판 — 프리스트 하늘의 대종 울림(회차 110 C5, 바닥 층, 1초마다): 종 아래 바닥 전체가 크게 울림 — 넓고 부드러운 금빛 물결 띠가 굽이치며 번지고 띠 안쪽에 땅의 떨림 결 (Claude)
// 축복의 종 음파(가는 떨림 띠 + 소리 눈금)와 구분: 띠가 넓고 굽이침, 눈금 없음, 느림 / 반경 150칸
import { fit, clamp, ease } from "../../core/index.js";
import { GD, LW, px, ringPx } from "./pri-pal.js";
export const meta = {
  name: "Priest great bell toll", desc: "Under the great bell a wide soft golden band rolls outward with a wavering edge, the ground shivering in fine lines inside it.",
  tags: ["game", "ground", "wave", "ultimate"], size: [336, 336], origin: [168, 168], duration: 0.6, loop: false, fps: 24, bg: "ground",
  options: { radius: 150, last: 0 },
};
export function draw(p, t, o) {
  const G = fit(GD, 7), W = fit(LW, 5), k = clamp(t / meta.duration), R = o.radius * (0.3 + 0.7 * ease.outSine(k)), al = Math.sin(Math.PI * Math.min(1, k * 1.25)) * (o.last ? 1 : 0.8), w = 12 * (1 - k * 0.4);
  ringPx(p, 0, 0, R, w + 3, (x, y, v, a) => {
    const off = (Math.sin(a * 5 + k * 8) * 0.1 + Math.sin(a * 9 - k * 6) * 0.07); const vv = v - off; if (Math.abs(vv) > 1) return;
    const f = 1 - Math.abs(vv);
    px(p, x, y, vv > 0.5 ? (o.last ? W[4] : G[6]) : f > 0.6 ? G[5] : G[4], al * 0.42 * f);
  });
  for (let i = 0; i < 36; i++) {                                              // 띠 안쪽 땅의 떨림 결 (짧은 둘레 방향 선)
    const a = (i / 36) * Math.PI * 2, r = R - w - 6 - (i % 3) * 5, jit = Math.sin(t * 60 + i) * 1.2;
    if (r < 6) continue;
    for (let s = -4; s <= 4; s++) { const aa = a + s / r; px(p, Math.cos(aa) * (r + jit), Math.sin(aa) * (r + jit), G[3], al * 0.5 * (1 - Math.abs(s) / 5)); }
  }
}
