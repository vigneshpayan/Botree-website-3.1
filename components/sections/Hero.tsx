"use client";
import { motion } from "motion/react";
import { hero } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Layout";
import { IsoBox, IsoTile, isoPt, type Palette, type Pt } from "@/components/viz/Iso";
import { useReduced } from "@/lib/use-reduced";

/* ------------------------------------------------------------------ *
 * Many in, one hub, many out — drawn top to bottom.
 * Four field sources sit along the top, their lanes gather into one
 * bundle at the Botree Prism hub in the centre, and fan back out to a
 * row of outlets along the bottom. Lanes run straight down and across
 * (screen axes, rounded corners); the boxes and hub keep their 3D look.
 * Coordinates are in one 820 × 790 drawing space.
 * ------------------------------------------------------------------ */
const VB = { x: 1080, y: 205, w: 820, h: 790 };
const CX = 1488;
const U = 36;
const HUB: Pt = [CX, 621];

/** Orthogonal path through screen points, with rounded corners. */
function route(pts: Pt[], r = 16) {
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const [ax, ay] = pts[i - 1], [bx, by] = pts[i], [cx, cy] = pts[i + 1];
    const l1 = Math.hypot(bx - ax, by - ay), l2 = Math.hypot(cx - bx, cy - by);
    const k1 = Math.min(r, l1 / 2) / l1, k2 = Math.min(r, l2 / 2) / l2;
    d += ` L${(bx - (bx - ax) * k1).toFixed(1)} ${(by - (by - ay) * k1).toFixed(1)} Q${bx} ${by} ${(bx + (cx - bx) * k2).toFixed(1)} ${(by + (cy - by) * k2).toFixed(1)}`;
  }
  const z = pts[pts.length - 1];
  return d + ` L${z[0]} ${z[1]}`;
}

// Sources: 4 across the top. Inner lanes turn first so nothing crosses.
const SRC_Y = 282;
const SRC_X = [1290, 1422, 1553, 1685];
const inLanes = SRC_X.map((x, i) => {
  const bx = CX + (i - 1.5) * 13;
  const turn = i === 1 || i === 2 ? 380 : 415;
  return route([[x, SRC_Y], [x, turn], [bx, turn], [bx, HUB[1]]]);
});

// Outlets: 10 across the bottom. Outermost lanes turn first so nothing crosses.
const OUT_Y = 951;
const OUT_N = 10;
const OUT_X = Array.from({ length: OUT_N }, (_, j) => CX + (j - (OUT_N - 1) / 2) * 78);
const outLanes = OUT_X.map((x, j) => {
  const bx = CX + (j - (OUT_N - 1) / 2) * 10;
  const rank = Math.floor((OUT_N - 1) / 2 - Math.abs(j - (OUT_N - 1) / 2) + 0.5); // 0 = outermost
  const turn = 750 + rank * 20;
  return route([[bx, HUB[1]], [bx, turn], [x, turn], [x, OUT_Y]]);
});

// Soft, outline-free surfaces: light tops, gently shaded sides.
const soft = (top: string, left: string, right: string): Palette => ({ top, left, right, stroke: "none" });
const WHITE = soft("#ffffff", "#f1edf8", "#e4ddf0");
const LILAC = soft("#ece0ff", "#dccdfa", "#cbb7f3");
const STEP = soft("#e6d9ff", "#d2bff8", "#bfa6f0");
const VIOLET = soft("#b892ff", "#8d4cf0", "#7432d8");
const BLUSH = soft("#ffe1ee", "#f8cfe1", "#efbad1");
const ROOF = [LILAC, VIOLET, LILAC, BLUSH, LILAC, VIOLET, LILAC, BLUSH, LILAC, VIOLET];
const SHADOW = { filter: "drop-shadow(0 10px 12px rgba(74,30,140,.10))" };

