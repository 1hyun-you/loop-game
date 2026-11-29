// 회귀의 들판 — 드루이드 초롱꽃 꽃가루(연성 가시 덩굴 + 축복의 종, 0.80 가안): 꽃가루 구름이 몽글몽글 바깥으로 번졌다가(0.4초), 0.8초 동안 노란 가루가 천천히 떠다니며 옅어짐 (Claude, 회차 110)
// 매끈한 고리 대신 뭉게뭉게 번지는 구름 앞머리(광전사 고동·도적 파문·포효와 구분) / 꽃 그림 = GPT 도트(초롱꽃 40) / 원점 = 드루이드 몸 중심, 반경 R칸(게임 140 ≈ 112칸)
import { fit, clamp, ease, rng, TAU } from "../../core/index.js";
import { PL, LF, px } from "./dru-pal.js";
export const meta = {
  name: "Druid bellflower pollen", desc: "A billowing cloud of pollen puffs outward from the bellflower, then yellow motes hang and drift as it thins.",
  tags: ["game", "aura", "burst"], size: [248, 248], origin: [124, 124], duration: 1.3, loop: false, fps: 20, bg: "ground",
  options: { R: 112, seed: 103 },
};
export function draw(p, t, o) {
  const Y = fit(PL, 6), G = fit(LF, 7), R = o.R, e = ease.outCubic(clamp(t / 0.4)), al = 1 - clamp((t - 0.5) / 0.8);
  for (let i = 0; i < 34; i++) { const g = rng(o.seed, i), a = (i / 34) * TAU + g.range(-0.3, 0.3), d = R * e * g.range(0.55, 1.02);   // 구름 앞머리 뭉치
    p.disc(Math.cos(a) * d, Math.sin(a) * d, (6 + g.range(0, 5)) * (0.5 + e * 0.5), Y[2], dd => 0.3 * al * (t < 0.45 ? 1 : 0.6) * (1 - dd * dd)); }
  p.disc(0, 0, R * e, Y[3], dd => 0.07 * al * (1 - dd * 0.5));   // 남는 꽃가루 엷은 막 (감속 범위)
  for (let i = 0; i < 90; i++) { const g = rng(o.seed, i + 100), a = g.range(0, TAU), d = R * e * Math.sqrt(g.range(0.02, 1));   // 떠다니는 가루
    const x = Math.cos(a) * d + Math.sin(t * 3 + i) * 2, y = Math.sin(a) * d - t * g.range(4, 10); px(p, x, y, i % 3 ? Y[4] : Y[5], al * (0.6 + 0.4 * Math.sin(t * 8 + i))); }
  if (t < 0.12) { p.glow(0, 0, 14, Y[3], 0.45 * (1 - t / 0.12)); for (let i = 0; i < 4; i++) px(p, (i - 1.5) * 3, -2, G[5], 1 - t / 0.12); }
}
