// 회귀의 들판 — 프리스트 연성 십자 긋기(회차 110 C5): 빛 칼날이 적 몸에 긋는 한 획 — 순식간에 그어진 뒤 금빛으로 새겨져 잠깐 남음 (Claude)
// 한 획 = +x 방향 길이 len (세로 획 = 게임 rot π/2, 0.15초 뒤 가로 획 = rot 0) → 두 획이 겹쳐 같은 길이 십자(종교 십자가 비율 아님)
// long = 가로 획이 양옆 적까지 길게: 가늘고 길게, 양끝에 작은 불티 / 적을 따라감(e), len 기본 16(반 길이 = 적 반지름 + 8)
import { fit, clamp, ease, rng } from "../../core/index.js";
import { GD, LW, SK, px, glint } from "./pri-pal.js";
export const meta = {
  name: "Priest cross stroke", desc: "One stroke of a light blade flashes across the target and stays engraved in gold for a moment; two strokes make an even cross, the long one reaching neighbors.",
  tags: ["game", "slash", "hit"], size: [148, 24], origin: [74, 12], duration: 0.4, loop: false, fps: 30, bg: "ground",
  options: { len: 16, long: 0, seed: 6 },
};
export function draw(p, t, o) {
  const G = fit(GD, 7), W = fit(LW, 5), S = fit(SK, 5), L = o.len, Lg = !!o.long, open = ease.outExpo(clamp(t / 0.05)), fade = clamp((t - 0.18) / 0.22);
  const flash = t < 0.06, w0 = Lg ? 1.2 : 1.8;
  for (let x = -L; x <= -L + 2 * L * open; x += 0.5) {
    const u = (x + L) / (2 * L), w = w0 * Math.pow(Math.sin(Math.PI * u), 0.5) + 0.3;
    for (let s = -w; s <= w; s += 0.5) {
      const e = Math.abs(s) / w, c = flash ? (e < 0.5 ? W[4] : G[6]) : e < 0.4 ? G[6] : G[4];
      px(p, x, s, c, (1 - fade) * (e > 0.7 ? 0.6 : 1));
    }
  }
  if (!flash && fade < 1) p.glowLine(-L * 0.9, 0, L * 0.9, 0, 4, G[4], 0.25 * (1 - fade));   // 새겨진 금빛 잔광
  if (flash) glint(p, Math.round(-L + 2 * L * open), 0, 3, W[4], S[2], 1);
  if (Lg) for (const sd of [-1, 1]) for (let i = 0; i < 4; i++) {           // 양끝 불티
    const r = rng(o.seed, i + (sd > 0 ? 10 : 0)), q = clamp((t - 0.04) / 0.25); if (q <= 0 || q >= 1) continue;
    px(p, sd * (L + r.range(0, 6) * q), r.range(-6, 6) * q, i % 2 ? G[5] : W[3], 1 - q);
  }
}
