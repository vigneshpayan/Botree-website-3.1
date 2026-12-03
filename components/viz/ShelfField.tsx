"use client";
import { useEffect, useRef, useState } from "react";
import { useReduced } from "@/lib/use-reduced";

/** A field of tiny isometric shelves. Orders light them up in round rings that travel out from the centre. */
const C = 0.866;
// Quiet field: white, warm stone, a faint blush and a faint lilac.
const PALS = [["#ffffff", "#efece7", "#e3ded6"], ["#fbf9f6", "#ebe6df", "#ddd7cd"], ["#fff5fa", "#f6dbe8", "#ecc8da"], ["#faf6ff", "#ebe2f8", "#ddd0f2"]];
// Lit orders: mostly pink and purple, with an occasional orange. Repeats weight the pick.
const PINK = [["#ff8fbf", "#f72282", "#c4106a"], ["#ffb3d1", "#f45a9e", "#d63a80"], ["#ff8fb5", "#ee2379", "#b9165f"]];
const PURPLE = [["#c9a6ff", "#8b2be2", "#7209b7"], ["#b794f6", "#7e00cc", "#5a0094"], ["#d9c2ff", "#a35cf0", "#8034cc"]];
const ORANGE = [["#ffb27f", "#ff7b3a", "#e0591c"]];
const LIT = [...PINK, ...PURPLE, ...ORANGE];
/** Above this y (px from the top of the hero) the nav bar floats: cubes there are fewer and fainter. */
const NAV_STRIP = 132;
/** Seconds for one ring to travel from the centre out past the corners. Then a new ring starts at the centre. */
const RING = 5.5;
const easeInOut = (x: number) => (1 - Math.cos(Math.PI * x)) / 2;
const rnd = (i: number, j: number) => { const v = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return v - Math.floor(v); };

/** a: base opacity. vis: how much a lit cube shows through the white fade behind the copy. */
type Tile = { sx: number; sy: number; s: number; h: number; a: number; vis: number; p: string[]; lit: string[]; d: number; r: number };

function block(g: CanvasRenderingContext2D, U: number, sx: number, sy: number, s: number, h: number, p: string[]) {
  // s is the cube footprint as a fraction of the grid step; each cube gets its own size
  const hw = U * s * C, q = U * s * 0.5, hh = h * U * 0.7;
  g.fillStyle = p[1]; g.beginPath(); g.moveTo(sx - hw, sy); g.lineTo(sx, sy + q); g.lineTo(sx, sy + q - hh); g.lineTo(sx - hw, sy - hh); g.fill();
  g.fillStyle = p[2]; g.beginPath(); g.moveTo(sx + hw, sy); g.lineTo(sx, sy + q); g.lineTo(sx, sy + q - hh); g.lineTo(sx + hw, sy - hh); g.fill();
  g.fillStyle = p[0]; g.beginPath(); g.moveTo(sx, sy - q - hh); g.lineTo(sx + hw, sy - hh); g.lineTo(sx, sy + q - hh); g.lineTo(sx - hw, sy - hh); g.fill();
}

