// 회귀의 들판 — 궁수 이펙트 공용 색 (Claude, 회차 110 C2) · 기준 DESIGN 10장 궁수 3색 + DOT_STYLE '이펙트' 장
// 연두(주색 #9BD94A 계열) = 화살 빛 꼬리·충격 대부분 / 활 나무 갈색(#7A5530 계열) = 테두리·그림자·흙먼지·나무 / 화살 흰빛(#F2F7E6) = 촉·번쩍임만 작게
// 순수 흰색·검은색 금지(DESIGN 10장) → 가장 밝은 흰빛 #f2f7e6, 가장 짙은 갈색 #20160b
// 드루이드(짙은 초록 #2E6B34)와는 밝기로 구분: 연두 단계 중 짙은 3단은 테두리·그늘에만, 면적 큰 곳은 밝은 연두
import { fit } from "../../core/index.js";
export const LG = ["#22340f", "#36561a", "#577f26", "#7aac36", "#9bd94a", "#c2ec84", "#e2f6bc"];   // 연두 빛 (짙음 → 밝음)
export const WD = ["#20160b", "#3a2814", "#5a3e22", "#7a5530", "#9c7448", "#bf9a6e", "#dcc39e"];   // 활 나무 갈색·흙먼지
export const AW = ["#7d8a66", "#aab79a", "#d0dabe", "#e6eed6", "#f2f7e6"];                        // 화살 흰빛 (촉·번쩍임)
export const EM = ["#3a2410", "#6e3e14", "#a86a1e", "#d89a2e", "#f2c65a", "#f8e6a0"];             // 불화살 전용 호박불 (주황·붉은색 피함: 화염술사·광전사와 구분)
let CC = null;
export const cols = () => CC || (CC = { LG: fit(LG, 7), WD: fit(WD, 7), AW: fit(AW, 5), EM: fit(EM, 6) });   // 색 번호 표 (한 번만 변환)
// 반투명 점: 바둑판 점무늬(0.72 칼무덤 돔 사례) 대신 실제 반투명으로 섞음 (도적 rog-pal과 같은 방식)
export const px = (p, x, y, c, a = 1) => { if (a >= 0.98) p.dot(x, y, c, 1); else if (a > 0.02) p.blend(x, y, c, a); };
// 위에서 본 화살 1대: 원점 = 촉 끝, -x 방향으로 대(len), 깃 3칸 (sh = 0.5 단위 그늘 방향)
export function arrowTop(p, x, y, ux, uy, len, S, a = 1) {
  const W = S.WD, A = S.AW, L = S.LG, nx = -uy, ny = ux;
  for (let i = 0; i <= len; i += 0.5) { const qx = x - ux * i, qy = y - uy * i; px(p, qx, qy, i < 2.5 ? A[4] : i > len - 4 ? L[4] : W[4], a); }
  px(p, x - ux * 1 + nx, y - uy * 1 + ny, A[2], a); px(p, x - ux * 1 - nx, y - uy * 1 - ny, A[2], a);
  for (let j = 0; j < 3; j++) { const bx = x - ux * (len - j), by = y - uy * (len - j);
    px(p, bx + nx * 1.5, by + ny * 1.5, L[5], a); px(p, bx - nx * 1.5, by - ny * 1.5, L[3], a); }
}
