// 회귀의 들판 — 엔지니어 임시 기계 표시 (Claude, 회차 110 C3, 루프·바닥 층): 긴급 증설 포탑 20초 동안 (옛 노란 점선 원 대체)
// 기계 받침 둘레 네 방향에 노랑·짙은 갈색 빗금 경고 띠(공사장 경고 테이프)가 천천히 흐름 + 받침 밑 옅은 노랑 빛 / 끝 2초 깜빡임은 게임 투명도
import { clamp } from "../../core/index.js";
import { pal, px } from "./eng-pal.js";
export const meta = {
  name: "Engineer temporary marker", desc: "Short yellow-and-dark hazard-stripe tabs on four sides of a machine's base, the stripes crawling slowly, with a faint amber glow underneath.",
  tags: ["game", "marker", "loop", "ground"], size: [56, 48], origin: [28, 24], duration: 0.8, loop: true, fps: 20, bg: "ground",
  options: { radius: 17 },
};
export function draw(p, t, o) {
  const P = pal(), R = o.radius, sh = t / meta.duration * 4;
  p.glow(0, 0, R, P.A[2], 0.18);
  for (const [ax, ay, hor] of [[0, -R * 0.8, 1], [0, R * 0.8, 1], [-R, 0, 0], [R, 0, 0]]) {
    const L = hor ? 7 : 5, W = 1.5;
    for (let u = -L; u <= L; u += 0.5) for (let v = -W; v <= W; v += 0.5) { const x = hor ? ax + u : ax + v, y = hor ? ay + v : ay + u;
      const s = Math.floor((u + v + sh) / 2) % 2 === 0; px(p, x, y, s ? P.A[3] : P.A[0], 0.85); } }
}
