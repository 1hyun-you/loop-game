// 회귀의 들판 — 궁수 연성 초승달촉 화살 칼자국(0.3초): 날아온 방향에 가로로 걸친 넓은 초승달 칼자국 (Claude, 회차 110 C2)
// 규칙: 넓은 초승달 칼날 촉이 맞은 적 몸에 큰 칼자국, 칼날 폭(50 → 40칸) 안 적도 함께 베임, 첫 적에서 멈춤
// 촉 그림은 화살 쪽(무기 그림)이라 이펙트는 칼날이 지나간 자국만: 흰빛 날 선 + 연두 면 + 갈색 그늘, 양끝 뾰족 / 거대 화살(긴 줄기)과 구분
// 원점 = 맞은 적, +x = 화살이 날아온 방향(rot)
import { clamp, ease } from "../../core/index.js";
import { cols, px } from "./arc-pal.js";
export const meta = {
  name: "Archer crescent cut", desc: "A wide crescent gash opens across the struck enemy, pointed at both tips, edged in white.",
  tags: ["game", "slash", "hit"], size: [48, 64], origin: [20, 32], duration: 0.3, loop: false, fps: 30, bg: "ground",
  options: { R: 20 },
};
export function draw(p, t, o) {
  const S = cols(), L = S.LG, A = S.AW, W = S.WD, k = clamp(t / meta.duration), R = o.R;
  const open = ease.outExpo(clamp(k / 0.25)), fade = k < 0.5 ? 1 : 1 - (k - 0.5) / 0.5, th = 4.5 * (1 - k * 0.6);
  for (let y = -R * open; y <= R * open; y += 0.5) {
    const u = y / R, w = th * (1 - u * u), cx = 5 - u * u * 9;                           // 가운데가 앞으로 볼록한 초승달
    for (let s = -w; s <= w; s += 0.5) {
      const e = (s + w) / (2 * w || 1);
      px(p, cx + s, y, e > 0.8 ? A[4] : e > 0.45 ? L[5] : e > 0.15 ? L[3] : W[2], fade * (e < 0.15 ? 0.6 : 0.95));
    }
  }
  if (k < 0.2) p.glowLine(5, -R, 5, R, 5, L[5], 0.35 * (1 - k / 0.2));
}
