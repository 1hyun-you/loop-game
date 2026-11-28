// 회귀의 들판 — 투기살(0.75): 초승달 모양 붉은 검기 (루프, 게임에서 날아가는 위치를 옮김, Claude, 회차 106)
// 볼록한 쪽이 앞(+x), 바깥 테가 가장 밝고 안쪽으로 갈수록 짙은 붉은색, 안쪽 가장자리는 들쭉날쭉, 뒤로 불티가 흩어짐
import { cycle, fit, TAU, WHITE } from "../../core/index.js";
export const meta = {
  name: "War wave", desc: "A crescent blade of red fighting spirit: white-hot front rim, deep red body thinning to ragged horns, embers shed behind.",
  tags: ["game", "projectile", "loop"], size: [56, 60], origin: [30, 30], duration: 0.3, loop: true, fps: 30, bg: "ground",
  options: { palette: ["#1a0508", "#4a0c12", "#8a1420", "#c4202a", "#ee4a30", "#ff8a4a", "#ffd09a"], radius: 17, seed: 4 },
};
export function draw(p, t, o) {
  const C = fit(o.palette, 7), R = o.radius, ph = t / meta.duration;
  const ox = -R * 0.35, ix = -R * 0.85, ir = R * 1.02;   // 바깥 원 중심 ox, 안쪽 원(빼는 원) 중심 ix·반지름 ir
  p.glow(R * 0.45, 0, R * 0.9, C[4], 0.16);
  for (let y = -R; y <= R; y++) for (let x = -R - 4; x <= R; x++) {
    const dO = Math.hypot(x - ox, y), dI = Math.hypot(x - ix, y);
    if (dO > R || dI < ir) continue;
    const edge = R - dO;
    const inner = dI - ir;   // 안쪽 가장자리에서 떨어진 거리
    const rag = Math.sin(y * 1.7 + ph * TAU * 2) > 0.55 && inner < 1.2;
    if (rag) continue;
    const c = edge < 1 ? (Math.abs(y) < R * 0.55 ? WHITE : C[6]) : edge < 2.2 ? C[6] : edge < 3.6 ? C[5] : inner < 1.6 ? C[1] : inner < 3 ? C[2] : C[4];
    p.dot(x, y, c, Math.abs(y) > R * 0.82 ? 0.75 : 1);
  }
  // 뒤로 흩어지는 불티
  cycle(t, meta.duration, 10, o.seed, 0.22, (age, life, r) => {
    const k = age / life, y0 = r.range(-R * 0.8, R * 0.8), x0 = ox + Math.sqrt(Math.max(0, R * R - y0 * y0)) - 3;
    const x = x0 - 6 - k * 14, y = y0 * (1 + k * 0.15);
    p.dot(x, y, k < 0.4 ? C[6] : k < 0.7 ? C[5] : C[3], 1 - k);
  });
}
