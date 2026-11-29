// 회귀의 들판 — 사령술사 영혼 등불 줄기(루프): 적 몸에서 뜯겨 나온 영혼이 꼬인 두 가닥 줄기를 타고 등불로 흘러 듦 (Claude, 회차 110)
// 원점 = 등불, +x 방향 len칸 끝 = 적 (게임에서 각도·길이 sx) — 도적 그림자 실(먹색 한 줄)과 구분: 보라 두 가닥 꼬임 + 청백 영혼 덩이
// thick = 귀속 중 굵게 (1 → 1.5)
import { fit, TAU, clamp, rng } from "../../core/index.js";
import { NV, SC, px, flame } from "./nec-pal.js";
export const meta = {
  name: "Necro soul stream", desc: "Two twisted violet strands run from the target to the lantern; pale-blue soul clots slide along them into the lantern.",
  tags: ["game", "drain", "loop"], size: [152, 30], origin: [6, 15], duration: 0.6, loop: true, fps: 20, bg: "ground",
  options: { len: 136, thick: 1, seed: 5 },
};
export function draw(p, t, o) {
  const V = fit(NV, 7), S = fit(SC, 7), L = o.len, ph = t / meta.duration, k = o.thick;
  const yA = (u, s) => Math.sin(u * 11 + ph * TAU * 2 + s) * 3.2 * k * Math.sin(Math.PI * Math.min(1, u * 1.15));
  for (let x = 0; x <= L; x += 0.5) {                         // 꼬인 두 가닥 (보라 바깥 + 청백 안)
    const u = x / L, a = 0.55 + 0.35 * Math.sin(u * 30 + ph * TAU * 3);
    for (const s of [0, Math.PI]) { const y = yA(u, s);
      px(p, x, y, V[4], 0.8 * a); px(p, x, y + 1, V[2], 0.6 * a); if (k > 1.2) px(p, x, y - 1, V[5], 0.55 * a); }
    if (Math.floor(x) % 2 === 0) px(p, x, (yA(u, 0) + yA(u, Math.PI)) / 2, S[3], 0.35 * a);
  }
  for (let i = 0; i < 5; i++) {                              // 영혼 덩이: 적 → 등불 (등불에 가까울수록 작아짐)
    const u = 1 - ((ph + i / 5) % 1), x = u * L, y = (yA(u, 0) + yA(u, Math.PI)) / 2, r = (1.1 + u * 1.4) * k;
    p.disc(x, y, r + 1.2, V[5], 0.35); p.disc(x, y, r, S[4], 0.9); px(p, x + 1, y, S[6], 0.9);
    for (let j = 1; j < 4; j++) px(p, x + j * 1.5, y + Math.sin(j + ph * 9) * 0.6, S[3], 0.5 - j * 0.12);   // 꼬리 (적 쪽)
  }
  const sw = ph * TAU * 2;                                  // 적 몸에서 뜯기는 영혼 (흔들리는 작은 불꽃)
  flame(p, L - 2, 0, 2.6 * k, 6 * k, sw, [V[4], S[2], S[4], S[5]], 0.75);
  p.glow(0, 0, 6 * k, S[4], 0.35 + 0.15 * Math.sin(ph * TAU * 2)); p.glow(L, 0, 5, S[3], 0.2);
}
