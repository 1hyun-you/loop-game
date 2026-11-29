// 회귀의 들판 — 프리스트 보호막(회차 110 C5, 루프 2초, 따라감): 둥근 하늘빛 막 — 가운데 거의 투명, 가장자리만 은은, 왼쪽 위 반사광, 천천히 도는 빛 알갱이 3개 (Claude)
// 보호 = 하늘빛·둥글고 느림 (공격 금빛·날카로움과 구분), 광전사 칼무덤 돔(붉은 막·칼)과 색·소품으로 구분 / 반지름 24칸 (캐릭터 40 크기를 감쌈)
import { fit, TAU } from "../../core/index.js";
import { LW, SK, px, ringPx } from "./pri-pal.js";
export const meta = {
  name: "Priest ward", desc: "A round pale-sky bubble around the priest, nearly clear inside with a soft rim, a highlight at the top left and three slow orbiting motes.",
  tags: ["game", "shield", "loop"], size: [64, 64], origin: [32, 32], duration: 1.0, loop: true, fps: 20, bg: "ground",
  options: { radius: 24 },
};
export function draw(p, t, o) {
  const W = fit(LW, 5), S = fit(SK, 5), R = o.radius, ph = t / meta.duration, br = 0.85 + 0.15 * Math.sin(ph * TAU);
  p.disc(0, 0, R, S[3], d => 0.2 * Math.pow(d, 3) * br);                 // 막 면: 안쪽은 거의 투명
  ringPx(p, 0, 0, R, 1.6, (x, y, v, a) => px(p, x, y, v > 0 ? S[2] : S[3], (0.7 + 0.2 * Math.sin(a * 3 + ph * TAU)) * br));
  for (let a = -2.6; a < -1.5; a += 0.04) { const r = R * 0.72; px(p, Math.cos(a) * r, Math.sin(a) * r, W[4], 0.55 * br); }   // 반사광
  px(p, R * 0.42, R * 0.5, W[3], 0.4 * br);
  for (let i = 0; i < 3; i++) { const a = ph * TAU + (i / 3) * TAU; px(p, Math.cos(a) * (R - 2), Math.sin(a) * (R - 2), W[4], 0.85); p.glow(Math.cos(a) * (R - 2), Math.sin(a) * (R - 2), 3, S[2], 0.25); }
}
