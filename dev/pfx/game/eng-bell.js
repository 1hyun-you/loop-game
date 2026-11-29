// 회귀의 들판 — 엔지니어 연성 경보종 울림 (Claude, 회차 110 C3): 반경 140 기준(112칸), echo 1 = 배선 끝 기계의 작은 울림(90 기준 72칸)
// 망치가 종을 친 자리의 놋쇠빛 번쩍 + 소리 물결 3겹이 '끊어진 호' 무늬로 퍼짐(겹마다 끊긴 자리가 엇갈림) — 꽉 찬 고리·도적 먹색 물결·광전사 맥박과 구분
// echo = 물결 2겹·옅게·가운데 번쩍이 파랑(배선으로 건너온 소리) / 옛 금색(#e8c35a, 프리스트 금색과 겹침) 대체
import { clamp, ease, TAU } from "../../core/index.js";
import { pal, px } from "./eng-pal.js";
export const meta = {
  name: "Engineer alarm bell", desc: "A struck bell flashes brass; three broken-arc sound ripples spread outward with staggered gaps; the echo version is smaller, fainter, blue at the heart.",
  tags: ["game", "aoe"], size: [240, 240], origin: [120, 120], duration: 0.5, loop: false, fps: 30, bg: "ground",
  options: { radius: 112, echo: 0, seed: 18 },
};
export function draw(p, t, o) {
  const P = pal(), R = o.radius, E = !!o.echo, n = E ? 2 : 3, al0 = E ? 0.6 : 0.85;
  for (let w = 0; w < n; w++) { const k = clamp((t - w * 0.07) / 0.36); if (k <= 0 || k >= 1) continue;
    const r = R * (0.2 + 0.8 * ease.outCubic(k)), al = al0 * (1 - k) * (w ? 0.75 : 1), seg = 10 + w * 2, off = w * 0.5 + (o.seed % 7) * 0.1;
    for (let a = 0; a < TAU; a += 0.6 / r) { const u = ((a / TAU) * seg + off) % 1; if (u > 0.62) continue;   // 끊어진 호
      const th = E ? 1 : w === 0 ? 2 : 1.5;
      for (let d = -th / 2; d <= th / 2; d += 0.5) px(p, Math.cos(a) * (r + d), Math.sin(a) * (r + d), u < 0.1 || u > 0.52 ? P.C[3] : d < 0 ? P.C[5] : P.C[4], al); } }
  const fk = clamp(1 - t / 0.12);                                                     // 종 번쩍
  if (fk > 0) { const c = E ? P.B[5] : P.C[6], s = (E ? 4 : 7) * fk + 1;
    for (let i = -s; i <= s; i += 0.5) { px(p, i, 0, c, 1 - Math.abs(i) / (s + 1)); px(p, 0, i, c, 1 - Math.abs(i) / (s + 1)); }
    p.glow(0, 0, E ? 10 : 18, E ? P.B[3] : P.C[4], 0.7 * fk); }
}
