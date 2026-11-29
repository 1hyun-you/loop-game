// 회귀의 들판 — 연성 뜨거운 숨 (화염구 + 축복의 종) 열기 고리 (0.5초, 바닥 층): 불꽃 없는 투명한 열기 아지랑이 띠가 일렁이며 퍼지고, 작은 열기 알갱이가 피어오름 (Claude, 회차 110 C1)
// 두 번 퍼짐: 첫째 s = 140 ÷ 100 / 0.3초 뒤 둘째 second 1(더 멀리·더 옅게·띠 2줄) s = 200 ÷ 100 — 반경 100칸 기준
// 화염 해방(불꽃 벽)과 구분: 불꽃 혀 없음, 반투명 아지랑이만 / 광전사 고동(붉은 맥박)·도적 파문(먹색 물결)과 색·결 구분
import { clamp, ease, rng, TAU, fit } from "../../core/index.js";
import { noiseFor } from "../fire/_lib.js";
import { HEAT, px } from "./pyr-pal.js";
export const meta = {
  name: "Pyro hot breath", desc: "A see-through band of shimmering heat haze ripples out from the caster with no flames in it, tiny heat motes rising off it; the second breath is wider and fainter.",
  tags: ["game", "fire", "heat", "ring"], size: [220, 220], origin: [110, 110], duration: 0.5, loop: false, fps: 30, bg: "ground",
  options: { radius: 100, second: 0, seed: 73 },
};
const NL = noiseFor(0);
export function draw(p, t, o) {
  const W = fit(HEAT, 4), R = o.radius, sec = !!o.second, k = ease.outCubic(clamp(t / 0.42)), F = R * (0.12 + 0.88 * k), al = (sec ? 0.45 : 0.62) * (1 - ease.inQuad(clamp((t - 0.25) / 0.25)));
  const bands = sec ? [[0, 7], [-13, 4]] : [[0, 9]];
  for (const [off, bw] of bands) {
    const rr = F + off * k; if (rr < 4) continue;
    for (let y = -rr - bw; y <= rr + bw; y++) for (let x = -rr - bw; x <= rr + bw; x++) {
      const a = Math.atan2(y, x), wob = NL(t, 3, 2, a * 5) * 3 + Math.sin(a * 14 + t * 30) * 1.2, d = Math.hypot(x, y) - rr - wob, e = Math.abs(d) / bw;
      if (e > 1) continue;
      const c = e < 0.25 ? W[3] : e < 0.6 ? W[2] : W[1];
      px(p, x, y, c, al * (1 - e * e) * (off ? 0.6 : 1) * (0.75 + 0.25 * Math.sin(a * 9 - t * 20)));
    }
  }
  for (let i = 0; i < 26; i++) { const r = rng(o.seed, i), a = r.range(0, TAU), kk = clamp((t - r.range(0, 0.25)) / 0.25); if (kk <= 0 || kk >= 1) continue;   // 피어오르는 열기 알갱이
    const d = F - r.range(0, 10); px(p, Math.cos(a) * d, Math.sin(a) * d - kk * 8, W[3], al * (1 - kk)); }
}
