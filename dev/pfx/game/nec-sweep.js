// 회귀의 들판 — 사령술사 연성 넋 먹는 칼날 휩쓸기 궤적(0.3초): 보라 안개 부채 궤적, 칼날 끝 쪽으로 청백 기운 줄무늬가 빨려 듦 (Claude, 회차 110)
// 대검 그림은 게임이 따로 그림 → 궤적만 / 원점 = 사령술사, +x = 휩쓸기 가운데 방향, radius = 사거리(86 → 69칸, 넓어지면 게임에서 sx), arc = 각도(라디안)
// 광전사 대검 베기(붉은 초승달)와 구분: 보라 반투명 면 + 안쪽에서 바깥 날로 흐르는 청백 줄무늬
import { fit, clamp, ease, rng } from "../../core/index.js";
import { NV, SC, px, area } from "./nec-pal.js";
export const meta = {
  name: "Necro soul-eating sweep", desc: "A broad fan of violet mist marks the greatsword's sweep; pale streaks of drained spirit flow outward into the blade edge.",
  tags: ["game", "slash", "drain"], size: [150, 150], origin: [75, 75], duration: 0.3, loop: false, fps: 30, bg: "ground",
  options: { radius: 69, arc: 1.92, seed: 29 },
};
export function draw(p, t, o) {
  const V = fit(NV, 7), S = fit(SC, 7), R = o.radius, a0 = -o.arc / 2, h = ease.outCubic(clamp(t / 0.12)), f = 1 - clamp((t - 0.1) / 0.2), head = a0 + o.arc * h;
  area(p, -8, -R - 2, R + 2, R + 2, (x, y, q) => {
    const d = Math.hypot(x, y), a = Math.atan2(y, x); if (d > R || d < R * 0.35 || a < a0 || a > head) return;
    const back = (head - a) / o.arc, v = (d - R * 0.35) / (R * 0.65), al = f * (1 - back * 0.9);
    const streak = Math.sin(a * 40 + v * 6 - t * 60) > 0.75 && v > 0.3;   // 바깥 날로 흐르는 청백 줄무늬
    q.c = v > 0.92 ? S[5] : streak ? S[3] : v > 0.6 ? V[5] : V[3]; q.a = al * (v > 0.92 ? 0.95 : streak ? 0.7 : 0.35 + 0.2 * v);
  });
  p.glow(Math.cos(head) * R * 0.9, Math.sin(head) * R * 0.9, 10, S[4], 0.4 * f);
}
