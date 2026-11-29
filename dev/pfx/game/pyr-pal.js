// 회귀의 들판 — 화염술사 이펙트 공용 색 (Claude, 회차 110 C1) · 기준 DESIGN 10장 화염술사 3색 + DOT_STYLE '이펙트' 장
// 주황 불(주색 #FF8A1F) + 황금 불꽃(보조 #FFD23F) + 불심 흰빛(포인트 #FFF4D6, 핵심부만 작게)
// 광전사 붉은 투기(#8a1420~#ee4a30)와 구분: 가장 짙은 단계도 붉은색이 아니라 탄 갈색, 면적 대부분은 주황·황금
// 순수 흰색·검은색 금지(DESIGN 10장) → 가장 밝은 #fff4d6, 가장 짙은 #140d08 / 자홍·보라 계열 없음
import { fit } from "../../core/index.js";
import { hotFirst } from "../fire/_lib.js";
export const FI = ["#3a1606", "#6e2a08", "#a8420c", "#d9620f", "#ff8a1f", "#ffaa2e", "#ffd23f", "#ffe88a", "#fff4d6"]; // 불 (짙음 → 밝음, 9단계)
export const HEAT = ["#ff9a3a", "#ffb04e", "#ffc978", "#ffdfa6"];                                              // 열기 아지랑이 (뜨거운 숨 전용, 반투명)
export const ASH = ["#211a15", "#30261e", "#43362a", "#5a4a3a", "#76644f"];                                     // 재·연기 (따뜻한 회갈색)
export const SCORCH = ["#140d08", "#22160c", "#3a220f", "#5a3010"];                                             // 그을린 바닥 (바닥 층)
export const IRON = ["#2e2218", "#4e3a28", "#76593c", "#a07c52"];                                               // 등불 쇠틀
export const EYE = "#3a1606";                                                                                     // 정령 눈 (검정 대신 탄 갈색)
/** 불 색 배열 (뜨거운 것부터): H[0] 불심 흰빛 … H[8] 탄 갈색 — pixelfx fire/_lib 불꽃 함수용 */
export const HOT = () => hotFirst(fit(FI, 9));
/** 불꽃 점 색 [뜨거움, 따뜻함, 식음, 테두리] */
export const EMB = () => { const H = HOT(); return [H[1], H[3], H[5], H[7]]; };
// 반투명 점: 디더링(바둑판 점무늬, 0.72 칼무덤 사례) 대신 실제 반투명으로 섞음 (도적 rog-pal.js와 같은 방식)
export const px = (p, x, y, c, a = 1) => { if (a >= 0.98) p.dot(x, y, c, 1); else if (a > 0.02) p.blend(x, y, c, a); };