/** The Botree Prism mark, sitting on the hub step and bobbing gently. */
function PrismMark({ at, reduced }: { at: Pt; reduced: boolean }) {
  const w = 58, h = (w * 112) / 128;
  return (
    <g style={{ pointerEvents: "none" }}>
      <ellipse cx={at[0]} cy={at[1] - 2} rx={w * 0.36} ry={w * 0.14} fill="rgba(74,30,140,.18)" style={{ filter: "blur(4px)" }} />
      <g>
        <image href="/prism-logo.svg" x={at[0] - w / 2} y={at[1] - h - 2} width={w} height={h} style={{ filter: "drop-shadow(0 6px 10px rgba(102,4,160,.28))" }} />
        {!reduced && <animateTransform attributeName="transform" type="translate" values="0 0; 0 -4; 0 0" dur="3.6s" repeatCount="indefinite" calcMode="spline" keySplines=".45 0 .55 1; .45 0 .55 1" />}
      </g>
    </g>
  );
}

function FanScene() {
  const reduced = useReduced();
  const PAD = 5.53, BASE = 3.69, TOP = 2.57; // hub layers, world units
  return (
    <svg viewBox={`${VB.x} ${VB.y} ${VB.w} ${VB.h}`} className="h-full w-full overflow-visible" role="img" aria-label="Data from four field sources flows down into Botree Prism, which connects every outlet below">
      <defs>
        <pattern id="hero-grid" width="62" height="62" patternUnits="userSpaceOnUse" x={CX - 31} y={HUB[1] - 31}>
          <path d="M62 0H0V62" fill="none" stroke="#ece7f3" strokeWidth="1" />
        </pattern>
        <radialGradient id="hero-grid-fade" cx=".5" cy=".5" r=".55">
          <stop offset=".4" stopColor="#fff" /><stop offset="1" stopColor="#000" />
        </radialGradient>
        <mask id="hero-grid-mask"><rect x={VB.x} y={VB.y} width={VB.w} height={VB.h} fill="url(#hero-grid-fade)" /></mask>
        <linearGradient id="hub-pad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff4f8" /><stop offset=".55" stopColor="#ffe6f0" /><stop offset="1" stopColor="#f7e8fc" />
        </linearGradient>
        <linearGradient id="hub-stroke" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ff7b3a" /><stop offset=".55" stopColor="#ee2379" /><stop offset="1" stopColor="#b32bd6" />
        </linearGradient>
      </defs>

      {/* Square grid, fading out toward the edges */}
      <rect x={VB.x} y={VB.y} width={VB.w} height={VB.h} fill="url(#hero-grid)" mask="url(#hero-grid-mask)" />

      {/* Lanes: a soft glow track under a solid line */}
      {[...inLanes, ...outLanes].map((d, i) => <path key={`bed${i}`} d={d} fill="none" stroke="#efe6ff" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />)}
      {inLanes.map((d, i) => <path key={`in${i}`} d={d} fill="none" stroke="#c4a6f7" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />)}
      {outLanes.map((d, i) => <path key={`out${i}`} d={d} fill="none" stroke="#a57cf3" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />)}

      {/* Data in, decisions out (under the boxes so dots slip in and out of them) */}
      {!reduced && inLanes.map((d, i) => (
        <circle key={`di${i}`} r="4" fill="#f72282"><animateMotion dur="3.4s" begin={`-${i * 0.85}s`} repeatCount="indefinite" path={d} /></circle>
      ))}
      {!reduced && [0, 2, 4, 5, 7, 9].map((i, k) => (
        <circle key={`do${i}`} r="4" fill="#7e00cc"><animateMotion dur="3.8s" begin={`-${k * 0.63}s`} repeatCount="indefinite" path={outLanes[i]} /></circle>
      ))}

      {/* Sources (top) */}
      <g style={SHADOW}>
        {SRC_X.map((x) => (
          <g key={`src${x}`}>
            <IsoBox x={-0.64} y={-0.64} w={1.28} d={1.28} h={0.67} u={U} o={[x, SRC_Y]} p={WHITE} />
            <IsoBox x={-0.42} y={-0.42} z={0.67} w={0.84} d={0.84} h={0.14} u={U} o={[x, SRC_Y]} p={LILAC} />
          </g>
        ))}
      </g>

      {/* Hub: gradient-outlined pad, white base and lilac step; the Prism mark sits on top */}
      <IsoTile x={-PAD / 2} y={-PAD / 2} w={PAD} d={PAD} u={U} o={HUB} fill="url(#hub-pad)" stroke="url(#hub-stroke)" />
      <g style={{ filter: "drop-shadow(0 14px 18px rgba(74,30,140,.14))" }}>
        <IsoBox x={-BASE / 2} y={-BASE / 2} w={BASE} d={BASE} h={0.32} u={U} o={HUB} p={WHITE} />
        <IsoBox x={-TOP / 2} y={-TOP / 2} z={0.32} w={TOP} d={TOP} h={0.5} u={U} o={HUB} p={STEP} />
      </g>
      <PrismMark at={isoPt(0, 0, 0.82, U, HUB)} reduced={reduced} />

      {/* Outlets (bottom): equal cubes with a coloured cap */}
      <g style={SHADOW}>
        {OUT_X.map((x, i) => (
          <g key={`o${x}`}>
            <IsoBox x={-0.55} y={-0.55} w={1.1} d={1.1} h={1} u={U} o={[x, OUT_Y]} p={WHITE} />
            <IsoBox x={-0.42} y={-0.42} z={1} w={0.84} d={0.84} h={0.12} u={U} o={[x, OUT_Y]} p={ROOF[i]} />
          </g>
        ))}
      </g>
    </svg>
  );
}

