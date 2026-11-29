// 회귀의 들판 — 프리스트 기본 궁극기 하늘의 대종 낙하(회차 110 C5, 바닥 층): 종 그림이 따로 있으므로 그림자·궤적·충격만 (Claude)
// 0~0.4초: 바닥 그림자 타원이 커지고 위에서 금빛 낙하 줄기가 모여 듦 → 0.4초 착지: 둘레 흙먼지 + 바깥으로 쓸고 나가는 짧은 충격 결 28개 + 눌린 자리 + 금빛 파편
// 반경 150칸 = 게임 반경 150, 게임에서 낙하 시작 순간(대종 B.t = -0.4) 재생 / 종 울림 고리와 구분: 실선 고리 없음
import { fit, clamp, ease, rng, hex } from "../../core/index.js";
import { GD, LW, SK, px, soft } from "./pri-pal.js";
export const meta = {
  name: "Priest great bell drop", desc: "A shadow swells on the ground while golden fall streaks converge; on landing, dust bursts around the rim and short shock streaks sweep outward over the ground.",
  tags: ["game", "ground", "impact", "ultimate"], size: [336, 336], origin: [168, 168], duration: 1.0, loop: false, fps: 24, bg: "ground",
  options: { radius: 150, land: 0.4, seed: 12 },
};
const DUST = ["#6e5a40", "#54442f", "#8a7454"].map(hex), SHADOW = hex("#1a140f");
export function draw(p, t, o) {
  const G = fit(GD, 7), W = fit(LW, 5), S = fit(SK, 5), R = o.radius, T0 = o.land;
  if (t < T0) {
    const k = t / T0;
    p.disc(0, 4, R * 0.35 * (0.3 + 0.7 * k), SHADOW, d => 0.65 * k * (1 - d * d));          // 그림자 (짙어지며 커짐)
    for (let i = 0; i < 10; i++) {                                                          // 낙하 줄기
      const r = rng(o.seed, i), x = r.range(-R * 0.3, R * 0.3), top = -R * 1.1 + k * R * 0.9, L = r.range(18, 40);
      for (let y = 0; y < L; y++) px(p, x * (1 - k), top + y * (1 - k * 0.3) - 20, y > L * 0.7 ? G[6] : G[4], 0.6 * k * (y / L));
    }
    return;
  }
  const q = clamp((t - T0) / (meta.duration - T0)), al = 1 - ease.inQuad(q);
  if (q < 0.15) soft(p, 0, 0, R * 0.7, W[3], 0.55 * (1 - q / 0.15), 0.9);                 // 착지 번쩍임
  soft(p, 0, 0, R * 0.55, G[4], 0.18 * al);
  for (let i = 0; i < 28; i++) {                                                            // 바닥을 쓸고 나가는 짧은 충격 결 (빛살 아님, 축복 빛 파동과 구분)
    const r = rng(o.seed, i + 20), a = (i / 28) * Math.PI * 2 + r.range(-0.08, 0.08), d0 = R * (0.3 + 0.6 * ease.outCubic(q)) + r.range(-8, 8), L = 8 + r.range(0, 8);
    for (let s = 0; s < L; s += 0.7) px(p, Math.cos(a) * (d0 + s), Math.sin(a) * (d0 + s), s > L * 0.6 ? G[6] : G[4], al * 0.75 * (s / L));
  }
  p.disc(0, 0, R * 0.22, G[2], d => 0.35 * al * (1 - d));                                  // 종이 내려앉은 자리 (눌린 금빛 바닥)
  for (let i = 0; i < 22; i++) {                                                            // 둘레 흙먼지
    const r = rng(o.seed, i + 40), a = (i / 22) * Math.PI * 2 + r.range(-0.1, 0.1), d = R * (0.55 + 0.45 * ease.outCubic(q)) + r.range(-6, 6);
    p.disc(Math.cos(a) * d, Math.sin(a) * d, 5 + q * 9, DUST[i % 3], dd => 0.5 * al * (1 - dd));
  }
  for (let i = 0; i < 18; i++) {                                                            // 금빛 파편
    const r = rng(o.seed, i + 80), a = r.range(0, Math.PI * 2), d = R * r.range(0.1, 0.8) * ease.outCubic(q), h = Math.sin(Math.PI * Math.min(1, q * 1.4)) * r.range(6, 20);
    px(p, Math.cos(a) * d, Math.sin(a) * d - h, i % 4 ? G[5] : S[2], al);
  }
}
