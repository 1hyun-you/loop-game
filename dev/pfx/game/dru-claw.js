// 회귀의 들판 — 드루이드 앞발 휩쓸기(연성 가시 덩굴 + 대검, 0.80 가안): 발톱 자국 3줄이 부채꼴로 앞을 휩쓸고 지나감 (Claude, 회차 110)
// 발톱 3줄 = 드루이드 대표 표현(다른 인물 사용 금지, REWORK_MEETING 1-2) / 늑대 = 가늘고 날카로운 초록 테 + 크림 날, 곰 = 굵고 넓은 갈색 + 흙 튐
// 원점 = 드루이드, 가운데 방향 +x, 반경 R칸(게임 86 ≈ 69칸), 110도 / side = -1 → 반대 앞발(휩쓰는 방향 반대, 게임은 flip 대신 이 옵션)
import { fit, clamp, ease, rng } from "../../core/index.js";
import { LF, BR, PL, MN, SOIL, px } from "./dru-pal.js";
export const meta = {
  name: "Druid paw swipe", desc: "Three claw marks sweep across a wide arc in front; thin and green for the wolf, thick and brown for the bear.",
  tags: ["game", "slash"], size: [168, 168], origin: [84, 84], duration: 0.32, loop: false, fps: 30, bg: "ground",
  options: { R: 69, arc: 110, bear: 0, side: 1, seed: 67 },
};
export function draw(p, t, o) {
  const G = fit(LF, 7), B = fit(BR, 7), Y = fit(PL, 6), M = fit(MN, 5), S = fit(SOIL, 6), bear = !!o.bear, half = (o.arc * Math.PI) / 360, sd = o.side < 0 ? -1 : 1;
  const sw = ease.outExpo(clamp(t / 0.1)), fade = clamp((t - 0.08) / 0.24);
  for (let j = 0; j < 3; j++) {
    const rad = o.R * ((bear ? 0.7 : 0.74) + j * (bear ? 0.11 : 0.085)), w = (bear ? 2.6 : 1.4) * (j === 1 ? 1.15 : 1), st = (j - 1) * 0.12 * sd, a0 = -half * sd + st, a1 = a0 + (2 * half - 0.12) * sd * sw;
    const n = Math.ceil(Math.abs(a1 - a0) * rad * 2);
    for (let i = 0; i <= n; i++) {
      const u = i / Math.max(1, n), a = a0 + (a1 - a0) * u, prog = (u * sw), tail = 1 - fade * (1 - prog * 0.7);   // 끝(앞쪽)이 늦게 사라짐
      if (tail <= 0.02) continue; const env = Math.pow(Math.sin(Math.PI * clamp(prog / sw)), 0.7), ww = w * env;
      const cx = Math.cos(a) * rad, cy = Math.sin(a) * rad;
      for (let s = -ww - 1; s <= ww + 1; s += 0.5) { const e = Math.abs(s) / (ww + 1), X = cx + Math.cos(a) * s, Y2 = cy + Math.sin(a) * s;
        const c = bear ? (e < 0.35 ? B[6] : e < 0.75 ? B[4] : B[2]) : (e < 0.3 ? M[3] : e < 0.7 ? G[6] : G[4]);
        px(p, X, Y2, c, tail * (e > 0.8 ? 0.6 : 1)); }
    }
    if (t < 0.12) { const a = a1, x = Math.cos(a) * rad, y = Math.sin(a) * rad; p.glow(x, y, 4, Y[3], 0.35); px(p, x, y, Y[5]); }   // 발톱 끝 번쩍임
  }
  if (bear) for (let i = 0; i < 12; i++) { const r = rng(o.seed, i), k = clamp((t - 0.04) / 0.26); if (k <= 0 || k >= 1) continue;   // 곰: 찢긴 흙 튐
    const a = r.range(-half, half), d = o.R * r.range(0.55, 0.95) + k * 10; px(p, Math.cos(a) * d, Math.sin(a) * d - Math.sin(Math.PI * k) * 6, S[i % 2 ? 4 : 2], 1 - k); }
}
