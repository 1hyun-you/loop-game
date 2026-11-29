// 회귀의 들판 — 프리스트 빛 번개(회차 110 C5): 맡기는 기도 작은 번개 / big = 궁극기 심판 번개 (Claude)
// 화면 위쪽(-y)에서 꺾이며 내리꽂히는 흰빛 심지 + 금빛 겉줄기 + 하늘빛 번짐, 맞은 자리에 네 갈래 반짝임과 바닥 빛 흔적
// 원점 = 맞는 적, 높이 120칸(big 240칸) / big 맞는 자리 반경 40 (판정 반경과 같음)
import { fit, clamp, rng } from "../../core/index.js";
import { GD, LW, SK, px, beamPx, soft, glint } from "./pri-pal.js";
export const meta = {
  name: "Priest light bolt", desc: "A zigzag of white-gold light strikes down from above onto the target with a sky-blue haze, leaving a four-point glint and a light scorch; the big version is taller and wider.",
  tags: ["game", "lightning", "strike"], size: [96, 276], origin: [48, 252], duration: 0.3, loop: false, fps: 30, bg: "ground",
  options: { big: 0, seed: 2 },
};
export function draw(p, t, o) {
  const G = fit(GD, 7), W = fit(LW, 5), S = fit(SK, 5), B = !!o.big, H = B ? 240 : 120, k = clamp(t / meta.duration), r = rng(o.seed, 1);
  const pts = [[r.range(-10, 10), -H]]; for (let i = 1; i < 7; i++) pts.push([i < 6 ? r.range(-9, 9) * (B ? 1.4 : 1) : 0, -H * (1 - i / 6)]);
  const down = clamp(t / 0.05), al = t < 0.05 ? 1 : 1 - clamp((t - 0.05) / 0.22), wk = B ? 2.6 : 1.6;
  for (let i = 1; i < pts.length; i++) {
    if ((i - 1) / 6 > down) break;
    const [x0, y0] = pts[i - 1], [x1, y1] = pts[i];
    beamPx(p, x0, y0, x1, y1, wk * 2.2, (x, y, u, v) => px(p, x, y, v < 0.35 ? W[4] : v < 0.65 ? G[6] : G[4], al * (v > 0.65 ? 0.6 : 1)));
    p.glowLine(x0, y0, x1, y1, B ? 9 : 6, S[2], 0.3 * al);
  }
  if (t >= 0.04) {                                                             // 맞은 자리
    const q = clamp((t - 0.04) / 0.26);
    if (B) soft(p, 0, 0, 40 * (0.5 + 0.5 * q), W[3], 0.5 * (1 - q), 0.8);
    else soft(p, 0, 0, 12, G[5], 0.4 * (1 - q));
    glint(p, 0, 0, Math.round((B ? 12 : 7) * (1 - q * 0.6)), W[4], S[2], 1 - q);
    for (let i = 0; i < (B ? 10 : 6); i++) { const rr = rng(o.seed, i + 9), a = rr.range(0, Math.PI * 2), d = rr.range(4, B ? 30 : 12) * (0.4 + q); px(p, Math.cos(a) * d, Math.sin(a) * d * 0.7, i % 2 ? G[5] : S[2], 1 - q); }
  }
}
