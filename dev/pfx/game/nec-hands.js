// 회귀의 들판 — 사령술사 연성 망자의 손(0.65초): 적 발밑 땅구멍 3곳에서 잿빛 손이 솟아 발목을 움켜쥐고, 붙잡은 동안 적 몸의 청백 기운이 손으로 빨려 내려감 (Claude, 회차 110)
// 끌어내리지 않음·끌어당김 없음 / 해골 없음(살이 마른 잿빛 손) / 도적 올가미(먹색 손가락 5개 둘레 조임)와 구분: 손 3개 + 손바닥·엄지 모양 + 청백 흡수
// 원점 = 적 몸 가운데, radius = 적 반지름 (발목 = 원점 아래 radius × 0.6), hold = 붙잡는 시간(게임 root 0.5)
import { fit, clamp, ease, TAU } from "../../core/index.js";
import { NV, SC, AS, px, area } from "./nec-pal.js";
export const meta = {
  name: "Necro grasping dead hands", desc: "Three withered grey hands burst from holes at the target's feet and clutch its ankles; while they hold, pale spirit drains down into them.",
  tags: ["game", "ground", "bind"], size: [64, 56], origin: [32, 28], duration: 0.65, loop: false, fps: 30, bg: "ground",
  options: { radius: 10, hold: 0.5 },
};
const HANDS = [[-1, 0.15, -0.5], [1, 0.1, 0.5], [0.15, 0.75, 0]];   // [가로, 세로, 기울기]
export function draw(p, t, o) {
  const V = fit(NV, 7), S = fit(SC, 7), A = fit(AS, 7), R = o.radius, fy = R * 0.6, up = ease.outBack(clamp(t / 0.12)), sink = clamp((t - o.hold) / 0.15), grip = clamp((t - 0.08) / 0.1);
  const H = up * (1 - sink);
  HANDS.forEach(([hx, hy, tilt], j) => {
    const bx = hx * (R + 2), byy = fy + hy * R * 0.6;
    area(p, bx - 5, byy - 2, bx + 5, byy + 2.5, (x, y, q) => { if (Math.hypot((x - bx) / 4.5, (y - byy) / 2) > 1) return; q.c = V[0]; q.a = 0.9 * (1 - clamp((t - o.hold) / 0.15)); });   // 땅구멍
    if (H <= 0.02) return;
    const ux = Math.sin(tilt), uy = -Math.cos(tilt) * 0.9;                    // 손이 솟는 방향 (위, 기울기)
    for (let s = 0; s <= 6 * H; s += 0.5) { const x = bx + ux * s, y = byy + uy * s; for (let w = -1.4; w <= 1.4; w += 0.5) px(p, x + w, y, w < -0.7 ? A[2] : A[4], 0.95); }   // 팔뚝
    const px0 = bx + ux * 6 * H, py0 = byy + uy * 6 * H;
    p.disc(px0, py0, 2.4 * H, A[4], 0.95); px(p, px0 - 1, py0 - 1, A[6], 0.9);   // 손바닥
    for (let f = 0; f < 4; f++) {                                              // 손가락 4개: 펴졌다가 안쪽으로 굽어 쥠
      const fa = -Math.PI / 2 + tilt + (f - 1.5) * 0.45, bend = grip * 1.2 * (hx <= 0 ? 1 : -1) * 0.8;
      let x = px0 + Math.cos(fa) * 2, y = py0 + Math.sin(fa) * 2;
      for (let s = 0; s < 4 * H; s += 0.5) { const aa = fa + bend * s / 4; x += Math.cos(aa) * 0.5; y += Math.sin(aa) * 0.5 * 0.9; px(p, x, y, s > 3 ? A[5] : A[4], 0.95); }
    }
    const th = tilt + (hx <= 0 ? 1.3 : -1.3); for (let s = 0; s < 2.5 * H; s += 0.5) px(p, px0 + Math.cos(th) * (2 + s), py0 + Math.sin(th) * (2 + s), A[4], 0.95);   // 엄지
    if (t > 0.12 && t < o.hold) for (let k = 0; k < 3; k++) {                  // 흡수: 적 몸 → 손 (아래로 빨려 내려감)
      const u = ((t * 3 + k / 3 + j * 0.21) % 1), x = bx * u * 0.9, y = -R * 0.3 + (py0 + R * 0.3) * u;
      p.disc(x, y, 1.3, S[4], 0.85 * (1 - u * 0.3)); px(p, x, y - 1, S[6], 0.6);
    }
  });
  if (t > 0.1 && t < o.hold + 0.1) p.glow(0, fy - 1, R + 4, S[3], 0.25);
}
