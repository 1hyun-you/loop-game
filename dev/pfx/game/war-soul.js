// 회귀의 들판 — 피의 갈증(0.75): 적의 피가 깔때기 모양 핏줄기를 타고 광전사(원점)로 빨려 듦 (루프, Claude, 회차 105 · 0.75 핏빛·혼 얼굴 제거)
// 깔때기 = 진한 붉은색 테두리 + 안쪽 주홍 흐름, 핏방울이 나선을 그리며 빨라져 들어옴, 반투명은 가장자리에만
import { cycle, fit, ease, TAU, WHITE } from "../../core/index.js";
export const meta = {
  name: "Blood thirst", desc: "Blood is pulled out of the victim along a funnel-shaped stream of deep red with an orange inner current, droplets spiralling faster into the berserker.",
  tags: ["game", "drain", "loop"], size: [150, 48], origin: [8, 24], duration: 0.8, loop: true, fps: 30, bg: "ground",
  options: { palette: ["#14040a", "#3a0a14", "#6a101c", "#a01824", "#d42a30", "#ff5a50", "#ff9a6a"], length: 120, seed: 9 },
};
export function draw(p, t, o) {
  const C = fit(o.palette, 7), L = o.length;
  // 깔때기: 적 쪽 반폭 8 → 광전사 쪽 1.5, 테두리 진한 붉은색·안쪽 주홍, 흐르는 결
  for (let x = 0; x <= L; x += 1) {
    const u = x / L, w = 1.5 + 6.5 * u * u, flow = Math.sin(u * 16 + t * TAU * 2.5);
    for (let y = -Math.ceil(w); y <= Math.ceil(w); y++) {
      const e = Math.abs(y) / w; if (e > 1) continue;
      const c = e > 0.75 ? C[1] : e > 0.45 ? C[3] : flow > 0.3 ? C[5] : C[4];
      p.dot(x, y - 2 * u, c, (e > 0.75 ? 0.6 : 0.88) * (0.7 + 0.3 * u));
    }
  }
  // 핏방울: 적에서 출발, 나선을 그리며 빨라져 들어옴
  cycle(t, meta.duration, 10, o.seed, 0.6, (age, life, r) => {
    const k = age / life, u = 1 - ease.inQuad(k), x = u * L, sp = r.range(0, TAU), R = (1.5 + 5 * u) * Math.sin(k * TAU * 1.5 + sp), y = R - 2 * u;
    p.dot(x, y, k > 0.8 ? C[6] : C[2]); p.dot(x + 1, y, C[1], 0.8); p.dot(x, y - 1, C[5], 0.7);
  });
  // 적 쪽: 피가 뜯겨 나오는 붉은 번짐, 광전사 쪽: 스며드는 밝은 붉은 빛
  p.glow(L, -2, 9, C[3], 0.3 + 0.08 * Math.sin(t * TAU * 2));
  p.glow(0, 0, 8, C[5], 0.4 + 0.1 * Math.sin(t * TAU * 2.5));
  p.dot(0, 0, WHITE, 0.6);
}
