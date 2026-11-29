// 회귀의 들판 — 드루이드 매 강하 궤적(연성 가시 덩굴 + 장궁, 0.80 가안, 루프·날아감): 낮게 곧게 내리꽂히는 매 뒤로 갈라지는 바람결 2줄과 떨어지는 깃털 (Claude, 회차 110)
// 매 그림 = GPT 도트(숲의 매 40) 대상 → 이 효과는 궤적만, 원점 = 매 위치, 진행 방향 +x / 곰 = 큰 수리(폭 1.25배, wide 1)
import { fit, rng, TAU } from "../../core/index.js";
import { LF, BR, PL, px } from "./dru-pal.js";
export const meta = {
  name: "Druid hawk dive trail", desc: "Two parting streams of wind trail behind a low, straight hawk dive, with feathers peeling off.",
  tags: ["game", "projectile", "loop"], size: [96, 40], origin: [80, 20], duration: 0.25, loop: true, fps: 40, bg: "ground",
  options: { wide: 0, seed: 73 },
};
export function draw(p, t, o) {
  const G = fit(LF, 7), B = fit(BR, 7), Y = fit(PL, 6), ph = t / meta.duration, sc = o.wide ? 1.25 : 1;
  for (const sd of [-1, 1]) for (let x = -70; x <= -4; x += 0.5) {   // 갈라지는 바람결: 매 날개 끝에서 뒤로 벌어짐
    const u = (-x) / 70, y = sd * (5 + u * 6) * sc + Math.sin(x * 0.25 + ph * TAU * 2) * 0.8 * u; px(p, x, y, u < 0.3 ? G[6] : G[5], (1 - u) * 0.75); }
  for (let x = -40; x <= -6; x += 0.5) px(p, x, 0, G[4], (1 - (-x) / 40) * 0.35);   // 가운데 옅은 줄
  for (let i = 0; i < 5; i++) { const r = rng(o.seed, i), u = (ph + r.next()) % 1, x = -10 - u * 60, y = r.range(-8, 8) * sc + Math.sin(u * 9 + i) * 2 + u * 4;   // 깃털
    const a = u * 4 + i; for (let s = -2; s <= 2; s++) px(p, x + Math.cos(a) * s, y + Math.sin(a) * s * 0.5, s < 0 ? B[5] : B[3], 1 - u); }
  p.glow(0, 0, 6 * sc, Y[2], 0.2);
}
