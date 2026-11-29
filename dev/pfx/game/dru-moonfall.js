// 회귀의 들판 — 드루이드 만월 시작(0.80 가안): 하늘에서 따뜻한 달빛 기둥이 내리꽂히고, 발밑에 둥근 달빛이 번진 뒤 가루가 흩어짐 (Claude, 회차 110)
// 인물 각성·궁극기 단계 = 포인트색 크게(DESIGN 10장) → 크림 달빛을 크게, 화면 가장자리 번쩍임은 게임 쪽 / 원점 = 발밑
import { fit, clamp, ease, rng, TAU } from "../../core/index.js";
import { MN, px } from "./dru-pal.js";
export const meta = {
  name: "Druid moonfall", desc: "A warm column of moonlight drops from the sky onto the druid, spreads into a moonlit pool and scatters motes.",
  tags: ["game", "buff", "burst"], size: [120, 200], origin: [60, 160], duration: 0.75, loop: false, fps: 30, bg: "ground",
  options: { seed: 59 },
};
export function draw(p, t, o) {
  const M = fit(MN, 5), drop = ease.inQuad(clamp(t / 0.12)), fade = 1 - clamp((t - 0.25) / 0.35);
  const top = -150, bot = top + (0 - top) * drop, w = 7 * fade + 1;   // 달빛 기둥
  for (let y = top; y <= bot; y++) { const u = (y - top) / 150; for (let x = -w; x <= w; x++) { const e = Math.abs(x) / w; px(p, x, y, e < 0.3 ? M[3] : e < 0.7 ? M[2] : M[1], (e < 0.7 ? 0.85 : 0.4) * fade * (0.4 + 0.6 * u)); } }
  if (drop >= 1) { const k = clamp((t - 0.12) / 0.5);
    p.disc(0, 0, 10 + 26 * ease.outCubic(k), M[3], d => 0.45 * (1 - k) * (1 - d * d));
    p.glow(0, -6, 26, M[3], 0.6 * (1 - k));
    for (let i = 0; i < 18; i++) { const r = rng(o.seed, i), a = r.range(0, TAU), d = 6 + k * r.range(16, 40); px(p, Math.cos(a) * d, Math.sin(a) * d * 0.5 - Math.sin(Math.PI * k) * r.range(6, 20), k < 0.5 ? M[4] : M[2], 1 - k); } }
  p.glowLine(0, top, 0, bot, 10, M[2], 0.25 * fade);
}
