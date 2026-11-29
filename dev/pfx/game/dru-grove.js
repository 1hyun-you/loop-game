// 회귀의 들판 — 드루이드 숲의 부름(인물 각성 B 궁극기, 0.80 가안, 바닥 층 루프): 반경 R 둘레에 나무 수관이 둘러서고, 안쪽은 옅은 숲 그늘·햇빛 얼룩·떨어지는 잎 (Claude, 회차 110)
// 원점 = 숲 가운데(자리 고정), R칸(게임 200 ≈ 160칸), 게임에서 life 8초·시작 grow(0→1 0.4초)는 sx·sy 또는 투명도로
// 안쪽 그늘은 실제 반투명 0.1 정도 → 적·캐릭터를 가리지 않음, 수관은 테두리에만
import { fit, rng, TAU } from "../../core/index.js";
import { LF, BR, PL, px, leaf } from "./dru-pal.js";
export const meta = {
  name: "Druid forest call", desc: "A ring of tree crowns grows around a wide area; inside, faint forest shade, drifting sun flecks and falling leaves.",
  tags: ["game", "ground", "loop"], size: [352, 352], origin: [176, 176], duration: 2, loop: true, fps: 15, bg: "ground",
  options: { R: 160, seed: 37 },
};
export function draw(p, t, o) {
  const G = fit(LF, 7), B = fit(BR, 7), Y = fit(PL, 6), R = o.R, ph = (t / meta.duration) * TAU;
  p.disc(0, 0, R, G[1], d => (d > 0.9 ? 0.22 : 0.1));   // 숲 그늘 (가장자리 조금 짙게)
  for (let i = 0; i < 10; i++) { const r = rng(o.seed, i), a = r.range(0, TAU) + Math.sin(ph + i) * 0.03, d = R * r.range(0.1, 0.8);   // 햇빛 얼룩 (흔들림)
    p.disc(Math.cos(a) * d, Math.sin(a) * d, r.range(6, 12), Y[3], dd => 0.07 * (1 - dd) * (0.7 + 0.3 * Math.sin(ph * 2 + i))); }
  for (let i = 0; i < 26; i++) { const r = rng(o.seed, i + 40), a = r.range(0, TAU), d = R * Math.sqrt(r.range(0.02, 0.85)), x = Math.cos(a) * d, y = Math.sin(a) * d;   // 풀 포기
    for (let k = -1; k <= 1; k++) { const sw = Math.sin(ph + i) * 0.6; for (let s = 0; s < 4; s++) px(p, x + k * 1.5 + sw * s * 0.3 + k * s * 0.3, y - s, s > 2 ? G[5] : G[3], 0.85); } }
  // 둘레 수관: 위에서 본 둥근 나무 꼭대기 (왼쪽 위 밝음), 줄기 그늘
  const n = 16;
  for (let i = 0; i < n; i++) { const r = rng(o.seed, i + 90), a = (i / n) * TAU + r.range(-0.08, 0.08), d = R * r.range(0.94, 1.04), x = Math.cos(a) * d, y = Math.sin(a) * d, cr = r.range(11, 15);
    const sw = Math.sin(ph + i * 0.9) * 0.8;
    p.disc(x + 4, y + 5, cr, G[0], dd => 0.4 * (1 - dd));                  // 그림자
    for (let k = 0; k < 4; k++) { const ca = (k / 4) * TAU + i, cx = x + Math.cos(ca) * cr * 0.4 + sw, cy = y + Math.sin(ca) * cr * 0.35, rr = cr * 0.62;
      for (let yy = -rr; yy <= rr; yy++) for (let xx = -rr; xx <= rr; xx++) { const e = Math.hypot(xx, yy) / rr; if (e > 1) continue; const lt = (xx + yy) / rr;
        px(p, cx + xx, cy + yy, e > 0.85 ? G[1] : lt < -0.6 ? G[5] : lt < 0 ? G[4] : G[3]); } }
    if (i % 4 === 0) { px(p, x - 3 + sw, y - 4, Y[3]); px(p, x - 2 + sw, y - 4, Y[2]); }   // 수관 속 작은 꽃
    for (let k = 0; k < 3; k++) px(p, x + 2 + k, y + cr * 0.7, B[2], 0.9); }
  // 떨어지는 잎 (천천히 비스듬히)
  for (let i = 0; i < 14; i++) { const r = rng(o.seed, i + 200), u = ((t / meta.duration) + r.next()) % 1, a = r.range(0, TAU), d = R * r.range(0.2, 0.95);
    const x = Math.cos(a) * d + Math.sin(u * TAU * 2 + i) * 5, y = Math.sin(a) * d - 20 + u * 30, al = Math.sin(Math.PI * u);
    leaf(p, x, y, u * 6 + i, 2.2, 1.1, [G[2], G[4], G[6]], al); }
}
