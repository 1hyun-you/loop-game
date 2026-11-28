// 회귀의 들판 — 그림자 뜯기(0.78): 적 발밑 그림자가 찢겨 위로 들리며 조각조각 흩어짐 (굳음 0.8초) (Claude, 회차 108)
import { fit, clamp, ease, rng } from "../../core/index.js";
import { SH, TL, px } from "./rog-pal.js";
export const meta = {
  name: "Rogue shadow tear", desc: "The target's floor shadow is ripped up along a teal tear line and shreds into flakes that drift upward.",
  tags: ["game", "shadow", "hit"], size: [56, 56], origin: [28, 40], duration: 0.55, loop: false, fps: 30, bg: "ground",
  options: { rx: 13, seed: 17 },
};
export function draw(p, t, o) {
  const K = fit(SH, 7), T = fit(TL, 5), rx = o.rx, k = clamp(t / 0.55), lift = ease.outCubic(clamp(t / 0.25)) * 12;
  for (let y = -5; y <= 5; y++) for (let x = -rx; x <= rx; x++) { const d = (x / rx) ** 2 + (y / 5) ** 2; if (d > 1) continue;
    const up = y < Math.sin(x * 0.7) * 1.5;                       // 찢긴 선 위쪽 절반이 들림
    if (up) { if (rng(o.seed, x + 50, y + 50).next() < k * 1.3) continue; px(p, x, y - lift, d > 0.6 ? K[3] : K[1], 1 - k * 0.6); }
    else px(p, x, y, K[1], 0.7 * (1 - k)); }
  if (t < 0.2) for (let x = -rx; x <= rx; x++) px(p, x, Math.sin(x * 0.7) * 1.5, x % 3 ? T[2] : T[4], 1 - t / 0.2);
  for (let i = 0; i < 12; i++) { const r = rng(o.seed, i), x0 = r.range(-rx, rx), kk = clamp((t - 0.1 - r.range(0, 0.15)) / 0.35); if (kk <= 0 || kk >= 1) continue;
    px(p, x0 + Math.sin(kk * 6 + i) * 2, -lift - kk * 16, i % 4 ? K[2] : T[2], 1 - kk); }
}
