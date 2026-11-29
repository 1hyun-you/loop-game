// 회귀의 들판 — 궁수 사냥 개시 5초(루프, 궁수를 따라감): 화살통에서 연두 깃털 빛이 피어올라 흩날림 (Claude, 회차 110 C2)
// 규칙: 5초간 이동 중에도 서 있는 간격으로 사격 — '사냥 중' 상태 표시, 발밑 집중 표식(arc-focus)과 겹쳐도 구분되게 몸 위쪽·어깨에서 위로 오르는 입자
// 원점 = 궁수 중심
import { rng, fract } from "../../core/index.js";
import { cols, px } from "./arc-pal.js";
export const meta = {
  name: "Archer hunt aura", desc: "Lime feather motes rise from the quiver and drift away while the hunt lasts.",
  tags: ["game", "loop", "buff", "ultimate"], size: [56, 72], origin: [28, 44], duration: 1.0, loop: true, fps: 30, bg: "ground",
  options: { seed: 6 },
};
export function draw(p, t, o) {
  const S = cols(), L = S.LG, A = S.AW;
  for (let i = 0; i < 7; i++) {
    const r = rng(o.seed, i), q = fract(t / meta.duration + i / 7), x0 = r.range(-14, 14), sw = Math.sin(q * 6 + i) * 3;
    const x = x0 + sw, y = -6 - q * 34, a = q < 0.15 ? q / 0.15 : 1 - (q - 0.15) / 0.85, tilt = Math.cos(q * 6 + i) * 0.8;
    for (let d = -2; d <= 2; d++) px(p, x + d * tilt * 0.5, y + d, L[d === -2 ? 6 : 4], 0.8 * a);   // 깃털 줄기
    px(p, x + 1, y, L[5], 0.6 * a); px(p, x - 1, y + 1, L[3], 0.6 * a);
    if (i % 3 === 0) px(p, x, y - 2, A[3], 0.7 * a);
  }
}
