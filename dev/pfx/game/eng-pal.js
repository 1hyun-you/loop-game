// 회귀의 들판 — 엔지니어 이펙트 공용 색 (Claude, 회차 110 C3) · 기준 DESIGN 10장 엔지니어 3색 + DOT_STYLE '이펙트' 장
// 구리(주색 #B8652F) 넓게 + 철회색(보조색 #5E6670) 테두리·파편·연기 + 용접 파랑(포인트색 #4FA8FF) 번쩍임·핵심부만 작게
// 쇳물·화약 불꽃은 구리 계열 안쪽 열기(HOT), 경고 노랑(AM)은 무기 각성 공통 줄무늬(#ffd23f)와 같은 계열로 임시 기계·지휘 표시만
// 순수 흰색·검은색 금지 → 가장 밝은 #eaf5ff·#fbe0c0, 가장 짙은 #16191e / 자홍 없음
import { fit } from "../../core/index.js";
export const CU = ["#2a1408", "#4e2410", "#7a3a18", "#b8652f", "#d8874a", "#f0b27a", "#fbe0c0"];   // 구리 (짙음 → 밝음)
export const FE = ["#16191e", "#262b33", "#3a4048", "#5e6670", "#838b95", "#aab1ba", "#d2d7dd"];   // 철회색
export const WB = ["#0c2a4a", "#1a5390", "#2f7fd0", "#4fa8ff", "#8cc8ff", "#c4e4ff", "#eaf5ff"];   // 용접 파랑
export const HOT = ["#3a1006", "#7a240c", "#b8461a", "#e07a2a", "#f6a845", "#ffd27a", "#fff0c8"]; // 쇳물·화약 열기 (구리보다 붉고 밝음, 화염술사 밝은 주황보다 짙게 씀)
export const SMK = ["#1e1c1a", "#2e2b28", "#423e3a", "#5a5550", "#77716a", "#968f86", "#b8b1a6"]; // 화약 연기 (따뜻한 회색, 보라·분홍 없음)
export const DIRT = ["#1e160e", "#33261a", "#4a3826", "#634c34", "#7e6446", "#9c8060"];            // 흙 (박격포·착지)
export const AM = ["#5a3a08", "#a8740f", "#e8a820", "#ffd23f", "#ffe88a"];                        // 경고 노랑 (임시 기계·지휘 경고등만)
// 반투명은 바둑판 점무늬 없이 실제 반투명으로 섞음 (도적 rog-pal과 같은 방식)
export const px = (p, x, y, c, a = 1) => { if (a >= 0.98) p.dot(x, y, c, 1); else if (a > 0.02) p.blend(x, y, c, a); };
export const pal = () => ({ C: fit(CU, 7), F: fit(FE, 7), B: fit(WB, 7), H: fit(HOT, 7), S: fit(SMK, 7), D: fit(DIRT, 6), A: fit(AM, 5) });
// 굵은 선분 (반투명 가능): 기계 효과의 궤적·파편 줄
export function bar(p, x0, y0, x1, y1, w, c, a = 1) {
  const L = Math.hypot(x1 - x0, y1 - y0) || 1, n = Math.ceil(L * 2), ux = (x1 - x0) / L, uy = (y1 - y0) / L, seen = new Set();
  for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n, y = y0 + (y1 - y0) * i / n;
    for (let s = -w / 2; s <= w / 2; s += 0.5) { const qx = Math.floor(x - uy * s), qy = Math.floor(y + ux * s), k = qx * 4096 + qy;   // 같은 칸을 두 번 섞지 않음 (반투명 겹침 방지)
      if (seen.has(k)) continue; seen.add(k); px(p, qx + 0.5, qy + 0.5, typeof c === "function" ? c(i / n, s / (w / 2 || 1)) : c, a); } }
}
// 칸 단위 반투명 원판 (겹침 없음): disc와 같지만 색 함수에 (d, ang) 전달
export function blob(p, cx, cy, r, c, a) { p.disc(cx, cy, r, c, a); }
