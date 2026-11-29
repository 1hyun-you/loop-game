// 회귀의 들판 — 사령술사 넋 먹는 칼날 벤 적 기운(0.35초): 적 몸에서 청백 김이 뜯겨 나와 꼬이며 +x(칼날 쪽)로 빨려 감 (Claude, 회차 110)
// 원점 = 맞은 적 몸 가운데, +x = 사령술사 쪽 (게임에서 각도) — 끌려가는 것은 적이 아니라 기운만
import { fit, clamp, ease } from "../../core/index.js";
import { NV, SC, px } from "./nec-pal.js";
export const meta = {
  name: "Necro spirit sip", desc: "A pale wisp of spirit tears out of the struck enemy and twists away toward the blade.",
  tags: ["game", "drain", "hit"], size: [48, 28], origin: [12, 14], duration: 0.35, loop: false, fps: 30, bg: "ground",
  options: { len: 28 },
};
export function draw(p, t, o) {
  const V = fit(NV, 7), S = fit(SC, 7), k = ease.inQuad(clamp(t / 0.3)), L = o.len;
  for (let i = 0; i < 18; i++) { const u = i / 17, s = u * (0.35 + 0.65 * k), x = s * L + k * L * 0.3, y = Math.sin(u * 8 + t * 30) * 2 * (1 - u * 0.5) - u * 3, a = (1 - k) * (1 - u * 0.6);
    p.disc(x, y, 1.6 - u * 0.8, i < 5 ? S[4] : V[5], 0.75 * a); if (i % 3 === 0) px(p, x, y, S[5], a); }
  if (t < 0.1) p.glow(0, 0, 6, S[4], 0.5 * (1 - t / 0.1));
}
