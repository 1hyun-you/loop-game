// 회귀의 들판 — 프리스트 인물 각성 1 궁극기 여신 강림(회차 110 C5): 1초 간격 3번 일제 발동 각각의 시작 — 위에서 빛기둥이 프리스트에게 내려와 발밑에 빛이 고임 (Claude)
// 이어서 같은 자리에 축복 일제 발동 빛 파동(pri-pray) 재생 / 하늘의 대종(낙하 줄기·흙먼지)·빛 번개(꺾인 줄기)와 구분: 곧고 넓은 부드러운 기둥
// 원점 = 프리스트 발밑, 기둥 높이 220칸, cnt = 몇 번째 강림(1~3, 번째마다 기둥 굵기 증가)
import { fit, clamp, ease } from "../../core/index.js";
import { GD, LW, SK, px, soft } from "./pri-pal.js";
export const meta = {
  name: "Priest goddess descent", desc: "A soft straight column of light comes down from above onto the priest and pools at the feet; it grows wider with each of the three descents.",
  tags: ["game", "light", "ultimate"], size: [96, 256], origin: [48, 232], duration: 0.55, loop: false, fps: 24, bg: "ground",
  options: { cnt: 1 },
};
export function draw(p, t, o) {
  const G = fit(GD, 7), W = fit(LW, 5), S = fit(SK, 5), H = 220, down = ease.inCubic(clamp(t / 0.18)), al = 1 - clamp((t - 0.25) / 0.3), wd = 9 + 3 * Math.min(3, o.cnt | 0);
  const yTop = -H, yBot = -H + H * down;
  for (let y = Math.floor(yTop); y <= yBot; y++) { const u = (y - yTop) / H;
    for (let x = -wd; x <= wd; x++) { const e = Math.abs(x) / wd; px(p, x, y, e < 0.3 ? W[4] : e < 0.65 ? G[5] : G[3], al * (1 - e * e) * (0.35 + 0.5 * u)); } }
  if (down >= 1) { const q = clamp((t - 0.18) / 0.37); soft(p, 0, 0, wd * 2.6 * (0.6 + 0.4 * q), W[3], 0.6 * (1 - q), 1); soft(p, 0, 0, wd * 1.4, S[3], 0.35 * (1 - q)); }
}
