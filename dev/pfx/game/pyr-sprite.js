// 회귀의 들판 — 연성 불꽃 정령 (화염구 + 포탑) 몸 (루프): 손바닥만 한 둥근 불덩이, 머리 쪽 불꽃이 일렁이고 탄 갈색 눈 두 개가 깜빡임 (Claude, 회차 110 C1)
// 새 모양 아님(불사조와 구분), 대포 모양 아님 / 원점 = 정령 몸 가운데, 몸 반경 7칸 — 게임 표시 크기 약 20 → s ≈ 1.4
// GPT 정령 그림(DOT_STYLE 3장 '불꽃 정령 32')을 쓰게 되면 이 몸 대신 그림 + 들이받기 pyr-flare만 사용 (가안)
import { clamp, fit } from "../../core/index.js";
import { noiseFor, flameTongue, solid, ember, looped } from "../fire/_lib.js";
import { HOT, EMB, EYE, px } from "./pyr-pal.js";
export const meta = {
  name: "Pyro fire sprite", desc: "A palm-sized round spirit of fire floating in place: flames flicker on its crown, two dark ember eyes blink, a few sparks drift up.",
  tags: ["game", "fire", "summon", "loop"], size: [32, 40], origin: [16, 24], duration: 1.2, loop: true, fps: 20, bg: "ground",
  options: { seed: 63 },
};
const D = meta.duration, NL = noiseFor(D);
export function draw(p, t, o) {
  const H = HOT(), E = EMB(), N = (r, s = 0, off = 0) => NL(t, r, s, off), bob = Math.sin(t / D * Math.PI * 2) * 1.2, Y = bob, ey = fit([EYE], 1)[0];
  p.glow(0, Y, 14, H[3], 0.3);
  flameTongue(p, -3, Y - 3, 8 + 2 * N(4, 1), 2.6, -2, N, 1, H); flameTongue(p, 3, Y - 3, 7 + 2 * N(4, 2), 2.4, 2, N, 2, H); flameTongue(p, 0, Y - 4, 11 + 3 * N(5, 3), 3.4, N(2, 4) * 2, N, 3, H);
  solid(p, 0, Y, 7, H[4]); solid(p, -1, Y - 1, 5.5, H[3]); solid(p, -1.5, Y - 1.5, 3, H[1]);
  const blink = (t % D) > D - 0.1;                                       // 루프 끝에서 한 번 깜빡
  if (!blink) { px(p, -3, Y, ey); px(p, -3, Y + 1, ey); px(p, 2, Y, ey); px(p, 2, Y + 1, ey); px(p, -3, Y - 1, H[6]); px(p, 2, Y - 1, H[6]); }
  else { px(p, -3, Y + 1, ey); px(p, -2, Y + 1, ey); px(p, 2, Y + 1, ey); px(p, 3, Y + 1, ey); }
  looped(t, D, 4, o.seed, (r) => ({ x: r.range(-5, 5), v: r.range(10, 18), life: r.range(0.4, 0.7), ph: r.range(0, 6) }),
    (q, age) => { const k = clamp(1 - age / q.life); ember(p, q.x, Y - 10 - age * q.v, k, 1, E, q.ph + age * 30); });
}
