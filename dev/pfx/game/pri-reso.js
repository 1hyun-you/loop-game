// 회귀의 들판 — 프리스트 무기 각성 A 공명(회차 110 C5): 맞은 적마다 작은 울림 — 가운데 반짝임 + 8조각으로 끊긴 금빛 고리가 돌며 번짐 (Claude)
// 축복의 종 음파(이어진 떨림 띠)와 구분: 끊긴 조각 고리·조각 끝 흰빛 점 / 반지름 70칸 = 게임 반경 70 (일제 발동 105는 s 1.5)
import { fit, clamp, ease } from "../../core/index.js";
import { GD, LW, SK, px, ringPx, glint } from "./pri-pal.js";
export const meta = {
  name: "Priest resonance", desc: "A bright glint on the struck enemy, then a golden ring broken into eight chime pieces spins outward.",
  tags: ["game", "hit", "wave"], size: [156, 156], origin: [78, 78], duration: 0.34, loop: false, fps: 30, bg: "ground",
  options: { radius: 70 },
};
export function draw(p, t, o) {
  const G = fit(GD, 7), W = fit(LW, 5), S = fit(SK, 5), k = clamp(t / meta.duration), R = o.radius * (0.2 + 0.8 * ease.outQuart(k)), al = 1 - k * k, spin = k * 0.6;
  ringPx(p, 0, 0, R, 2.2, (x, y, v, a) => {
    const u = (((a + spin) / (Math.PI * 2)) * 8 % 1 + 1) % 1; if (u > 0.62) return;   // 8조각
    px(p, x, y, v > 0.2 ? W[2] : G[4], al * (Math.abs(v) > 0.6 ? 0.6 : 0.95));
  });
  for (let i = 0; i < 8; i++) { const a = ((i + 0.62) / 8) * Math.PI * 2 - spin; px(p, Math.cos(a) * R, Math.sin(a) * R, W[4], al); }   // 조각 끝 흰빛
  if (t < 0.14) glint(p, 0, 0, Math.round(7 * (1 - t / 0.14)) + 2, W[4], S[2], 1 - t / 0.14);
}
