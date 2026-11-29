// 회귀의 들판 — 드루이드 만월 유지(인물 각성 A 궁극기, 0.80 가안, 루프·따라감): 8초 동안 발밑 달빛 웅덩이·오르는 크림빛 가루·머리 위 둥근 달 표식 (Claude, 회차 110)
// 시작 순간 달빛 기둥은 dru-moonfall
// 달빛 크림 MN만 사용(도적 차가운 은백과 구분: 따뜻한 크림) / 원점 = 발밑
import { fit, clamp, ease, rng, TAU } from "../../core/index.js";
import { MN, PL, px } from "./dru-pal.js";
export const meta = {
  name: "Druid full moon", desc: "A column of warm moonlight drops onto the druid and pools at their feet; a soft moonlit glow and drifting motes follow.",
  tags: ["game", "buff", "loop"], size: [96, 140], origin: [48, 112], duration: 1.6, loop: true, fps: 20, bg: "ground",
  options: { seed: 53 },
};
export function draw(p, t, o) {
  const M = fit(MN, 5), Y = fit(PL, 6), ph = (t / meta.duration) * TAU;
  p.disc(0, 0, 22 + Math.sin(ph) * 1.5, M[2], d => 0.32 * (1 - d * d));   // 발밑 달빛 웅덩이
  for (let i = 0; i < 3; i++) { const a = ph * 0.5 + (i / 3) * TAU, x = Math.cos(a) * 14, y = Math.sin(a) * 6; px(p, x, y, M[3], 0.6); }   // 웅덩이 위를 도는 달빛 점 3개
  for (let i = 0; i < 10; i++) { const r = rng(o.seed, i), u = ((t / meta.duration) + r.next()) % 1, x = r.range(-18, 18) + Math.sin(u * TAU + i) * 2, y = -u * 46;   // 천천히 오르는 크림빛 가루
    px(p, x, y, u < 0.4 ? M[4] : M[3], Math.sin(Math.PI * u) * 0.9); }
  // 머리 위 둥근 달 표식 (희미하게)
  const my = -54, mr = 4; for (let y = -mr; y <= mr; y++) for (let x = -mr; x <= mr; x++) { const e = Math.hypot(x, y) / mr; if (e <= 1) px(p, x, my + y, x + y < -2 ? M[4] : e > 0.8 ? M[2] : M[3], 0.55 + 0.15 * Math.sin(ph)); }
  p.glow(0, my, 8, M[3], 0.25);
}
