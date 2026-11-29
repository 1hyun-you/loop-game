// 회귀의 들판 — 사령술사 궁극기 거대 망령 낫 궤적(0.4초): 앞쪽 반원을 쓸고 지나가는 굵은 안개 초승달, 바깥 날 끝만 청백 (Claude, 회차 110)
// 낫 그림은 게임이 따로 그림 → 이펙트는 궤적·충격만 / 원점 = 사령술사, +x = 앞 방향, radius = 반경 (게임 130 → 104칸)
// 인물 각성 B 강한 망령 휘두르기는 radius 40·w 9 (같은 망령 낫 계열, 크기로 구분) — 가안
import { fit, clamp, ease, rng } from "../../core/index.js";
import { NV, SC, px, area } from "./nec-pal.js";
export const meta = {
  name: "Necro reaper sweep", desc: "A thick crescent of violet mist sweeps the front half-circle like a scythe stroke, a pale soul edge on its outer rim, wisps peeling off behind.",
  tags: ["game", "slash", "ult"], size: [124, 224], origin: [10, 112], duration: 0.4, loop: false, fps: 30, bg: "ground",
  options: { radius: 104, w: 20, seed: 17 },
};
export function draw(p, t, o) {
  const V = fit(NV, 7), S = fit(SC, 7), R = o.radius, W = o.w, h = ease.outCubic(clamp(t / 0.2)), f = 1 - clamp((t - 0.15) / 0.25);
  const a0 = -Math.PI / 2, head = a0 + Math.PI * h;
  area(p, -R * 0.1, -R - 2, R + 2, R + 2, (x, y, q) => {
    const d = Math.hypot(x, y), a = Math.atan2(y, x); if (a < a0 || a > head) return;
    const back = (head - a) / Math.PI, ww = W * (1 - back * 0.7) * (0.6 + 0.4 * Math.sin(Math.PI * (a - a0) / Math.PI));
    if (d > R || d < R - ww) return; const v = (d - (R - ww)) / ww, al = f * (1 - back * 1.1); if (al <= 0) return;
    q.c = v > 0.88 ? S[5] : v > 0.7 ? S[3] : v > 0.35 ? V[5] : V[3]; q.a = al * (v > 0.7 ? 0.95 : 0.55);
  });
  p.glow(Math.cos(head) * (R - W * 0.3), Math.sin(head) * (R - W * 0.3), W * 0.8, S[4], 0.45 * f);
  for (let i = 0; i < 9; i++) {                             // 떨어져 나오는 안개 조각
    const r = rng(o.seed, i), a = a0 + Math.PI * r.next(), k = clamp((t - (a - a0) / Math.PI * 0.2) / 0.2); if (k <= 0 || k >= 1) continue;
    const d = R - W * r.range(0.2, 0.9) - k * 6; p.disc(Math.cos(a) * d, Math.sin(a) * d, 2.5 * (1 - k) + 1, V[4], 0.4 * (1 - k) * f);
  }
}
