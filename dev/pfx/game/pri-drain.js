// 회귀의 들판 — 프리스트 연성 정화의 등불(회차 110 C5, 루프): 적에게서 검은 기운이 일렁이는 줄기를 타고 오다 중간에 빛으로 바뀌어 등불에 닿음 (Claude)
// 원점 = 등불(프리스트 옆 위), +x 120칸 끝 = 적 (게임 rot·sx = 거리/120) / 적 쪽 갈색 띤 어둠 → 가운데 금빛으로 바뀜 → 등불 쪽 흰빛
// 도적 그림자 도둑(먹색 실·청록)·사령술사 혼 흡수(청백·얼굴)와 구분: 어둠이 빛으로 '바뀌는' 색 변화, 줄기 위 정화 반짝임
import { fit, TAU, rng } from "../../core/index.js";
import { GD, LW, DK, px } from "./pri-pal.js";
export const meta = {
  name: "Priest purifying lantern", desc: "Dark wisps rise from the target and flow along a wavering stream, turning to gold light halfway and reaching the lantern as white light.",
  tags: ["game", "drain", "loop"], size: [140, 36], origin: [8, 18], duration: 0.5, loop: true, fps: 20, bg: "ground",
  options: { len: 120, seed: 14 },
};
const yAt = (u, ph) => Math.sin(u * 8 - ph * TAU * 2) * 2.4 * Math.sin(Math.PI * u);
export function draw(p, t, o) {
  const G = fit(GD, 7), W = fit(LW, 5), K = fit(DK, 5), L = o.len, ph = t / meta.duration;
  for (let i = 0; i < 7; i++) { const r = rng(o.seed, i), a = r.range(0, TAU) + ph * TAU, d = r.range(4, 9);   // 적 몸에서 피어오르는 어둠
    p.disc(L + Math.cos(a) * d, Math.sin(a) * d * 0.7 - 2, 2.2, K[i % 2 ? 1 : 2], dd => 0.55 * (1 - dd)); }
  for (let x = 2; x <= L - 6; x++) { const u = x / L, y = yAt(u, ph), lit = u < 0.5;   // 줄기 (등불 쪽 절반은 빛)
    px(p, x, y, lit ? (u < 0.2 ? W[3] : G[5]) : K[2], lit ? 0.6 : 0.5); }
  for (let i = 0; i < 8; i++) { const u = 1 - ((ph + i / 8) % 1), x = u * L, y = yAt(u, ph);   // 흘러오는 덩이: 어둠 → 빛
    if (u > 0.55) p.disc(x, y, 3, K[1], d => 0.9 * (1 - d * 0.5));
    else if (u > 0.42) { p.disc(x, y, 2.2, G[3], d => 0.9 * (1 - d * 0.5)); px(p, x, y - 2, G[6], 0.9); px(p, x + 2, y + 1, G[6], 0.6); }   // 바뀌는 순간 반짝
    else { p.disc(x, y, 1.8, u < 0.15 ? W[4] : G[5], d => 1 - d * 0.6); }
  }
  p.glow(0, 0, 8, G[5], 0.35 + 0.1 * Math.sin(ph * TAU * 2));
}
