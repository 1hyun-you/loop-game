// 회귀의 들판 — 사령술사 망령 일어남(0.7초): 연기 세 가닥이 나선으로 감아 오르며 위에서 두건 모양으로 모였다 흩어짐 (Claude, 회차 110)
// 고리 없음(옛 소환 고리 대체) / ground = 0: 등불에서 피어오름(영혼 7개 차서 망령 소환), 1: 묘비 밑 땅에서 스며 오름(묘비 망령)
// 원점 = 피어오르는 자리 (등불 또는 묘비 밑), 두건 위치 = 원점 위 30칸 ≈ 망령 그림 자리
import { fit, clamp, ease, TAU, rng } from "../../core/index.js";
import { NV, SC, AS, px, area } from "./nec-pal.js";
export const meta = {
  name: "Necro wraith rise", desc: "Three smoke strands spiral upward and gather into a hooded shape that the wraith steps out of; the grave version seeps up from dark soil.",
  tags: ["game", "summon", "smoke"], size: [64, 76], origin: [32, 58], duration: 0.7, loop: false, fps: 30, bg: "ground",
  options: { ground: 0, h: 30, seed: 13 },
};
export function draw(p, t, o) {
  const V = fit(NV, 7), S = fit(SC, 7), A = fit(AS, 7), H = o.h, k = clamp(t / 0.45), out = clamp((t - 0.45) / 0.25);
  if (o.ground) {                                           // 땅 스밈: 짙은 흙빛 얼룩 + 갈라진 틈 사이 청백
    const g = ease.outCubic(clamp(t / 0.15)) * (1 - out * 0.7);
    area(p, -14, -6, 14, 6, (x, y, q) => { const d = Math.hypot(x / 13, y / 4.5); if (d > 1) return; q.c = d > 0.7 ? A[2] : V[1]; q.a = g * (d > 0.7 ? 0.6 : 0.85); });
    for (let i = 0; i < 5; i++) { const r = rng(o.seed, i), a = r.range(0, TAU), L = r.range(5, 11); for (let s = 0; s < L; s++) px(p, Math.cos(a) * s, Math.sin(a) * s * 0.35, s < 3 ? S[3] : A[4], g * 0.8); }
  }
  for (let j = 0; j < 3; j++) {                             // 나선 연기 세 가닥
    for (let s = 0; s <= 1; s += 0.025) {
      if (s > k + 0.05 || s < out) continue;
      const a = s * TAU * 1.6 + j * TAU / 3 + t * 4, rr = (7 - 4 * s) * (1 + 0.3 * Math.sin(s * 9)), x = Math.cos(a) * rr, y = -s * H + Math.sin(a) * rr * 0.35;
      const front = Math.sin(a) > 0, w = 1.4 + 1.2 * (1 - s);
      p.disc(x, y, w, front ? V[5] : V[3], 0.55 * (1 - out)); if (front && j === 0 && Math.floor(s * 40) % 3 === 0) px(p, x, y, S[3], 0.7 * (1 - out));
    }
  }
  if (k > 0.6) {                                            // 두건 모양으로 모임 → 흩어짐 (그 자리에 망령 그림이 나타남)
    const g = clamp((k - 0.6) / 0.4) * (1 - out), y0 = -H;
    area(p, -9, y0 - 9, 9, y0 + 9, (x, y, q) => { const dy = y - y0; const inHood = dy < 0 ? Math.hypot(x, dy) < 7 : Math.abs(x) < 7 - dy * 0.1 && dy < 7 + Math.sin(x * 1.3 + t * 20) * 1.5;
      if (!inHood) return; q.c = Math.abs(x) > 5 || dy < -5 ? V[5] : V[3]; q.a = 0.6 * g; });
    px(p, -2.5, y0 - 1, S[5], g); px(p, 2, y0 - 1, S[5], g); p.glow(0, y0 - 1, 8, S[4], 0.35 * g);
  }
  p.glow(0, -4, 7, o.ground ? S[2] : S[4], 0.3 * (1 - out));
}
