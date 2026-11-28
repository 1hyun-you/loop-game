// 회귀의 들판 — 도적 연성 그림자 도둑(0.78, 루프): 적 발밑 그림자가 일렁이고, 흔들리는 그림자 실을 타고 그림자 조각이 도적에게 빨려 옴 (Claude, 회차 108)
// 원점 = 도적, +x 방향 120칸 끝 = 적 (게임에서 각도·길이 sx) — 사령술사 혼 흡수와 구분: 영혼 얼굴·청백 빛 없음, 먹색 실·조각
import { fit, TAU, clamp } from "../../core/index.js";
import { SH, SV, TL, px } from "./rog-pal.js";
export const meta = {
  name: "Rogue shadow thief", desc: "A wavering thread of shadow runs from the target's rippling floor shadow to the thief, scraps of shadow sliding along it.",
  tags: ["game", "drain", "loop"], size: [140, 32], origin: [6, 16], duration: 0.5, loop: true, fps: 20, bg: "ground",
  options: { len: 120, seed: 21 },
};
const yAt = (u, ph, L) => Math.sin(u * 9 - ph * TAU * 2) * 2.6 * Math.sin(Math.PI * u);
export function draw(p, t, o) {
  const S = fit(SV, 7), K = fit(SH, 7), T = fit(TL, 5), L = o.len, ph = t / meta.duration;
  // 적 발밑 그림자 (일렁임)
  const rx = 9 + Math.sin(ph * TAU) * 1.2;
  for (let y = -4; y <= 4; y++) for (let x = -rx; x <= rx; x++) { const d = (x / rx) ** 2 + (y / 4) ** 2; if (d <= 1) px(p, L + x, y + 3, d > 0.6 ? K[3] : K[1], 0.75); }
  for (let x = 0; x <= L; x++) { const u = x / L, y = yAt(u, ph, L);
    px(p, x, y, K[1], 0.95); px(p, x, y + 1, K[2], 0.8); if ((x + Math.floor(ph * 40)) % 9 === 0) px(p, x, y - 1, S[3], 0.7); }
  for (let i = 0; i < 6; i++) { const u = 1 - ((ph + i / 6) % 1), x = u * L, y = yAt(u, ph, L), sz = 1.6 + (1 - u) * 0.8;   // 빨려 오는 조각
    p.disc(x, y, sz, K[0], 0.95); px(p, x + 1, y - 1, i % 2 ? T[2] : K[4], 0.9); }
  p.glow(2, 0, 4, T[2], 0.25 + 0.15 * Math.sin(ph * TAU * 2));
}
