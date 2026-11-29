// 회귀의 들판 — 프리스트 보호막이 피격을 막고 깨짐(회차 110 C5): 막이 한 번 밝아진 뒤 둥근 껍질 조각 10개로 갈라져 천천히 흩어짐 (Claude)
// 막은 쪽(+x = 맞은 방향, 게임 rot)에 흰빛 번쩍임 / 반지름 24칸, 따라감 권장
import { fit, clamp, ease, rng } from "../../core/index.js";
import { LW, SK, px } from "./pri-pal.js";
export const meta = {
  name: "Priest ward break", desc: "The pale-sky bubble flares where it was struck, then splits into ten curved shell shards drifting outward.",
  tags: ["game", "shield", "break"], size: [96, 96], origin: [48, 48], duration: 0.4, loop: false, fps: 30, bg: "ground",
  options: { radius: 24, seed: 9 },
};
export function draw(p, t, o) {
  const W = fit(LW, 5), S = fit(SK, 5), R = o.radius, k = clamp(t / meta.duration), go = ease.outCubic(clamp((t - 0.06) / 0.34));
  if (t < 0.08) { for (let a = 0; a < Math.PI * 2; a += 0.03) px(p, Math.cos(a) * R, Math.sin(a) * R, W[4], 0.9); p.glow(R * 0.8, 0, 10, W[4], 0.6 * (1 - t / 0.08)); return; }
  for (let i = 0; i < 10; i++) {
    const r = rng(o.seed, i), a0 = (i / 10) * Math.PI * 2 + r.range(-0.1, 0.1), span = 0.45, d = R + go * r.range(10, 22), sp = r.range(-0.6, 0.6) * go;
    for (let a = a0 - span / 2; a < a0 + span / 2; a += 0.05) for (let s = 0; s < 2; s++)
      px(p, Math.cos(a + sp) * (d - s), Math.sin(a + sp) * (d - s), s ? S[3] : S[2], (1 - k) * 0.85);
  }
}
