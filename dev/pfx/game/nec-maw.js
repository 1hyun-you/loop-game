// 회귀의 들판 — 사령술사 무기 각성 A 봉혼(0.8초): 적이 선 자리 바닥에 낡은 등불 창 모양 구멍이 열려 그 자리에서 삼키고 닫힘 (Claude, 회차 110)
// 끌어당김 없음(원칙 '플레이어 선택권') — 구멍이 적 발밑에서 열리고 닫힐 뿐, 테두리 = 등불 불빛 혀(청백), 창살 3줄 = 낡은 등불 창
// 원점 = 적 발밑, radius = 적 크기에 맞춤 (기본 13칸 ≈ 적 반지름 10 + 여유) / lamp = 1: 등불 앞 작은 구멍 (radius 6 권장)
import { fit, clamp, ease, TAU, rng } from "../../core/index.js";
import { NV, SC, AS, px, area, flame } from "./nec-pal.js";
export const meta = {
  name: "Necro seal maw", desc: "A lantern-window shaped hole opens under the target, its rim licked by pale soul flame; it bites shut where the target stood and a soul spark blinks out.",
  tags: ["game", "ground", "seal"], size: [56, 48], origin: [28, 26], duration: 0.8, loop: false, fps: 30, bg: "ground",
  options: { radius: 13, seed: 7 },
};
export function draw(p, t, o) {
  const V = fit(NV, 7), S = fit(SC, 7), A = fit(AS, 7), R = o.radius;
  const open = ease.outBack(clamp(t / 0.22)), shut = ease.inCubic(clamp((t - 0.42) / 0.12)), gone = clamp((t - 0.55) / 0.25);
  const rx = R * open, ry = R * 0.62 * open * (1 - shut);    // 위아래 입술이 맞물리며 닫힘
  if (ry > 0.4) {
    area(p, -rx - 2, -ry - 2, rx + 2, ry + 2, (x, y, q) => {
      const dx = x / rx, dy = y / ry, oct = Math.max(Math.abs(dx), Math.abs(dy), (Math.abs(dx) + Math.abs(dy)) / 1.35);   // 팔각 창
      if (oct > 1.12) return;
      if (oct > 0.9) { q.c = A[3]; q.a = 0.9; return; }       // 낡은 테 (잿빛)
      const bar = Math.abs(x - Math.round(x / (rx * 0.5)) * rx * 0.5) < 0.6 && Math.abs(x) < rx * 0.8;   // 창살 3줄
      q.c = bar ? A[2] : oct > 0.7 ? V[2] : V[0]; q.a = bar ? 0.85 : 0.95;
    });
    const n = Math.max(6, Math.round(R * 0.9));            // 테두리 불빛 혀 (등불 불꽃처럼 흔들림)
    for (let i = 0; i < n; i++) { const a = i / n * TAU, r = rng(o.seed, i), fx = Math.cos(a) * rx * 1.02, fy = Math.sin(a) * ry * 1.02;
      flame(p, fx, fy, 1.1, 2.5 + r.range(0, 2.5) * (1 - shut), t * 30 + i, [V[5], S[3], S[4], S[5]], 0.8); }
    p.glow(0, 0, R + 4, S[3], 0.25 * open * (1 - shut));
  }
  if (shut >= 1 && gone < 1) {                              // 닫힌 자리: 이음매 한 줄 + 영혼 불씨가 위로 톡 튀었다 꺼짐
    for (let x = -R; x <= R; x++) px(p, x, Math.sin(x * 0.8) * 0.5, V[3], 0.8 * (1 - gone));
    const y = -ease.outCubic(gone) * 8; flame(p, 0, y, 1.6 * (1 - gone) + 0.4, 4 * (1 - gone), t * 20, [V[5], S[3], S[5], S[6]], 1 - gone);
    p.glow(0, y, 5, S[4], 0.5 * (1 - gone));
  }
}
