// 회귀의 들판 — 엔지니어 배선·철사 줄 (Claude, 회차 110 C3): 원점 = 쏜 기계, +x 방향 len칸 끝 = 대상
// kind signal = 경보종 배선(바닥 층): 땅 위 가는 철 전선이 드러나고 구리빛 신호가 머리 파란 점과 함께 달려감(0.3초 = 메아리 지연)
// kind barb   = 철조망 발사: 꼬인 가시철사 다발이 쭉 뻗어 나가 대상에 닿고 사라짐(0.18초)
import { clamp, ease } from "../../core/index.js";
import { pal, px, bar } from "./eng-pal.js";
export const meta = {
  name: "Engineer wire line", desc: "A ground wire lights up as a copper signal races along it with a blue spark at its head; or a twisted bundle of barbed wire shoots out to its target.",
  tags: ["game", "line"], size: [200, 24], origin: [8, 12], duration: 0.32, loop: false, fps: 30, bg: "ground",
  options: { kind: "signal", len: 160, seed: 19 },
};
export function draw(p, t, o) {
  const P = pal(), L = o.len;
  if (o.kind === "barb") {
    const k = ease.outCubic(clamp(t / 0.1)), f = clamp((t - 0.12) / 0.08), hx = L * k;
    for (let x = 0; x <= hx; x += 0.5) { const y = Math.sin(x * 0.9) * 1.6, y2 = -Math.sin(x * 0.9) * 1.6;   // 꼬인 두 가닥
      px(p, x, y, P.F[5], 1 - f); px(p, x, y2, P.F[3], 1 - f); }
    for (let x = 4; x < hx; x += 7) { px(p, x - 1, -3, P.F[4], 1 - f); px(p, x + 1, 3, P.F[4], 1 - f); px(p, x, 0, P.C[4], 1 - f); }   // 가시
    return;
  }
  const k = clamp(t / 0.3), hx = L * ease.inOutQuad(k), f = clamp((t - 0.28) / 0.04);
  bar(p, 0, 0, L, 0, 1, P.F[2], 0.55 * (1 - f));                                      // 전선
  bar(p, Math.max(0, hx - 22), 0, hx, 0, 1, (u) => (u > 0.75 ? P.C[6] : P.C[4]), 0.9 * (1 - f));   // 달리는 신호
  px(p, hx, 0, P.B[5], 1 - f); p.glow(hx, 0, 6, P.B[3], 0.6 * (1 - f));
}
