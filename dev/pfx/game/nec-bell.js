// 회귀의 들판 — 사령술사 연성 조종(0.9초): 머리 위 반투명 낡은 종이 흔들려 '뎅', 금 간 울림 조각이 이지러지며 반경까지 번짐 (Claude, 회차 110)
// 울림 = 끊어지고 이지러진 잿빛 조각 3겹(깨끗한 고리 아님, 이펙트 중 유일한 둘레 표시 → 다른 기술은 고리 안 씀)
// 원점 = 사령술사 발밑, 종 = 위 34칸, radius = 반경 (140 → 112칸) / 망령 울부짖음은 nec-howl
import { fit, clamp, ease, TAU, rng } from "../../core/index.js";
import { NV, SC, AS, px, area } from "./nec-pal.js";
export const meta = {
  name: "Necro death knell", desc: "A translucent old bell swings above the head and tolls; broken, warped fragments of the peal spread out to the edge of its reach.",
  tags: ["game", "sound", "aoe"], size: [240, 230], origin: [120, 126], duration: 0.9, loop: false, fps: 30, bg: "ground",
  options: { radius: 112, by: -34, seed: 43 },
};
export function draw(p, t, o) {
  const V = fit(NV, 7), S = fit(SC, 7), A = fit(AS, 7), R = o.radius, by = o.by, bf = 1 - clamp((t - 0.55) / 0.3);
  const sw = Math.sin(t * 22) * 0.35 * Math.exp(-t * 3), cs = Math.cos(sw), sn = Math.sin(sw);   // 종 흔들림 (꼭대기 축)
  area(p, -12, by - 16, 12, by + 8, (x, y, q) => {          // 낡은 종 (반투명 잿빛 + 금)
    const lx = (x * cs + (y - by + 12) * sn), ly = (-x * sn + (y - by + 12) * cs);
    if (ly < 0 || ly > 18) return; const w = 4 + ly * 0.38 + (ly > 14 ? (ly - 14) * 0.8 : 0); if (Math.abs(lx) > w) return;
    const crack = Math.abs(lx - 2 - Math.sin(ly * 0.9) * 1.2) < 0.5 && ly > 4 && ly < 13, rim = Math.abs(lx) > w - 1.2 || ly > 16.5;
    q.c = crack ? S[4] : rim ? A[5] : A[3]; q.a = bf * (crack ? 0.95 : rim ? 0.95 : 0.7);
  });
  if (t > 0.08 && t < 0.25) { const k = (t - 0.08) / 0.17; p.glow(0, by + 6, 12, S[5], 0.7 * (1 - k)); }   // '뎅'
  for (let j = 0; j < 3; j++) {                             // 울림 조각 3겹
    const k = clamp((t - 0.1 - j * 0.1) / 0.55); if (k <= 0 || k >= 1) continue;
    const rr = R * ease.outCubic(k), f = (1 - k) * (j === 0 ? 1 : 0.7);
    for (let s = 0; s < 18; s++) { const r = rng(o.seed, j * 20 + s), a0 = s / 18 * TAU + j * 0.17, span = TAU / 18 * r.range(0.45, 0.75);
      for (let a = a0; a < a0 + span; a += 0.6 / Math.max(10, rr)) { const wob = Math.sin(a * 7 + j) * 2.5 * k, x = Math.cos(a) * (rr + wob), y = Math.sin(a) * (rr + wob) * 0.9;
        px(p, x, y, A[6], 0.9 * f); px(p, x * 0.985, y * 0.985, A[5], 0.75 * f); px(p, x * 0.965, y * 0.965, V[4], 0.5 * f); if (s % 4 === 0 && (a - a0) < 0.02) px(p, x, y, S[4], f); } }
  }
}
