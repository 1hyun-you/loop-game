// 회귀의 들판 — 궁수 무기 각성 B 거대 화살(0.45초): 폭 30 굵은 흰빛 화살 줄기 + 양옆으로 갈라지는 바람 자국·흙먼지 (Claude, 회차 110 C2)
// 규칙: 4번째 발동마다 폭 30·화면 끝까지 관통·밀쳐냄 — 관통(끝까지 한 줄)과 밀쳐냄(양옆으로 갈라지는 바람)이 보이게
// 초승달촉(첫 적에서 멈춤·칼자국)과 구분: 줄기가 길게 남고 갈라짐 / 원점 = 쏜 자리, +x 방향 len칸 (게임에서 sx로 화면 대각선에 맞춤)
import { clamp, ease, rng } from "../../core/index.js";
import { cols, px } from "./arc-pal.js";
export const meta = {
  name: "Archer giant arrow", desc: "A thick white-lime arrow beam runs to the far edge; air splits sideways in angled wake lines with dust.",
  tags: ["game", "beam", "line"], size: [196, 64], origin: [12, 32], duration: 0.45, loop: false, fps: 30, bg: "ground",
  options: { len: 168, w: 12, seed: 8 },
};
export function draw(p, t, o) {
  const S = cols(), L = S.LG, A = S.AW, W = S.WD, Ln = o.len, k = clamp(t / meta.duration);
  const head = ease.outExpo(clamp(t / 0.12)) * Ln, thin = 1 - ease.inQuad(clamp((t - 0.1) / 0.32));
  const hw = o.w * (0.35 + 0.65 * thin);
  for (let x = 0; x <= head; x += 0.5) {
    const u = x / Ln, w = hw * (0.55 + 0.45 * Math.sin(Math.PI * clamp(0.1 + u * 0.9)));
    for (let s = -w; s <= w; s += 0.5) {
      const e = Math.abs(s) / Math.max(0.5, w);
      px(p, x, s, e < 0.3 ? A[4] : e < 0.6 ? L[6] : e < 0.85 ? L[4] : L[2], (e > 0.85 ? 0.6 : 0.95) * (0.3 + 0.7 * thin));
    }
  }
  if (t < 0.14) { const hx = head; for (let i = 0; i < 10; i++) { px(p, hx + i, 0, A[4]); px(p, hx + i * 0.8, i * 0.6 - 3, A[3]); px(p, hx + i * 0.8, 3 - i * 0.6, A[3]); } }   // 거대 촉
  p.glowLine(0, 0, head, 0, o.w * 0.9, L[5], 0.22 * thin);
  for (let i = 0; i < 16; i++) {                                                           // 양옆 바람 자국 (밀쳐냄)
    const r = rng(o.seed, i), x0 = r.range(0.05, 0.95) * Ln, born = (x0 / Ln) * 0.12, q = clamp((t - born) / 0.3); if (q <= 0 || q >= 1) continue;
    const s = i % 2 ? 1 : -1, y0 = s * (o.w + 1), dx = -q * 10, dy = s * ease.outCubic(q) * 12;
    for (let j = 0; j <= 6; j++) { const f = j / 6; px(p, x0 + dx * f, y0 + dy * f, L[5], 0.7 * (1 - q)); }
    if (i % 3 === 0) p.disc(x0 + dx, y0 + dy * 1.2, 1.6, W[4], 0.5 * (1 - q));
  }
}
