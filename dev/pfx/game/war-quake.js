// 회귀의 들판 — 대지 분쇄(0.75): 위에서 본 정원 모양 땅 갈라짐 (Claude, 회차 106)
// 가운데 움푹 팬 자리 → 사방으로 뻗는 갈라짐(붉게 달아오름) → 정원 테두리 갈라짐 → 바깥으로 튀는 파편 → 가장자리 흙먼지
import { Particles, P, Rng, fit, clamp, ease, TAU, WHITE } from "../../core/index.js";
export const meta = {
  name: "War quake", desc: "Top-down ground smash: a round dent, red-hot cracks racing out in every direction to a circular rim crack, chunks flung outward, a ring of dust at the edge.",
  tags: ["game", "impact", "ground"], size: [250, 250], origin: [125, 125], duration: 1.0, loop: false, fps: 30, bg: "ground",
  options: { palette: ["#1a0508", "#4a0c12", "#8a1420", "#c4202a", "#ee4a30", "#ff8a4a", "#ffd09a"], dust: ["#1c1610", "#33281c", "#4f3f2c", "#6e5a40", "#927a58", "#b89f78", "#dcc8a2"], radius: 104, seed: 7 },
};
export function create(o) {
  const C = fit(o.palette, 7), D = fit(o.dust, 7), R = new Rng(o.seed), RR = o.radius, ps = new Particles({ rng: R });
  // 갈라짐: 10갈래, 꺾이며 뻗고 일부는 가지를 침
  const cracks = [];
  for (let i = 0; i < 10; i++) {
    let a = (i / 10) * TAU + R.range(-0.2, 0.2), x = 0, y = 0; const pts = [[0, 0]], L = RR * R.range(0.8, 1.0), n = 7;
    for (let j = 1; j <= n; j++) { a += R.range(-0.35, 0.35); const s = L / n; x += Math.cos(a) * s; y += Math.sin(a) * s; pts.push([x, y]); }
    cracks.push({ pts, w: R.range(1.6, 2.6) });
    if (R.next() < 0.6) { const k = 2 + Math.floor(R.next() * 3), b = pts[k], ba = a + (R.next() < 0.5 ? 0.7 : -0.7), bl = L * 0.3; cracks.push({ pts: [b, [b[0] + Math.cos(ba) * bl * 0.5, b[1] + Math.sin(ba) * bl * 0.5], [b[0] + Math.cos(ba + 0.2) * bl, b[1] + Math.sin(ba + 0.2) * bl]], w: 1.1, br: k / n }); }
  }
  const chunks = Array.from({ length: 26 }, () => { const a = R.range(0, TAU), d = R.range(0.15, 0.55) * RR; return { a, d, v: R.range(0.35, 0.6) * RR, s: R.range(1.5, 3.5), c: R.next() < 0.5 ? D[2] : D[3] }; });
  let t = 0, dust = false;
  return {
    update(dt) {
      t += dt;
      if (!dust && t > 0.18) { dust = true; for (let i = 0; i < 70; i++) { const a = R.range(0, TAU), r = RR * R.range(0.9, 1.05), s = R.range(15, 45); ps.spawn(P.DUST, Math.cos(a) * r, Math.sin(a) * r, Math.cos(a) * s, Math.sin(a) * s, R.range(0.45, 0.8), D[R.next() < 0.5 ? 4 : 5], R.range(1.5, 3)); } }
      ps.update(dt);
    },
    draw(p) {
      const grow = ease.outCubic(clamp(t / 0.22)), hot = 1 - clamp((t - 0.15) / 0.7), fade = 1 - clamp((t - 0.7) / 0.3);
      // 가운데 움푹 팬 자리
      p.disc(0, 0, RR * 0.16, D[0], 0.7 * fade); p.disc(0, 0, RR * 0.1, hot > 0.3 ? C[3] : D[1], 0.8 * fade);
      if (t < 0.12) { const k = 1 - t / 0.12; p.glow(0, 0, RR * 0.35, WHITE, 0.5 * k); p.glow(0, 0, RR * 0.5, C[5], 0.3 * k); }
      // 사방 갈라짐 (어두운 틈 + 달아오른 속)
      for (const cr of cracks) {
        const g = clamp((grow - (cr.br || 0)) / (1 - (cr.br || 0))); if (g <= 0) continue;
        const pts = cr.pts, n = pts.length - 1, upto = g * n;
        for (let j = 0; j < n && j < upto; j++) {
          const u = Math.min(1, upto - j), [x0, y0] = pts[j], [x1, y1] = pts[j + 1], xe = x0 + (x1 - x0) * u, ye = y0 + (y1 - y0) * u, wj = cr.w * (1 - j / (n + 2));
          p.beam(x0, y0, xe, ye, wj + 1.6, C[0], 0.9 * fade);
          p.beam(x0, y0, xe, ye, Math.max(0.8, wj), hot > 0.6 ? C[5] : hot > 0.25 ? C[4] : C[2], fade * (0.5 + 0.5 * hot));
        }
      }
      // 정원 테두리 갈라짐 (끊긴 고리)
      const rg = clamp((t - 0.12) / 0.15);
      if (rg > 0) for (let i = 0; i < 220; i++) { const a = (i / 220) * TAU, gap = Math.sin(a * 7 + 1.3) > 0.72; if (gap) continue; const r = RR * (0.97 + 0.03 * Math.sin(a * 13)) * (0.9 + 0.1 * rg); const x = Math.cos(a) * r, y = Math.sin(a) * r; p.dot(x, y, C[0], 0.85 * fade * rg); p.dot(x * 0.985, y * 0.985, hot > 0.4 ? C[3] : D[2], 0.7 * fade * rg); }
      // 튀는 파편 (바깥으로 날며 작아짐)
      for (const k of chunks) { const v = clamp(t / 0.7); if (v >= 1) continue; const d = k.d + k.v * ease.outQuad(v), x = Math.cos(k.a) * d, y = Math.sin(k.a) * d, s = k.s * (1 - v * 0.6); p.disc(x, y, s, k.c, 1 - v); p.dot(x - s * 0.4, y - s * 0.4, D[5], 1 - v); }
      ps.draw(p);
    },
  };
}
