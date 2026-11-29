// 회귀의 들판 — 연성 화염 등불 불줄기 (루프): 등불에서 적까지 휘어 굽이치는 불줄기, 불꽃 덩이가 줄기를 타고 흘러감 (Claude, 회차 110 C1)
// 원점 = 등불, 끝 = (+128, 0) — 게임: dir = 적 방향, sx = 거리 ÷ 128, sy = 1 / heat 0·1·2 = 이어진 시간(0~1초·1~2초·2초 이상)에 따라 굵고 하얗게 달아오름 (키 3개로 굽기)
import { clamp, TAU } from "../../core/index.js";
import { noiseFor, solid, looped } from "../fire/_lib.js";
import { HOT, px } from "./pyr-pal.js";
export const meta = {
  name: "Pyro lantern stream", desc: "A bending stream of fire reaching from the lantern to its target, blobs of flame running along it; hotter versions are thicker and glow white-gold.",
  tags: ["game", "fire", "beam", "loop"], size: [140, 40], origin: [6, 20], duration: 0.5, loop: true, fps: 20, bg: "ground",
  options: { heat: 0, len: 128, seed: 71 },
};
const D = meta.duration, NL = noiseFor(D);
export function draw(p, t, o) {
  const H = HOT(), L = o.len, hk = o.heat, ph = t / D, W = 1.2 + hk * 1.1, amp = 7 - hk * 1.5;
  const Y = (u) => Math.sin(u * 7 - ph * TAU) * amp * Math.sin(Math.PI * u) + NL(t, 4, 3, u * 3) * 1.2;
  for (let x = 0; x <= L; x += 0.5) { const u = x / L, y = Y(u), w = W * (0.7 + 0.3 * Math.sin(Math.PI * u)) + NL(t, 9, 5, u * 20) * 0.4;
    for (let s = -w - 1; s <= w + 1; s += 0.5) { const e = Math.abs(s) / (w + 1);
      const c = e > 0.75 ? H[6 - hk] : e > 0.45 ? H[4 - hk] : hk === 2 ? H[0] : hk === 1 ? H[1] : H[2]; px(p, x, y + s, c, e > 0.75 ? 0.6 : 1); } }
  for (let i = 0; i < 6; i++) { const u = ((i / 6 + ph) % 1), x = u * L; p.glow(x, Y(u), 5 + hk * 2, H[2], 0.25 + hk * 0.08); solid(p, x, Y(u), W * 0.9 + 0.6, H[1 - Math.min(1, hk)]); }
  p.glow(L, 0, 8 + hk * 4, H[2], 0.4 + hk * 0.15);
}
