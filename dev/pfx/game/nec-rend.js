// 회귀의 들판 — 사령술사 연성 넋 가르기(0.32초): ghost = 0 첫 긋기 = 보라 몸통 + 청백 날 테의 짧은 칼자국 / ghost = 1 한 박자 뒤 넋 긋기 = 같은 자리 옅은 청백 이중 자국, 갈라진 틈에서 안개가 피어오름 (Claude, 회차 110)
// 도적 은빛 칼자국과 구분: 은백·청록 없음, 넋 긋기는 실선이 아닌 반투명 두 겹 / 원점 = 적 몸, +x = 긋는 방향
import { fit, clamp, ease, rng } from "../../core/index.js";
import { NV, SC, px } from "./nec-pal.js";
export const meta = {
  name: "Necro soul rend", desc: "A short violet cut edged in pale blue; a beat later a translucent double cut crosses the same spot and mist seeps from the split.",
  tags: ["game", "slash", "hit"], size: [48, 32], origin: [24, 16], duration: 0.32, loop: false, fps: 30, bg: "ground",
  options: { len: 15, ghost: 0, seed: 31 },
};
export function draw(p, t, o) {
  const V = fit(NV, 7), S = fit(SC, 7), L = o.len, g = !!o.ghost, open = ease.outExpo(clamp(t / (g ? 0.08 : 0.05))), fade = clamp((t - 0.1) / 0.22);
  for (const off of g ? [-1.6, 1.6] : [0]) for (let i = 0; i <= 40 * open; i++) {
    const u = i / 40, x = -L + 2 * L * u, y = Math.sin(u * Math.PI) * -1.4 + off, w = (g ? 0.8 : 1.4) * Math.sin(Math.PI * u) + 0.4, tail = (1 - fade * (1 - u * 0.5)) * (1 - clamp((t - 0.24) / 0.08));
    if (tail <= 0.02) continue;
    for (let s = -w; s <= w; s += 0.5) { const e = Math.abs(s) / w;
      px(p, x, y + s, g ? (e < 0.5 ? S[5] : S[3]) : s < -w * 0.35 ? S[4] : e < 0.5 ? V[3] : V[5], tail * (g ? 0.5 : e > 0.7 ? 0.75 : 1)); }
  }
  if (g) for (let i = 0; i < 6; i++) { const r = rng(o.seed, i), k = clamp((t - 0.05) / 0.27), x = r.range(-L * 0.7, L * 0.7); p.disc(x, -k * r.range(5, 9), 1.8 * (1 - k) + 0.5, V[5], 0.45 * (1 - k)); }   // 갈라진 틈의 안개
  p.glowLine(-L, 0, -L + 2 * L * open, 0, 3, S[4], (g ? 0.4 : 0.25) * (1 - fade));
}
