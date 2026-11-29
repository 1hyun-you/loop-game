// 회귀의 들판 — 드루이드 덩굴 덤불(무기 각성 A, 0.80 가안, 바닥 층 루프): 가시 잔가지와 잎 뭉치가 흔들리고 꽃망울이 맥박치는 덤불 자리 (Claude, 회차 110)
// 원점 = 덤불 가운데, 반경 R칸(게임 30 ≈ 24칸) / 게임에서 남은 시간(life 3초)으로 끝냄, 잡힌 적 위에는 dru-vine 작게
import { fit, rng, TAU } from "../../core/index.js";
import { LF, BR, PL, px, leaf, barb } from "./dru-pal.js";
export const meta = {
  name: "Druid bramble", desc: "A low patch of thorny twigs and leaf clumps that sways, with yellow buds pulsing.",
  tags: ["game", "ground", "loop"], size: [64, 52], origin: [32, 28], duration: 1.2, loop: true, fps: 20, bg: "ground",
  options: { R: 24, bear: 0, seed: 13 },
};
export function draw(p, t, o) {
  const G = fit(LF, 7), B = fit(BR, 7), Y = fit(PL, 6), R = o.R, ph = (t / meta.duration) * TAU, bear = !!o.bear;
  // 바닥 그늘 (실제 반투명)
  p.disc(0, 1, R * 0.95, G[0], d => 0.35 * (1 - d * d));
  // 가시 잔가지: 가운데에서 바깥으로 굽은 가지 (뒤 → 앞 순서)
  for (let i = 0; i < 11; i++) {
    const r = rng(o.seed, i), a = (i / 11) * TAU + r.range(-0.2, 0.2), L = R * r.range(0.65, 1), sw = Math.sin(ph + i) * 0.08;
    let x = 0, y = 0;
    for (let s = 0; s < L; s += 0.6) { const aa = a + sw + Math.sin(s * 0.3 + i) * 0.25; x = Math.cos(aa) * s; y = Math.sin(aa) * s * 0.6;
      px(p, x, y, bear ? B[s < L * 0.5 ? 2 : 3] : B[s < L * 0.5 ? 1 : 3]); if (bear && s < L * 0.4) px(p, x, y + 1, B[1]); }
    for (let s = L * 0.3; s < L; s += L * 0.3) barb(p, Math.cos(a) * s, Math.sin(a) * s * 0.6, a + (i % 2 ? 1.3 : -1.3), 1.8, B[5]);
  }
  // 잎 뭉치 (흔들림)
  for (let i = 0; i < 9; i++) { const r = rng(o.seed, i + 30), a = r.range(0, TAU), d = R * r.range(0.15, 0.75), sw = Math.sin(ph * 1 + i * 1.7) * 0.25;
    const x = Math.cos(a) * d, y = Math.sin(a) * d * 0.6 - 1; leaf(p, x, y, a + sw, bear ? 3.4 : 2.8, bear ? 1.8 : 1.4, bear ? [B[2], G[3], G[5]] : [G[2], G[4], G[6]]); }
  // 꽃망울 (맥박, 포인트색 작게)
  for (let i = 0; i < 4; i++) { const r = rng(o.seed, i + 60), a = r.range(0, TAU), d = R * r.range(0.2, 0.6), x = Math.cos(a) * d, y = Math.sin(a) * d * 0.6 - 2, k = 0.5 + 0.5 * Math.sin(ph * 2 + i * 1.6);
    px(p, x, y, Y[2]); px(p, x + 1, y, Y[3]); px(p, x, y - 1, k > 0.6 ? Y[5] : Y[3]); if (k > 0.7) p.glow(x, y, 3, Y[3], 0.25 * k); }
}
