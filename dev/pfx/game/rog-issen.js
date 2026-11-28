// 회귀의 들판 — 도적 궁극기 일섬(0.78): 화면을 가로지르는 거대한 한 줄 → 정적(0.4초) → 줄이 번쩍이며 조각나 흩어짐 (Claude, 회차 108)
// 원점 = 줄 가운데, 가로(+x) 300칸 (게임에서 sx로 화면 대각선 길이, sy로 폭) / 궁극기라 포인트색(청록) 크게
import { fit, clamp, ease, rng } from "../../core/index.js";
import { SH, SV, TL, px } from "./rog-pal.js";
export const meta = {
  name: "Rogue issen", desc: "One enormous line cuts the whole screen in a blink, hangs in dead silence, then flares and shatters into drifting shards.",
  tags: ["game", "ultimate", "slash"], size: [308, 56], origin: [154, 28], duration: 0.75, loop: false, fps: 30, bg: "ground",
  options: { len: 150, hold: 0.4, seed: 13 },
};
export function draw(p, t, o) {
  const S = fit(SV, 7), K = fit(SH, 7), T = fit(TL, 5), L = o.len, H = o.hold;
  const head = -L + 2 * L * ease.outExpo(clamp(t / 0.08)), brk = clamp((t - H) / (meta.duration - H));
  if (brk <= 0) {
    for (let x = -L; x <= head; x++) {
      const u = (x + L) / (2 * L), env = Math.min(1, Math.sin(Math.PI * u) * 3), shim = Math.sin(x * 0.3 + t * 40) > 0.7;
      const w = 7 * env + 0.5;
      for (let s = -w; s <= w; s += 0.5) {
        const e = Math.abs(s) / w;
        const c = e < 0.12 ? S[6] : e < 0.25 ? (shim ? T[4] : S[5]) : e < 0.4 ? T[2] : e < 0.7 ? K[1] : K[2];
        px(p, x, s, c, e > 0.7 ? 0.6 : e > 0.4 ? 0.85 : 1);
      }
    }
    p.glowLine(-L, 0, head, 0, 10, T[2], t < 0.1 ? 0.5 : 0.22);
    if (t < 0.1) p.glow(head, 0, 14, S[5], 0.7);
    return;
  }
  // 조각: 줄이 짧은 토막으로 나뉘어 위아래로 벌어지며 흩어짐
  if (brk < 0.15) p.glowLine(-L, 0, L, 0, 14, T[3], 0.8 * (1 - brk / 0.15));
  for (let i = 0; i < 40; i++) {
    const r = rng(o.seed, i), x0 = -L + (i + 0.5) * (2 * L / 40), len = r.range(3, 7), dy = r.sign() * r.range(4, 22) * ease.outCubic(brk), dx = r.range(-6, 6) * brk;
    const a = 1 - ease.inQuad(brk);
    for (let x = -len; x <= len; x++) px(p, x0 + x + dx, dy + x * r.range(-0.2, 0.2), Math.abs(x) < len * 0.4 ? S[6] : i % 3 ? S[4] : T[3], a);
  }
}
