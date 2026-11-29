// 회귀의 들판 — 프리스트 축복 일제 발동 빛 파동(회차 110 C5, 피해 없음): 고리 없이 퍼지는 따뜻한 빛무리 + 돌아가는 빛살 + 떠오르는 빛 알갱이 (Claude)
// 음파 고리들과 구분: 테두리 선 없는 채운 빛, 빛살 12줄기 / big = 넘치는 기도 4단계: 빛살 16줄기·하늘빛 심지·더 크게
// 반지름 160칸 기준 (게임 R에 맞춰 s), 원점 = 프리스트, 바닥 층 권장 (캐릭터를 가리지 않게 가운데 옅음)
import { fit, clamp, ease, rng } from "../../core/index.js";
import { GD, LW, SK, px, soft } from "./pri-pal.js";
export const meta = {
  name: "Priest blessing bloom", desc: "A warm ringless bloom of light swells out with slowly turning rays and rising motes of light; the big version has more rays and a sky-blue core.",
  tags: ["game", "ground", "light", "burst"], size: [344, 344], origin: [172, 172], duration: 0.75, loop: false, fps: 30, bg: "ground",
  options: { radius: 160, big: 0, seed: 7 },
};
export function draw(p, t, o) {
  const G = fit(GD, 7), W = fit(LW, 5), S = fit(SK, 5), k = clamp(t / meta.duration), Bg = !!o.big, R = o.radius * (0.2 + 0.8 * ease.outQuart(k)), al = 1 - ease.inQuad(k);
  // 빛무리: 가운데는 옅게(캐릭터 보이게), 가장자리 쪽 진하게 → 바깥으로 녹아 없어짐
  p.disc(0, 0, R, W[3], d => al * 0.32 * Math.sin(Math.PI * Math.min(1, d * 1.15)) * (d < 0.25 ? d / 0.25 : 1));
  p.disc(0, 0, R * 0.92, G[4], d => al * 0.14 * (d > 0.5 ? (1 - d) * 2 : d * 2));
  // 빛살: 가늘고 긴 쐐기, 천천히 돎
  const n = Bg ? 16 : 12, rot = k * 0.5;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + rot, len = R * (i % 2 ? 0.75 : 1.05);
    for (let s = R * 0.18; s < len; s += 0.8) {
      const u = s / len, w = 1.6 * (1 - u) + 0.3;
      for (let q = -w; q <= w; q += 0.6) px(p, Math.cos(a) * s - Math.sin(a) * q, Math.sin(a) * s + Math.cos(a) * q, Math.abs(q) < w * 0.4 ? W[4] : G[5], al * 0.55 * (1 - u));
    }
  }
  // 떠오르는 빛 알갱이 (위쪽으로 천천히)
  for (let i = 0; i < (Bg ? 26 : 18); i++) {
    const r = rng(o.seed, i), a = r.range(0, Math.PI * 2), d = r.range(0.2, 0.95) * R, rise = k * r.range(10, 26);
    const x = Math.cos(a) * d, y = Math.sin(a) * d - rise, tw = 0.5 + 0.5 * Math.sin(t * 30 + i);
    px(p, x, y, tw > 0.5 ? W[4] : G[5], al * 0.9); if (tw > 0.8) { px(p, x + 1, y, G[4], al * 0.5); px(p, x, y - 1, G[4], al * 0.5); }
  }
  if (Bg) soft(p, 0, 0, 22 * (1 - k * 0.5), S[3], 0.45 * al);
  if (t < 0.1) p.glow(0, 0, 40, W[4], 0.55 * (1 - t / 0.1));
}
