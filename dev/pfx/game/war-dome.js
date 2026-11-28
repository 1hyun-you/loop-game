// 회귀의 들판 — 칼무덤(0.75): 위에서 본 보호막식 돔 (루프, Claude, 회차 105 · 0.75 탑다운 보호막)
// 정원 막: 가장자리가 진하고 안쪽으로 갈수록 옅음, 왼쪽 위 반사광 초승달·오른쪽 아래 작은 반사광, 표면을 도는 빛, 가운데 꽂힌 칼과 그림자
import { fit, TAU, WHITE, hex } from "../../core/index.js";
export const meta = {
  name: "Sword grave dome", desc: "Top-down shield dome of red fighting spirit over a planted sword: a round membrane, dark-red rim fading to a faint centre, a highlight crescent at top-left and a small glint at bottom-right, light running around the rim.",
  tags: ["game", "aura", "loop"], size: [124, 124], origin: [62, 62], duration: 1, loop: true, fps: 20, bg: "ground",
  options: { palette: ["#1a0508", "#4a0c12", "#8a1420", "#c4202a", "#ee4a30", "#ff8a4a", "#ffd09a"], radius: 52, seed: 5 },
};
const STEEL = ["#2b2b33", "#5c5c6b", "#a4a4b2", "#e0e0ea"].map(hex);
export function draw(p, t, o) {
  const C = fit(o.palette, 7), ph = t * TAU, r = o.radius * (1 + 0.015 * Math.sin(ph * 2));
  // 막: 가장자리 진하고 안쪽 옅음 (가장자리로 갈수록 빠르게 진해짐)
  for (let y = -Math.ceil(r); y <= r; y++) for (let x = -Math.ceil(r); x <= r; x++) {
    const d = Math.hypot(x, y) / r; if (d > 1) continue;
    const e = d * d * d * d, c = d > 0.93 ? C[2] : C[3];
    p.blend(x, y, c, 0.06 + 0.42 * e);
    // 반사광: 왼쪽 위 초승달
    const hx = x + r * 0.28, hy = y + r * 0.28, hd = Math.hypot(hx, hy) / r;
    if (d < 0.9 && d > 0.62 && hd > 0.78 && x < 0 && y < 0) p.blend(x, y, C[6], 0.45 * (1 - Math.abs(d - 0.76) / 0.14));
  }
  // 테두리 2칸 (또렷), 테를 도는 밝은 빛
  for (let i = 0; i < 320; i++) {
    const a = (i / 320) * TAU, x = Math.cos(a) * r, y = Math.sin(a) * r, run = Math.cos(a - ph) > 0.93;
    p.blend(x, y, run ? C[6] : C[4], run ? 0.95 : 0.8); p.blend(x * 0.97, y * 0.97, C[2], 0.65);
  }
  // 오른쪽 아래 작은 반사광
  const gx = r * 0.5, gy = r * 0.52; p.blend(gx, gy, WHITE, 0.7); p.blend(gx - 1, gy, C[6], 0.6); p.blend(gx, gy - 1, C[6], 0.6); p.blend(gx - 2, gy + 1, C[5], 0.4);
  // 꽂힌 칼 (위에서 약간 비스듬히 본 모습) + 오른쪽 아래로 드리운 그림자
  for (let i = 0; i < 16; i++) p.blend(2 + i * 0.7, 3 + i * 0.55, C[0], 0.45 * (1 - i / 20));
  p.disc(0, 2, 3, C[0], 0.4);
  p.rect(-1, -16, 3, 18, STEEL[2]); p.rect(-1, -16, 1, 18, STEEL[3]); p.rect(1, -16, 1, 18, STEEL[1]);
  p.rect(-6, -18, 13, 3, C[3]); p.rect(-6, -18, 13, 1, C[5]);
  p.rect(-1, -25, 3, 7, STEEL[0]); p.rect(-2, -27, 5, 2, C[4]);
  p.glow(0, -18, 7, C[5], 0.25 + 0.1 * Math.sin(ph * 4));
}
