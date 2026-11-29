// 회귀의 들판 — 드루이드 식충 꽃 독액 방울(연성 가시 덩굴 + 포탑, 0.80 가안, 루프·날아감): 출렁이는 황록 독액 방울 + 뒤로 떨어지는 작은 방울 (Claude, 회차 110)
// 꽃 그림 = GPT 도트(식충 꽃 48) 대상 / 원점 = 방울, 진행 +x, 포물선 높이는 게임 쪽(옛 18) / 독액 색은 SAP 전용(보라·자홍 금지)
import { fit, rng, TAU } from "../../core/index.js";
import { SAP, px } from "./dru-pal.js";
export const meta = {
  name: "Druid sap glob", desc: "A wobbling yellow-green glob of sap with little drips falling behind it.",
  tags: ["game", "projectile", "loop"], size: [28, 20], origin: [18, 10], duration: 0.3, loop: true, fps: 30, bg: "ground",
  options: { bear: 0, seed: 83 },
};
export function draw(p, t, o) {
  const S = fit(SAP, 5), ph = (t / meta.duration) * TAU, r = o.bear ? 3.6 : 2.8, rx = r * (1 + 0.15 * Math.sin(ph)), ry = r * (1 - 0.15 * Math.sin(ph));
  for (let y = -ry - 1; y <= ry + 1; y += 0.5) for (let x = -rx - 1; x <= rx + 1; x += 0.5) { const e = Math.hypot(x / rx, y / ry); if (e > 1) continue;
    px(p, x, y, x + y < -r * 0.6 ? S[4] : e > 0.75 ? S[1] : S[3]); }
  px(p, -1, -1, S[4]);
  for (let i = 0; i < 3; i++) { const g = rng(o.seed, i), u = ((t / meta.duration) + g.next()) % 1; px(p, -4 - u * 10, u * u * 6, S[2], 1 - u); }
}
