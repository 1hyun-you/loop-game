// 회귀의 들판 — 인물 각성 A 궁극기 불사조 (비행, 루프): 위에서 본 날개 편 불새 — 몸통, 양옆으로 퍼덕이는 불깃 날개, 뒤로 길게 흐르는 꼬리깃 3가닥 (Claude, 회차 110 C1)
// 오른쪽(+x)으로 날아가는 기준, 게임에서 dir + vx·vy / 날개 폭 약 100칸 (게임 판정 폭 60보다 크게 보이는 몸) — s = 1 기본
import { clamp, rng } from "../../core/index.js";
import { noiseFor, flameBlade, solid, ember, looped, BIG_LAYERS } from "../fire/_lib.js";
import { HOT, EMB, px } from "./pyr-pal.js";
export const meta = {
  name: "Pyro phoenix", desc: "A fire phoenix seen from above flying right: bright body and head, flame-feather wings beating to both sides, three long tail plumes and embers in its wake.",
  tags: ["game", "fire", "ultimate", "loop"], size: [160, 132], origin: [92, 66], duration: 0.5, loop: true, fps: 30, bg: "ground",
  options: { seed: 91 },
};
const D = meta.duration, NL = noiseFor(D);
export function draw(p, t, o) {
  const H = HOT(), E = EMB(), N = (r, s = 0, off = 0) => NL(t, r, s, off), flap = Math.sin(t / D * Math.PI * 2);   // 1번 퍼덕임 = 루프 1번
  // 꼬리깃 3가닥
  for (let i = -1; i <= 1; i++) flameBlade(p, -10, i * 3, -1, i * 0.12, 54 - Math.abs(i) * 10, 5, i * 6 + N(2, 5 + i) * 6, N, 20 + i, H, BIG_LAYERS, 0.8, 2.5);
  // 날개: 위에서 보면 몸통 양옆(±y)으로 펼침 — 앞 날개깃 선(어깨 → 날개 끝)에서 뒤로 흐르는 불깃, 퍼덕임 = 펼친 폭·끝 위치
  for (const sg of [-1, 1]) {
    const span = 34 + 16 * flap, tipX = -6 - 8 * flap, n = 9;
    for (let j = n - 1; j >= 0; j--) {
      const u = j / (n - 1), x = 2 + (tipX - 2) * u - Math.sin(u * Math.PI) * 3, y = sg * (4 + span * u);
      flameBlade(p, x, y, -0.96, sg * 0.28, 12 + 16 * Math.sin(Math.PI * (0.15 + u * 0.7)), 3.4 - u * 1.2, -sg * 2, N, 40 + j + (sg > 0 ? 20 : 0), H, BIG_LAYERS, 0.6, 1.5);
    }
    for (let u = 0; u <= 1; u += 0.02) { const x = 2 + (tipX - 2) * u - Math.sin(u * Math.PI) * 3, y = sg * (4 + span * u); px(p, x, y, H[1]); px(p, x - 1, y, H[3]); }
  }
  // 몸통·머리
  for (let x = -14; x <= 12; x += 0.5) { const w = 6.5 * Math.sin(Math.PI * (x + 14) / 26) + 0.5; for (let s = -w; s <= w; s += 0.5) { const e = Math.abs(s) / w; px(p, x, s, e > 0.75 ? H[4] : e > 0.4 ? H[2] : H[1], 1); } }
  solid(p, 16, 0, 4.5, H[3]); solid(p, 16.5, -0.5, 3, H[1]); px(p, 21, 0, H[0]); px(p, 22, 0, H[2]); px(p, 18, -2, H[7]); px(p, 18, 2, H[7]);   // 머리·부리·눈
  p.glow(4, 0, 34, H[3], 0.35); p.glow(14, 0, 10, H[1], 0.3);
  looped(t, D, 22, o.seed, (r) => ({ y: r.range(-30, 30), x: r.range(-20, 10), v: r.range(40, 90), life: r.range(0.25, 0.5), ph: r.range(0, 6) }),
    (q, age) => { const k = clamp(1 - age / q.life); ember(p, q.x - age * q.v, q.y * (1 + age), k, q.ph > 4 ? 2 : 1, E, q.ph + age * 30); });
}
