// 회귀의 들판 — 사령술사 귀속 강화 중(루프, 8초 동안): 발밑 옅은 보라 안개 + 영혼 불꽃 3개가 발 둘레를 낮게 돎 (Claude, 회차 110)
// 몸을 가리지 않음: 불꽃은 몸 양옆·뒤로만 지나가고 앞(아래쪽)에서는 작아짐, 바닥 층 / 원점 = 사령술사 발밑
import { fit, TAU } from "../../core/index.js";
import { NV, SC, px, area, flame } from "./nec-pal.js";
export const meta = {
  name: "Necro bind aura", desc: "A faint violet mist pools at the feet while three small soul flames circle low around them.",
  tags: ["game", "aura", "loop"], size: [60, 40], origin: [30, 24], duration: 1.2, loop: true, fps: 20, bg: "ground",
  options: { rx: 22, ry: 8 },
};
export function draw(p, t, o) {
  const V = fit(NV, 7), S = fit(SC, 7), ph = t / meta.duration * TAU, rx = o.rx, ry = o.ry;
  area(p, -rx - 3, -ry - 3, rx + 3, ry + 3, (x, y, q) => { const d = Math.hypot(x / (rx + 2), y / (ry + 2)); if (d > 1) return; q.c = d > 0.75 ? V[4] : V[2]; q.a = 0.28 * (1 - d * 0.6) * (0.85 + 0.15 * Math.sin(ph * 2 + x * 0.3)); });
  for (let i = 0; i < 3; i++) { const a = ph + i / 3 * TAU, x = Math.cos(a) * rx, y = Math.sin(a) * ry, front = Math.sin(a) > 0.3, s = front ? 0.6 : 1;
    flame(p, x, y - 1, 1.8 * s, 5 * s, ph * 4 + i, [V[5], S[3], S[4], S[5]], front ? 0.5 : 0.85); p.glow(x, y - 2, 5, S[4], 0.25 * s); }
  for (let i = 0; i < 6; i++) { const k = (t / meta.duration * 2 + i / 6) % 1, x = Math.cos(i * 2.3) * rx * 0.8; px(p, x, -k * 12, S[3], 0.6 * (1 - k)); }
}
