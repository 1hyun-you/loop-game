// 회귀의 들판 — 연성 화염 등불 (화염구 + 영혼 등불) 등불 (루프): 곁에 떠서 살짝 흔들리는 쇠틀 등불, 안에 주황 불꽃 (Claude, 회차 110 C1)
// 원점 = 등불 가운데 / frame 0 = 쇠틀 없이 불빛만 (GPT 등불 그림 'DOT_STYLE 3장 화염 등불 40'을 쓰게 되면 0) / 불줄기는 pyr-stream
import { fit } from "../../core/index.js";
import { noiseFor, flameTongue, solid } from "../fire/_lib.js";
import { HOT, IRON, px } from "./pyr-pal.js";
export const meta = {
  name: "Pyro lantern", desc: "A small iron-framed lantern floating at the caster's side, swaying a little, an orange flame burning inside it and light spilling out.",
  tags: ["game", "fire", "summon", "loop"], size: [28, 40], origin: [14, 22], duration: 1.0, loop: true, fps: 20, bg: "ground",
  options: { frame: 1, seed: 69 },
};
const D = meta.duration, NL = noiseFor(D);
export function draw(p, t, o) {
  const H = HOT(), I = fit(IRON, 4), N = (r, s = 0, off = 0) => NL(t, r, s, off), sw = Math.sin(t / D * Math.PI * 2) * 0.8;
  p.glow(0, 0, 16, H[3], 0.4);
  if (o.frame) for (let y = -7; y <= 7; y++) for (let x = -5; x <= 5; x++) { const edge = Math.abs(x) === 5 || Math.abs(y) === 7; if (!edge) px(p, x + sw * (y / 7), y, H[7], 0.35); }   // 유리 속 불빛
  solid(p, sw * 0.3, 4, 2.6, H[3]); flameTongue(p, sw * 0.3, 5, 9 + 2 * N(5, 1), 3, N(3, 2) * 1.5, N, 2, H);
  if (o.frame) {
    for (let y = -7; y <= 7; y++) { const dx = sw * (y / 7); px(p, -5 + dx, y, I[1]); px(p, 5 + dx, y, I[1]); px(p, -4 + dx, y, I[0]); if (y % 7 === 0) for (let x = -5; x <= 5; x++) px(p, x + dx, y, x < 0 ? I[2] : I[1]); }
    for (let x = -3; x <= 3; x++) px(p, x - sw, -8, I[2]); for (let x = -2; x <= 2; x++) px(p, x - sw, 8, I[1]);   // 위 뚜껑·아래 받침
    px(p, -sw, -9, I[3]); px(p, -sw - 1, -10, I[2]); px(p, -sw + 1, -10, I[2]); px(p, -sw, -11, I[2]);              // 고리
  }
}
