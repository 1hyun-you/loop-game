// 회귀의 들판 — 프리스트 이펙트 공용 색·도구 (Claude, 회차 110 C5) · 기준 DESIGN 10장 프리스트 3색 + DOT_STYLE '이펙트' 장
// 금빛 성광(주색 #E8C35A 계열) + 흰빛(보조색 #FFF8E7, 테·번쩍임) + 옅은 하늘(포인트색 #A8D8FF, 핵심부·보호·회복)
// 공격 = 금빛·날카로운 모양·빠름 / 회복·보호 = 하늘빛·흰빛·둥근 모양·느리게 떠오름 (한눈에 구분)
// 순수 흰색·검은색 금지 → 가장 밝은 흰빛 #fff8e7, 가장 짙은 어둠 #120f0b / 자홍·보라·붉은 투기·먹색·은백·청록 계열 쓰지 않음
import { fit, TAU } from "../../core/index.js";
export const GD = ["#3a2a0e", "#6e4c16", "#a8781f", "#d4a53a", "#e8c35a", "#f5dc8e", "#fdf0c4"];   // 금빛 성광 (짙음 → 밝음)
export const LW = ["#d8c49a", "#ecdcb4", "#f6ebcf", "#fbf3e0", "#fff8e7"];                        // 흰빛 (보조색, 테·심지·번쩍임)
export const SK = ["#24496a", "#4f86b4", "#a8d8ff", "#d0ebff", "#ecf7ff"];                        // 옅은 하늘 (포인트·보호·회복)
export const DK = ["#120f0b", "#211b13", "#33291d", "#4a3d2b", "#62523a"];                        // 적의 어둠 (정화의 등불 전용, 갈색 띤 어둠 — 도적 먹색 남빛과 구분)
export const pals = () => [fit(GD, 7), fit(LW, 5), fit(SK, 5), fit(DK, 5)];
// 반투명: 바둑판 점무늬(디더링) 대신 실제 반투명으로 섞음 (0.72 칼무덤 돔 사례)
export const px = (p, x, y, c, a = 1) => { if (a >= 0.98) p.dot(x, y, c, 1); else if (a > 0.02) p.blend(x, y, c, a); };
// 고리 띠(ringPx): 반지름 R ± w 안 칸마다 f(x, y, v(-1 안쪽 ~ 1 바깥), 각도)
export function ringPx(p, cx, cy, R, w, f, a0 = -Math.PI, a1 = Math.PI) {
  const E = Math.ceil(R + w + 1);
  for (let y = -E; y <= E; y++) for (let x = -E; x <= E; x++) {
    const d = Math.hypot(x, y); if (Math.abs(d - R) > w) continue;
    const ang = Math.atan2(y, x); if (ang < a0 || ang > a1) continue;
    f(cx + x, cy + y, (d - R) / (w || 1), ang);
  }
}
// 가운데가 밝고 가장자리로 옅어지는 반투명 원 (테두리 선 없음)
export const soft = (p, x, y, r, c, a, pw = 1.6) => p.disc(x, y, r, c, d => a * Math.pow(1 - d, pw));
// 굵은 선분(beamPx): f(x, y, u 0~1 길이 방향, v 0 가운데 ~ 1 가장자리)
export function beamPx(p, x0, y0, x1, y1, w, f) {
  const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L, E = Math.ceil(w + 1);
  const X0 = Math.floor(Math.min(x0, x1) - E), X1 = Math.ceil(Math.max(x0, x1) + E), Y0 = Math.floor(Math.min(y0, y1) - E), Y1 = Math.ceil(Math.max(y0, y1) + E);
  for (let y = Y0; y <= Y1; y++) for (let x = X0; x <= X1; x++) {
    const qx = x - x0, qy = y - y0, u = (qx * ux + qy * uy) / L; if (u < 0 || u > 1) continue;
    const v = Math.abs(qx * uy - qy * ux) / (w || 1); if (v > 1) continue;
    f(x, y, u, v);
  }
}
// 네 갈래 반짝임 (가로·세로 빛살 + 가운데 심지)
export function glint(p, x, y, r, c0, c1, a = 1) {
  for (let i = -r; i <= r; i++) { const k = 1 - Math.abs(i) / (r + 1), c = Math.abs(i) < r * 0.35 ? c0 : c1; px(p, x + i, y, c, a * k); px(p, x, y + i, c, a * k); }
  px(p, x, y, c0, a); p.glow(x, y, r + 2, c1, 0.35 * a);
}
export { TAU };
