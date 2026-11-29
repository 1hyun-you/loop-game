// 회귀의 들판 — 프리스트 발현 B 뻗는 울림 / 무기 각성 B 겹울림(회차 110 C5, 바닥 층): 한쪽으로 뻗는 120도 음파 부채 (Claude)
// 원점 = 프리스트, +x = 적 많은 방향 (게임 rot), 반경 260칸 / 물결 앞면 2줄 + 뒤쪽 옅은 부채 면 + 양 끝 가장자리 결
// last = 겹울림 마지막 겹: 앞면이 흰빛으로 굵어지고 앞쪽 흙먼지 (밀어냄 표시), 겹울림은 0.2초 간격 3번 재생
import { fit, clamp, ease, hex } from "../../core/index.js";
import { GD, LW, px, ringPx } from "./pri-pal.js";
export const meta = {
  name: "Priest reaching peal", desc: "A 120-degree fan of golden sound waves rushes one way; the last layer has a heavier white-gold front that kicks up dust.",
  tags: ["game", "ground", "wave", "cone"], size: [276, 464], origin: [8, 232], duration: 0.42, loop: false, fps: 30, bg: "ground",
  options: { radius: 260, arc: 120, last: 0 },
};
const DUST = [hex("#6e5a40"), hex("#54442f")];   // 흙먼지 갈색 (entry.js 연기 색과 같음)
export function draw(p, t, o) {
  const G = fit(GD, 7), W = fit(LW, 5), k = clamp(t / meta.duration), h = (o.arc / 360) * Math.PI, R0 = o.radius, L = !!o.last;
  const R = R0 * (0.15 + 0.85 * ease.outCubic(k)), al = 1 - k * 0.85;
  // 뒤쪽 부채 면 (옅게, 앞으로 갈수록 진함)
  ringPx(p, 0, 0, R * 0.55, R * 0.45, (x, y, v) => px(p, x, y, G[3], al * 0.09 * (v + 1)), -h, h);
  for (let j = 0; j < 2; j++) {
    const r = R - j * 14, w = (L && !j ? 3.4 : 2.2) - j * 0.6;
    if (r < 8) continue;
    ringPx(p, 0, 0, r, w, (x, y, v, a) => {
      const edge = clamp((h - Math.abs(a)) / 0.18);                     // 양 끝은 가늘게 사라짐
      if (Math.abs(v) > edge) return;
      px(p, x, y, v > 0.2 ? (L && !j ? W[4] : G[5]) : G[4], al * (j ? 0.5 : 0.9) * edge);
    }, -h, h);
  }
  for (const sd of [-1, 1]) for (let s = R * 0.2; s < R; s += 1) {      // 가장자리 결
    const a = sd * h; px(p, Math.cos(a) * s, Math.sin(a) * s, G[2], al * 0.35 * (s / R));
  }
  if (L) for (let i = 0; i < 14; i++) {                                    // 밀어내는 앞면 흙먼지
    const a = -h + (i + 0.5) / 14 * 2 * h, r = R + 4 + Math.sin(i * 7.3) * 3;
    p.disc(Math.cos(a) * r, Math.sin(a) * r, 3 + k * 3, i % 2 ? DUST[0] : DUST[1], d => 0.35 * al * (1 - d));
  }
}
