// 회귀의 들판 — 궁수 인물 각성 A 궁극기 매의 시선(1.2초): 큰 매 그림자가 화면을 비스듬히 가로지르고, 궁수 머리 위에 매의 눈빛 (Claude, 회차 110 C2)
// 규칙: 4초 화면 전체 적 이동 -50% — 하늘의 매가 화면 전체를 내려다본다는 장면(초능력 아닌 매사냥), 고리 없음
// 원점 = 화면 중앙(궁수), 그림자는 반투명(바둑판 없음)으로 궁수·적을 가리지 않음, 크기는 게임에서 화면 폭에 맞춰 s로 늘림
import { clamp, ease } from "../../core/index.js";
import { cols, px } from "./arc-pal.js";
export const meta = {
  name: "Archer hawk gaze", desc: "A great hawk shadow glides diagonally across the screen while a hawk's eye glints above the archer.",
  tags: ["game", "ultimate", "screen"], size: [320, 320], origin: [160, 160], duration: 1.2, loop: false, fps: 30, bg: "ground",
  options: {},
};
function wing(p, cx, cy, sp, S, a) {                                                     // 위에서 본 매 실루엣: 몸통 + 펼친 날개(끝 깃 5갈래) + 꼬리
  const W = S.WD, L = S.LG;
  for (let x = -sp; x <= sp; x += 1) {
    const u = Math.abs(x) / sp, half = (1 - u) * 9 + 2, sweep = u * u * 14;
    for (let y = -half * 0.5; y <= half; y += 1) {
      if (u > 0.78 && Math.floor((u - 0.78) * 60 + y * 0.2) % 3 === 0) continue;        // 끝깃 사이 틈
      const edge = y > half - 1.5 || y < -half * 0.5 + 1;
      px(p, cx + x, cy + y + sweep, edge ? L[3] : W[1], edge ? a * 0.55 : a * 0.4);
    }
  }
  for (let y = -12; y <= 22; y++) { const w = y < -6 ? 2 : y < 12 ? 5 : 3 + (y - 12) * 0.5; for (let x = -w; x <= w; x++) px(p, cx + x, cy + y, W[1], a * 0.45); }   // 몸통·꼬리
}
export function draw(p, t, o) {
  const S = cols(), L = S.LG, A = S.AW, k = clamp(t / meta.duration), m = ease.inOutSine(k);
  const cx = -80 + m * 160, cy = -70 + m * 130, a = Math.sin(Math.PI * k);
  wing(p, cx, cy, 70, S, a);
  const e = clamp((t - 0.15) / 0.5), ea = e > 0 && e < 1 ? Math.sin(Math.PI * e) : 0;    // 매의 눈빛 (궁수 머리 위)
  if (ea > 0) {
    for (let x = -7; x <= 7; x++) { const h = Math.round(3 * Math.sqrt(1 - (x / 7.5) ** 2)); px(p, x, -30 - h, L[5], ea); px(p, x, -30 + h, L[3], ea); }
    p.disc(0, -30, 2.2, A[4], ea); px(p, 2, -31, L[6], ea); p.glow(0, -30, 12, L[5], 0.45 * ea);
  }
}
