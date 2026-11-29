// 회귀의 들판 — 사령술사 이펙트 공용 색·도구 (Claude, 회차 110) · 기준 DESIGN 10장 사령술사 3색 + DOT_STYLE '이펙트' 장
// 짙은 보라(주색 #5B2A86) 몸통·연기 + 아주 짙은 보라(보조 #1F1430) 테두리·그림자 + 영혼 청백(포인트 #9FE3FF) 핵심부만 작게
// 잿빛 보라회색 = 죽음의 물건(망자의 손·묘비 흙·낡은 종) 전용 / 순수 흰색·검은색 없음, 자홍(분홍 보라) 없음 — 보라는 청보라 쪽(색상 260~272도)
// 다른 인물과 구분: 광전사 붉은 투기 없음, 도적 먹색·은백·청록(#2fc4b2) 없음 — 영혼 청백은 청록보다 파랗고 밝음
export const NV = ["#140c22", "#1f1430", "#2e1c48", "#43276a", "#5b2a86", "#7444a6", "#9168c4"];   // 보라 (짙음 → 밝음)
export const SC = ["#163447", "#255f7e", "#3e8fb8", "#6cc0e8", "#9fe3ff", "#c6f0ff", "#e4f8ff"];   // 영혼 청백
export const AS = ["#24212c", "#36323f", "#4b4656", "#625c70", "#7e778c", "#a19bb0", "#c4bfd2"];   // 잿빛 (손·흙·종)
// 반투명: 바둑판 점무늬(디더링) 대신 실제 반투명으로 섞음 (도적 rog-pal과 같은 방식)
export const px = (p, x, y, c, a = 1) => { if (a >= 0.98) p.dot(x, y, c, 1); else if (a > 0.02) p.blend(x, y, c, a); };
const O = { c: 0, a: 1 };
/** 칸 단위 칠하기: fn(lx, ly, o)에서 o.c(색)·o.a(투명도)를 정함, 화면 칸마다 정확히 1번 (회전해도 빈틈·겹침 없음) */
export function area(p, x0, y0, x1, y1, fn) {
  p.each(x0, y0, x1, y1, (lx, ly, sx, sy) => {
    O.c = 0; O.a = 1; fn(lx, ly, O); if (!O.c) return;
    if (O.a >= 0.98) p.put(sx, sy, O.c, 1); else if (O.a > 0.02) p.blendPx(sx, sy, O.c, O.a);
  });
}
/** 영혼 불꽃(눈물방울): 밑 원 (x, y) 반지름 r, 끝 y - h, 끝이 흔들림 (sw: 흔들림 위상) — C = [바깥, 중간, 안, 심지] */
export function flame(p, x, y, r, h, sw, C, a = 1) {
  area(p, x - r - h * 0.4, y - h - 1, x + r + h * 0.4, y + r, (lx, ly, o) => {
    const dy = ly - y; let d;
    if (dy >= 0) d = Math.hypot(lx - x, dy) / r;
    else { const u = -dy / h; if (u > 1) return; const cx = x + Math.sin(u * 3.2 + sw) * u * r * 0.7, w = r * Math.pow(1 - u, 0.75); if (w <= 0.2) return; d = Math.max(Math.abs(lx - cx) / w, u * 0.85); }
    if (d > 1) return;
    o.c = d > 0.78 ? C[0] : d > 0.5 ? C[1] : d > 0.24 ? C[2] : C[3]; o.a = a * (d > 0.78 ? 0.7 : 1);
  });
}
