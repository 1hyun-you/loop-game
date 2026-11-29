// 회귀의 들판 — 엔지니어 탄 (Claude, 회차 110 C3, 루프): 진행 방향 +x, 날아가는 위치는 게임 인스턴스 vx·vy 또는 따라가기
// kind: bullet(포탑 총알 = 구리 탄두 + 짧은 예광 줄) · bolt(쇠뇌 쇠살 = 굵은 쇠막대 + 구리 깃 + 바람 줄) · shell(대구경 포탄 = 철 포탄 + 구리 띠 + 짧은 연기)
//       big(결전 병기 대형 포탄 = 큰 포탄 + 뒤 파란 점화빛 + 굵은 연기 꼬리) · melt(용광로 쇳물 덩이 = 출렁이는 쇳물 + 뒤로 떨어지는 방울)
import { clamp, rng, TAU } from "../../core/index.js";
import { pal, px, bar } from "./eng-pal.js";
export const meta = {
  name: "Engineer projectile", desc: "Machine-fired rounds seen from above: copper tracer bullet, heavy iron crossbow bolt, banded shell, giant cannon shell with a smoke tail, or a wobbling glob of molten metal.",
  tags: ["game", "projectile", "loop"], size: [72, 32], origin: [52, 16], duration: 0.2, loop: true, fps: 30, bg: "ground",
  options: { kind: "bullet", seed: 5 },
};
export function draw(p, t, o) {
  const P = pal(), ph = t / meta.duration, k = o.kind;
  if (k === "bullet") {
    bar(p, -12, 0, -2, 0, 1, (u) => (u > 0.6 ? P.C[4] : P.C[2]), 0.55);           // 예광 줄 (반투명)
    px(p, 0, 0, P.C[6]); px(p, -1, 0, P.C[5]); px(p, 1, 0, P.C[4]); px(p, 0, -1, P.C[4]); px(p, 0, 1, P.C[3]);
    p.glow(0, 0, 4, P.H[4], 0.35);
  } else if (k === "bolt") {
    for (let i = 0; i < 3; i++) { const y = (i - 1) * 4, x0 = -26 - ((ph * 12 + i * 5) % 12); bar(p, x0, y, x0 + 7, y, 1, P.F[4], 0.35); }   // 바람 줄
    bar(p, -16, 0, 2, 0, 2, (u, s) => (s < 0 ? P.F[5] : P.F[3]), 1);                // 쇠막대
    for (let s = -2; s <= 2; s++) px(p, 3 - Math.abs(s), s, Math.abs(s) < 1 ? P.F[6] : P.F[4]);   // 화살촉
    px(p, 5, 0, P.F[5]);
    for (const sg of [-1, 1]) bar(p, -16, sg, -12, sg * 4, 1, P.C[3], 1);           // 구리 깃
  } else if (k === "shell" || k === "big") {
    const B = k === "big", rx = B ? 7 : 3.5, ry = B ? 5 : 2.6;
    for (let i = 0; i < (B ? 7 : 3); i++) { const r = rng(o.seed, i), q = (ph + i / (B ? 7 : 3)) % 1, x = -rx - 3 - q * (B ? 40 : 14);   // 연기 꼬리
      p.disc(x, r.range(-1, 1) * ry * 0.5, (B ? 4 : 1.8) * (0.7 + q), (d) => (d < 0.5 ? P.S[4] : P.S[2]), 0.5 * (1 - q)); }
    if (B) p.glow(-rx - 1, 0, 8, P.B[3], 0.6), px(p, -rx - 1, 0, P.B[5]);            // 뒤 점화빛 (포인트색)
    for (let y = -ry; y <= ry; y += 0.5) for (let x = -rx; x <= rx + 2; x += 0.5) { const q = (x / (x > 0 ? rx + 2 : rx)) ** 2 + (y / ry) ** 2; if (q > 1) continue;
      px(p, x, y, Math.abs(x + rx * 0.3) < (B ? 1.2 : 0.6) ? P.C[4] : y < -ry * 0.3 && x < rx * 0.6 ? P.F[5] : q > 0.6 ? P.F[2] : P.F[3]); }   // 철 포탄 + 구리 띠 + 왼쪽 위 밝은 면
  } else if (k === "melt") {
    for (let i = 0; i < 5; i++) { const r = rng(o.seed, i), q = (ph * 1.5 + i / 5) % 1;   // 뒤로 떨어지는 쇳물 방울
      px(p, -4 - q * 14, r.range(-2, 2) + q * 2, q < 0.4 ? P.H[5] : P.H[3], 1 - q); }
    for (let a = 0; a < TAU; a += 0.1) { const w = 3.6 + Math.sin(a * 3 + ph * TAU) * 0.6;
      for (let d = 0; d <= w; d += 0.5) { const x = Math.cos(a) * d * 1.15, y = Math.sin(a) * d; px(p, x, y, d < w * 0.35 ? P.H[6] : d < w * 0.7 ? P.H[4] : P.H[2]); } }
    p.glow(0, 0, 9, P.H[3], 0.5);
  }
}
