// 회귀의 들판 — 프리스트 전용 무기 축복의 종(회차 110 C5, 바닥 층): 종을 친 듯 떨리는 금빛 음파가 퍼짐 (Claude)
// 음파 = 굵기가 떨리는 얇은 금빛 띠 + 앞쪽의 짧은 소리 결(바깥으로 뻗는 눈금) / burst = 일제 발동 종소리 세 겹(흰빛 앞 테 + 하늘빛 심지)
// 반지름 140칸 = 게임 반경 140 (s = 실제 반경 / 140), 다른 고리(공명 점선·결박진 문양·대종 울림 띠)와 굵기·눈금으로 구분
import { fit, clamp, ease } from "../../core/index.js";
import { GD, LW, SK, px, ringPx } from "./pri-pal.js";
export const meta = {
  name: "Priest bell wave", desc: "A thin golden sound wave trembles outward from a struck bell, short sound ticks running ahead; the burst version rings three times with a white-gold rim.",
  tags: ["game", "ground", "wave"], size: [312, 312], origin: [156, 156], duration: 0.5, loop: false, fps: 30, bg: "ground",
  options: { radius: 140, burst: 0 },
};
export function draw(p, t, o) {
  const G = fit(GD, 7), W = fit(LW, 5), S = fit(SK, 5), R0 = o.radius, B = !!o.burst, n = B ? 3 : 1;
  for (let j = 0; j < n; j++) {
    const tt = t - j * 0.1, k = clamp(tt / (meta.duration - (n - 1) * 0.1)); if (tt < 0 || k >= 1) continue;
    const R = R0 * (0.12 + 0.88 * ease.outCubic(k)), al = (1 - k) * (j ? 0.7 : 0.95), w0 = (B && !j ? 3.2 : 2.2) * (1 - k * 0.5) + 0.8;
    // 떨리는 띠: 각도에 따라 굵기가 출렁이고 출렁임이 돌아감 (종의 떨림)
    ringPx(p, 0, 0, R, w0 + 1.6, (x, y, v, a) => {
      const wob = 0.65 + 0.35 * Math.sin(a * 14 + tt * 40 + j * 2);
      if (Math.abs(v) > wob) return;
      const e = Math.abs(v) / wob, c = v > 0.3 ? (B && !j ? W[4] : G[6]) : e < 0.35 ? (B && !j ? G[6] : G[5]) : G[4];
      px(p, x, y, c, al * (e > 0.7 ? 0.7 : 1));
    });
    // 소리 결: 고리 바로 앞 16방향 짧은 눈금 (번갈아 길이 다름)
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2 + j * 0.2, L = (i % 2 ? 5 : 9) * (1 - k * 0.6), r0 = R + w0 + 2;
      for (let s = 0; s < L; s += 0.7) px(p, Math.cos(a) * (r0 + s), Math.sin(a) * (r0 + s), s < L * 0.4 ? G[5] : G[3], al * (1 - s / L * 0.7));
    }
    p.glowRing(0, 0, R, 5, B && !j ? W[3] : G[4], (B ? 0.26 : 0.18) * al);
  }
  if (t < 0.08) p.glow(0, 0, 14, B ? S[3] : G[5], 0.5 * (1 - t / 0.08));   // 종을 친 순간 가운데 번쩍임
}
