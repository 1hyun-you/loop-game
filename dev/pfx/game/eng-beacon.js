// 회귀의 들판 — 엔지니어 인물 각성 A 현장 지휘관 경고등 (Claude, 회차 110 C3, 루프): 기계 머리 위 작은 회전 경고등
// cmd 0 = 반경 120 지휘 범위 안(노랑 등, 느린 회전) / cmd 1 = 총지휘 8초 동안(파란 등, 빠른 회전 + 빛살 두 줄기) — 옛 노랑·붉은 점 깜빡임 대체
import { TAU } from "../../core/index.js";
import { pal, px } from "./eng-pal.js";
export const meta = {
  name: "Engineer command beacon", desc: "A tiny rotating warning lamp above a machine: a slow amber light in command range, a fast blue lamp sweeping two light beams during the command ultimate.",
  tags: ["game", "marker", "loop"], size: [48, 32], origin: [24, 20], duration: 0.6, loop: true, fps: 20, bg: "ground",
  options: { cmd: 0 },
};
export function draw(p, t, o) {
  const P = pal(), C = !!o.cmd, ph = t / meta.duration * (C ? 2 : 1) * TAU, c1 = C ? P.B[5] : P.A[3], c2 = C ? P.B[2] : P.A[1];
  for (let x = -2; x <= 2; x++) px(p, x, 1, P.F[3]);                                 // 받침
  for (let x = -1.5; x <= 1.5; x += 0.5) for (let y = -2; y <= 0; y += 0.5) px(p, x, y, Math.cos(ph) * x > 0 ? c1 : c2);   // 등 (돌아가는 밝은 면)
  if (C) for (const k of [0, Math.PI]) { const a = ph + k;                           // 빛살
    for (let d = 3; d < 16; d += 0.5) { const w = d * 0.18; for (let s = -w; s <= w; s += 0.5) px(p, Math.cos(a) * d - Math.sin(a) * s, -1 + (Math.sin(a) * d + Math.cos(a) * s) * 0.5, P.B[4], 0.35 * (1 - d / 16)); } }
  p.glow(0, -1, C ? 7 : 4, C ? P.B[3] : P.A[2], 0.5 + 0.3 * Math.cos(ph));
}
