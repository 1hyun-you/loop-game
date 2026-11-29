// 회귀의 들판 — 드루이드 생명 뿌리(연성 가시 덩굴 + 영혼 등불, 0.80 가안, 루프): 드루이드 발밑에서 적 발밑까지 땅 위로 드러난 뿌리, 적 쪽에서 초록 빛 맥박이 드루이드 쪽으로 흐름 (Claude, 회차 110)
// 휘감지 않음(적 발밑에 잔뿌리가 박힌 모양만), 회복 없음 / 원점 = 드루이드 발밑, +x 끝(len칸) = 적 발밑, 게임에서 dir·sx(거리 ÷ len×1.25) / 곰 = 굵은 뿌리(bear 1)
import { fit, clamp, rng, TAU } from "../../core/index.js";
import { LF, BR, PL, px, stem } from "./dru-pal.js";
export const meta = {
  name: "Druid life root", desc: "A gnarled root surfaces from the druid's feet to an enemy's; green pulses of life flow back along it.",
  tags: ["game", "beam", "loop"], size: [128, 28], origin: [4, 16], duration: 0.8, loop: true, fps: 20, bg: "ground",
  options: { len: 112, bear: 0, seed: 101 },
};
export function draw(p, t, o) {
  const G = fit(LF, 7), B = fit(BR, 7), Y = fit(PL, 6), L = o.len, W = o.bear ? 3.4 : 2.2, ph = t / meta.duration, pts = [];
  for (let k = 0; k <= 24; k++) { const u = k / 24; pts.push([L * u, Math.sin(u * 11 + o.seed) * 1.8 + Math.sin(u * 4) * 1.2]); }
  stem(p, pts, u => W * (0.75 + 0.25 * Math.sin(u * 17)), (u, e, dx, dy) => (e > 0.7 ? B[2] : dy < 0 ? B[6] : Math.sin(u * 40) > 0.6 ? B[3] : B[4]));
  for (let k = 3; k < 24; k += 4) { const [x, y] = pts[k], sd = k % 8 < 4 ? -1 : 1; for (let s = 0; s < 4; s++) px(p, x + s * 0.8, y + sd * (W * 0.5 + s * 0.7), B[2]); }   // 곁뿌리
  for (let i = 0; i < 4; i++) { const a = -0.6 + i * 0.4 + Math.PI; for (let s = 0; s < 5; s++) px(p, L + 2 + Math.cos(a) * -s, Math.sin(a) * s * 0.6 + 1, B[3]); }   // 적 발밑에 박힌 잔뿌리
  for (let j = 0; j < 3; j++) { const u = 1 - ((ph + j / 3) % 1), x = L * u, y = Math.sin(u * 11 + o.seed) * 1.8 + Math.sin(u * 4) * 1.2;   // 생기 맥박 (적 → 드루이드)
    for (let s = -3; s <= 3; s++) px(p, x + s, y, Math.abs(s) < 1 ? G[6] : G[5], 1 - Math.abs(s) / 4); p.glow(x, y, 5, G[5], 0.35); }
  if (ph < 0.15) { const k = ph / 0.15; p.glow(0, 0, 7, Y[3], 0.35 * (1 - k)); }   // 드루이드 쪽에 닿는 순간 노란 반짝 (작게)
}
