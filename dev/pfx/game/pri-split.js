// 회귀의 들판 — 프리스트 연성 갈라지는 빛살 분광(회차 110 C5): 화살이 맞은 자리에서 빛이 프리즘처럼 갈라져 옆 적에게 뻗는 가는 빛살 (Claude)
// 원점 = 맞은 적, +x 120칸 = 갈라져 맞는 적 (게임 rot·sx = 거리/120, 2줄기면 2번 재생) / 빛살 = 금빛 심지 + 하늘빛 겹줄이 살짝 벌어짐
// ray 0 = 맞은 자리 분광 반짝임만 (작은 다면 마름모 번쩍임, 화살 명중 1번)
import { fit, clamp, ease } from "../../core/index.js";
import { GD, LW, SK, px } from "./pri-pal.js";
export const meta = {
  name: "Priest prism split", desc: "Where the light arrow hits, a small faceted flash splits the light into thin golden rays fringed with sky blue that reach out to nearby enemies.",
  tags: ["game", "beam", "hit"], size: [140, 32], origin: [12, 16], duration: 0.26, loop: false, fps: 30, bg: "ground",
  options: { len: 120, ray: 1 },
};
export function draw(p, t, o) {
  const G = fit(GD, 7), W = fit(LW, 5), S = fit(SK, 5), L = o.len;
  if (t < 0.12) {                                                              // 분광 반짝임 (다면 마름모)
    const k = t / 0.12, r = 3 + 4 * ease.outCubic(k), al = 1 - k;
    for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) { const d = Math.abs(x) + Math.abs(y); if (d > r) continue;
      px(p, x, y, d < r * 0.4 ? W[4] : (x + y) % 2 ? S[2] : G[5], al * (d > r * 0.7 ? 0.6 : 1)); }
  }
  if (!o.ray) return;
  const go = ease.outCubic(clamp(t / 0.08)), fade = clamp((t - 0.08) / 0.18);
  for (let x = 4; x <= L * go; x++) {
    const u = x / L, spread = 0.4 + u * 2.2, al = (1 - fade) * (1 - u * 0.3);
    px(p, x, 0, u > 0.9 ? W[4] : G[6], al); px(p, x, -spread, S[2], al * 0.65); px(p, x, spread, G[4], al * 0.65);
  }
  if (go >= 1) { p.glow(L, 0, 6, G[5], 0.4 * (1 - fade)); px(p, L, 0, W[4], 1 - fade); }
}