/** "The Route-to-Market Backbone": keep the hyphenated phrase whole, and keep "The" with it from 640px up. */
function heroLead(line: string) {
  const [first, ...rest] = line.replace(/-/g, "\u2011").split(" ");
  return <>{first}<span className="sm:hidden"> </span><span className="hidden sm:inline">{"\u00a0"}</span>{rest.join(" ")}</>;
}

/** Only the last two words ("AI Era.") carry the brand gradient. */
function accentSplit(line: string) {
  const words = line.split(" ");
  const tail = words.splice(-2).join(" ");
  return <>{words.join(" ")} <span className="grad-accent">{tail}</span></>;
}

export function Hero() {
  const reduced = useReduced();
  // Always keep `animate`: the reduced flag flips after mount, and dropping the props
  // would leave elements stuck at their initial (hidden) state.
  const rise = (d: number) => ({
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: reduced ? { duration: 0 } : { delay: d, duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  });
  return (
    <section id="top" className="mesh-top relative mx-2 -mt-[72px] flex flex-col justify-center overflow-hidden rounded-[22px] bg-paper sm:-mt-[84px] sm:mx-3 sm:rounded-[28px] lg:min-h-[calc(100svh-24px)]">
      <Container className="grid w-full items-center gap-8 pb-10 pt-[124px] sm:pt-[152px] lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-6 lg:pb-14 lg:pt-[136px]">
        {/* Text: left column */}
        <div>
          {/* Display size steps down on desktop so the headline fits its half of the row */}
          <motion.h1 {...rise(0)} className="t-display lg:!text-[58px] xl:!text-[68px] 2xl:!text-[76px]">
            {heroLead(hero.headline[0])}{" "}{accentSplit(hero.headline[1])}
          </motion.h1>
          <motion.p {...rise(0.1)} className="mt-6 max-w-[600px] text-[17px] leading-[1.5] text-muted sm:text-[19px] xl:text-[21px]">{hero.body}</motion.p>
          <motion.div {...rise(0.18)} className="mt-8 flex">
            <Button location="hero">{hero.primary}</Button>
          </motion.div>
        </div>
        {/* Visual: right column */}
        <motion.div {...rise(0.26)} className="relative mx-auto aspect-[820/790] w-full max-w-[480px] sm:max-w-[540px] lg:-ml-4 lg:w-[calc(100%+2rem)] lg:max-w-[640px] xl:-ml-16 xl:w-[calc(100%+5rem)]">
          <FanScene />
        </motion.div>
      </Container>
    </section>
  );
}