export function ShelfField() {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduced = useReduced();
  const [playing, setPlaying] = useState(true);
  const playRef = useRef(true);
  playRef.current = playing && !reduced;

  useEffect(() => {
    const cv = ref.current; if (!cv) return;
    const ctx = cv.getContext("2d"); if (!ctx) return;
    let W = 0, H = 0, U = 24, Rmax = 1, tiles: Tile[] = [], base: HTMLCanvasElement | null = null;
    let raf = 0, acc = 0, last = performance.now(), rz = 0;

    const build = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      U = Math.max(20, Math.min(30, W / 54));
      const ox = W / 2, oy = H * 0.5;
      // White fade behind the copy, drawn into the canvas so lit cubes can sit above it.
      const desk = W >= 1024;
      const fx = W / 2, fy = H * (desk ? 0.54 : 0.45), rx = W * (desk ? 0.44 : 0.8), ry = H * (desk ? 0.34 : 0.55);
      const stops: [number, number][] = desk ? [[0.5, 1], [0.7, 0.8], [1, 0]] : [[0.45, 1], [0.68, 0.86], [1, 0]];
      const cover = (x: number, y: number) => {
        const e = Math.hypot((x - fx) / rx, (y - fy) / ry);
        if (e <= stops[0][0]) return 1;
        for (let m = 1; m < stops.length; m++) if (e <= stops[m][0]) { const [a0, v0] = stops[m - 1], [a1, v1] = stops[m]; return v0 + ((e - a0) / (a1 - a0)) * (v1 - v0); }
        return 0;
      };
      // waves travel as true circles on screen, so distance is measured in pixels from the centre
      Rmax = Math.hypot(Math.max(ox, W - ox), Math.max(oy, H - oy)) + U;
      tiles = [];
      const n = Math.ceil(Math.max(W / (C * U), H / (0.5 * U)) / 2) + 2;
      for (let i = -n; i <= n; i++) for (let j = -n; j <= n; j++) {
        const sx = ox + (i - j) * C * U, sy = oy + (i + j) * 0.5 * U;
        if (sx < -U || sx > W + U || sy > H + U * 2) continue;
        // keep roughly 20% of the grid; a little more in the lower centre, and a light sprinkle behind the nav
        const nav = sy < NAV_STRIP;
        const lowerCentre = Math.abs(sx - ox) < W * 0.3 && sy > H * 0.7;
        const r = rnd(i, j); if (r < (nav ? 0.9 : lowerCentre ? 0.72 : 0.8)) continue;
        const sz = 0.22 + rnd(i - 5, j + 11) * 0.13; // random, within a narrow middle range
        tiles.push({
          sx, sy, s: sz, a: nav ? 0.5 : 1, vis: 1 - cover(sx, sy) * 0.8,
          h: (0.1 + rnd(j, i) * 0.32) * (sz / 0.28),
          p: PALS[Math.floor(rnd(i + 17, j - 9) * PALS.length)], lit: LIT[Math.floor(rnd(i + 3, j + 29) * LIT.length)],
          d: Math.hypot(sx - ox, sy - oy), r,
        });
      }
      base = document.createElement("canvas"); base.width = cv.width; base.height = cv.height;
      const g = base.getContext("2d")!; g.setTransform(dpr, 0, 0, dpr, 0, 0);
      for (const t of tiles) { g.globalAlpha = t.a; block(g, U, t.sx, t.sy, t.s, t.h, t.p); }
      g.globalAlpha = 1;
      g.save(); g.translate(fx, fy); g.scale(rx, ry);
      const grad = g.createRadialGradient(0, 0, 0, 0, 0, 1);
      for (const [o, v] of stops) grad.addColorStop(o, `rgba(255,255,255,${v})`);
      g.fillStyle = grad; g.fillRect(-fx / rx, -fy / ry, W / rx, H / ry); g.restore();
    };

    const draw = (t: number, still: boolean) => {
      ctx.clearRect(0, 0, W, H);
      if (base) ctx.drawImage(base, 0, 0, W, H);
      // One round ring travels out from the centre with ease-in-out, fades as it leaves, then a new one starts.
      const ph = (t % RING) / RING;
      const R = easeInOut(ph) * Rmax, band = U * 1.5;
      const life = Math.min(1, ph / 0.08) * (1 - easeInOut(Math.max(0, (ph - 0.6) / 0.4)));
      for (const tile of tiles) {
        let k = 0;
        if (still) { if (tile.r > 0.97) k = 0.8; }
        else {
          const dd = (tile.d - R) / band;
          if (Math.abs(dd) < 2.2) k = Math.exp(-dd * dd) * life;
          // a few single orders glow slowly in and out on their own
          const blink = (Math.sin(t * 0.45 + tile.r * 90) + 1) / 2; if (tile.r > 0.985) k = Math.max(k, blink * blink * blink);
        }
        if (k > 0.05) {
          ctx.globalAlpha = Math.min(1, k * 1.1) * tile.a * tile.vis;
          block(ctx, U, tile.sx, tile.sy, tile.s, tile.h + k * 0.3, tile.lit);
          ctx.globalAlpha = 1;
        }
      }
    };

    build(); draw(acc, reduced);
    const tick = (now: number) => {
      if (playRef.current && !document.hidden) { acc += Math.min(now - last, 64) / 1000; draw(acc, false); }
      last = now; raf = requestAnimationFrame(tick);
    };
    if (!reduced) raf = requestAnimationFrame(tick);
    const onResize = () => { clearTimeout(rz); rz = window.setTimeout(() => { build(); draw(acc, reduced); }, 120); };
    window.addEventListener("resize", onResize);
    return () => { cancelAnimationFrame(raf); clearTimeout(rz); window.removeEventListener("resize", onResize); };
  }, [reduced]);

  return (
    <>
      <canvas ref={ref} className="absolute inset-0 h-full w-full" aria-hidden />
      {!reduced && (
        <button type="button" onClick={() => setPlaying((p) => !p)} aria-pressed={!playing}
          aria-label={playing ? "Pause the background animation" : "Play the background animation"}
          className="absolute bottom-4 right-4 z-10 grid h-11 w-11 place-items-center rounded-[14px] bg-paper/90 text-ink shadow-[0_0_0_1px_var(--color-line)] backdrop-blur-sm transition-colors hover:bg-lilac-50 sm:bottom-5 sm:right-5">
          <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden>
            {playing ? <path d="M3 1.5h3v11H3zM8 1.5h3v11H8z" fill="currentColor" /> : <path d="M3 1.5v11l9-5.5z" fill="currentColor" />}
          </svg>
        </button>
      )}
    </>
  );
}
