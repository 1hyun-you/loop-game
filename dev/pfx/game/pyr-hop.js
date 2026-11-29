// 회귀의 들판 — 인물 각성 B 불티 한 번 튐 (0.2초): 작은 불씨가 포물선으로 '통' 튀어 다음 적에 내려앉으며 톡 불이 붙음 (Claude, 회차 110 C1)
// 원점 = 출발 적, 도착 = (+64, 0) — 게임에서 dir = 방향, s = 거리 ÷ 64 (반경 90 안이라 s ≤ 1.4) / 3번 튀면 3번 재생
import { clamp, ease, rng } from "../../core/index.js";
import { solid, spark } from "../fire/_lib.js";
import { HOT, px } from "./pyr-pal.js";
export const meta = {
  name: "Pyro spark hop", desc: "A little hot spark bounces in a quick arc from one enemy to the next, a dotted trail of afterglow behind it, and lands with a tiny pop of flame.",
  tags: ["game", "fire", "chain"], size: [88, 44], origin: [12, 30], duration: 0.26, loop: false, fps: 30, bg: "ground",
  options: { len: 64, height: 18, seed: 17 },
};
const at = (u, L, h) => [L * u, -h * 4 * u * (1 - u)];
export function draw(p, t, o) {
  const H = HOT(), L = o.len, k = clamp(t / 0.18), land = clamp((t - 0.18) / 0.08);
  for (let j = 1; j <= 7; j++) { const u = k - j * 0.06; if (u < 0) break; const [x, y] = at(u, L, o.height); px(p, x, y, j < 3 ? H[2] : H[5], (1 - j / 8) * (1 - land)); }
  if (k < 1) { const [x, y] = at(k, L, o.height); solid(p, x, y, 1.6, H[1]); px(p, x, y, H[0]); p.glow(x, y, 6, H[2], 0.45); }
  if (t > 0.17) { for (let i = 0; i < 6; i++) { const r = rng(o.seed, i), vx = r.range(-40, 40), vy = r.range(-60, -20); spark(p, L + vx * land * 0.12, vy * land * 0.12, vx, vy, 1 - land, [H[1], H[3], H[5], H[7]]); }
    solid(p, L, 0, 3 * (1 - land), H[3]); p.glow(L, 0, 8, H[2], 0.5 * (1 - land)); }
}
