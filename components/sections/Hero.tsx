"use client";
import { motion } from "motion/react";
import { hero } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Layout";
import { Floor, IsoBox, IsoTile, isoPt, type Palette, type Pt } from "@/components/viz/Iso";
import { useReduced } from "@/lib/use-reduced";

/* ------------------------------------------------------------------ *
 * Many in, one hub, many out — drawn as an isometric bus.
 * Field data runs in from the sources on the left, gathers into one
 * bundle at the Botree hub, and fans back out to a long row of outlets.
 * Every lane runs along the grid axes with rounded corners, so the
 * whole thing reads as one engineered system.
 * World axes: x → down-right, y → down-left (see Iso.tsx).
 * ------------------------------------------------------------------ */
const u = 30;
const o: Pt = [0, 0];
const VB = { x: -420, y: -195, w: 880, h: 470 };
const P = (x: number, y: number, z = 0) => isoPt(x, y, z, u, o);

const HUB_S = 2.6;
const HALF = HUB_S / 2;

/** Polyline through world points, with rounded corners in screen space. */
function lane(world: [number, number][], r = 9) {
  const pts = world.map(([x, y]) => P(x, y));
  let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const [ax, ay] = pts[i - 1], [bx, by] = pts[i], [cx, cy] = pts[i + 1];
    const l1 = Math.hypot(bx - ax, by - ay), l2 = Math.hypot(cx - bx, cy - by);
    const k1 = Math.min(r, l1 / 2) / l1, k2 = Math.min(r, l2 / 2) / l2;
    d += ` L${(bx - (bx - ax) * k1).toFixed(1)} ${(by - (by - ay) * k1).toFixed(1)} Q${bx.toFixed(1)} ${by.toFixed(1)} ${(bx + (cx - bx) * k2).toFixed(1)} ${(by + (cy - by) * k2).toFixed(1)}`;
  }
  const z = pts[pts.length - 1];
  return d + ` L${z[0].toFixed(1)} ${z[1].toFixed(1)}`;
}

// Outlets: 16 along the y axis on the right. Outermost lanes turn first so nothing crosses.
const OUT_X = 9;
const OUT_Y = Array.from({ length: 16 }, (_, i) => -6 + i * 0.8);
const outRank = [...OUT_Y].sort((a, b) => Math.abs(b) - Math.abs(a));
const outLanes = OUT_Y.map((y, j) => {
  const turn = 2 + outRank.indexOf(y) * 0.32;
  const by = (j - (OUT_Y.length - 1) / 2) * 0.1;
  return lane([[HALF, by], [turn, by], [turn, y], [OUT_X, y]]);
});

// Sources: 4 on the front-left. Outermost lanes turn closest to the hub.
const IN_X = -8;
const IN_Y = [0.3, 1.7, 3.1, 4.5];
const inLanes = IN_Y.map((y, j) => {
  const turn = -2 - (IN_Y.length - 1 - j) * 0.45;
  const by = (j - (IN_Y.length - 1) / 2) * 0.22;
  return lane([[IN_X, y], [turn, y], [turn, by], [-HALF, by]]);
});

// Soft, outline-free surfaces: light tops, gently shaded sides.
const soft = (top: string, left: string, right: string): Palette => ({ top, left, right, stroke: "none" });
const WHITE = soft("#ffffff", "#f1edf8", "#e4ddf0");
const LILAC = soft("#f1e8ff", "#dccdfa", "#cbb7f3");
const VIOLET = soft("#b892ff", "#8d4cf0", "#7432d8"); // outlet roof accent
const BLUSH = soft("#ffe8f2", "#f8cfe1", "#efbad1");
const ROOF = [LILAC, VIOLET, LILAC, BLUSH];
const OUT_H = [0.5, 0.42, 0.6, 0.45, 0.38, 0.55, 0.48, 0.62, 0.4, 0.52, 0.45, 0.58, 0.4, 0.5, 0.44, 0.56];
const SHADOW = { filter: "drop-shadow(0 8px 10px rgba(74,30,140,.10))" };

/** The Botree Prism mark, standing on the hub and floating gently. */
function PrismMark({ at, reduced }: { at: Pt; reduced: boolean }) {
  const w = 74, h = (w * 112) / 128;
  return (
    <g style={{ pointerEvents: "none" }}>
      {/* soft contact shadow on the hub top */}
      <ellipse cx={at[0]} cy={at[1] - 3} rx={w * 0.34} ry={w * 0.17} fill="rgba(74,30,140,.16)" style={{ filter: "blur(5px)" }} />
      <g>
        <image href="/prism-logo.svg" x={at[0] - w / 2} y={at[1] - h - 14} width={w} height={h} style={{ filter: "drop-shadow(0 10px 14px rgba(102,4,160,.28))" }} />
        {!reduced && <animateTransform attributeName="transform" type="translate" values="0 0; 0 -6; 0 0" dur="3.6s" repeatCount="indefinite" calcMode="spline" keySplines=".45 0 .55 1; .45 0 .55 1" />}
      </g>
    </g>
  );
}

function FanScene() {
  const reduced = useReduced();
  return (
    <svg viewBox={`${VB.x} ${VB.y} ${VB.w} ${VB.h}`} className="h-full w-full" role="img" aria-label="Data from the field converges on Botree, which connects every outlet">
      <Floor cols={34} rows={30} from={[-16, -14]} u={u} o={o} seed={9} density={0.018} stroke="#f2eff6" accents={["#f6f0ff", "#fcf1f7"]} />

      {/* Lanes: a faint track under a fine line */}
      {[...inLanes, ...outLanes].map((d, i) => <path key={`bed${i}`} d={d} fill="none" stroke="#f4edff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />)}
      {inLanes.map((d, i) => <path key={`in${i}`} d={d} fill="none" stroke="#c9b2f5" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />)}
      {outLanes.map((d, i) => <path key={`out${i}`} d={d} fill="none" stroke="#a37af0" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />)}

      {/* Sources (front-left) */}
      <g style={SHADOW}>
        {IN_Y.map((y) => (
          <g key={`src${y}`}>
            <IsoBox x={IN_X - 1.1} y={y - 0.45} w={1.1} d={0.9} h={0.7} u={u} o={o} p={WHITE} />
            <IsoBox x={IN_X - 0.9} y={y - 0.3} z={0.7} w={0.7} d={0.6} h={0.14} u={u} o={o} p={LILAC} />
          </g>
        ))}
      </g>

      {/* Hub: white base and lilac step; the Prism mark stands on top */}
      <defs>
        <linearGradient id="hub-pad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff1ea" /><stop offset=".55" stopColor="#ffe9f2" /><stop offset="1" stopColor="#f6e8fc" />
        </linearGradient>
        <linearGradient id="hub-stroke" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ff7b3a" /><stop offset=".55" stopColor="#ee2379" /><stop offset="1" stopColor="#b32bd6" />
        </linearGradient>
      </defs>
      <IsoTile x={-HALF - 0.7} y={-HALF - 0.7} w={HUB_S + 1.4} d={HUB_S + 1.4} u={u} o={o} fill="url(#hub-pad)" stroke="url(#hub-stroke)" />
      <g style={{ filter: "drop-shadow(0 14px 18px rgba(74,30,140,.16))" }}>
        <IsoBox x={-HALF} y={-HALF} w={HUB_S} d={HUB_S} h={0.3} u={u} o={o} p={WHITE} />
        <IsoBox x={-HALF * 0.7} y={-HALF * 0.7} z={0.3} w={HUB_S * 0.7} d={HUB_S * 0.7} h={0.35} u={u} o={o} p={LILAC} />
      </g>

      {/* Outlets (right), back to front */}
      <g style={SHADOW}>
        {OUT_Y.map((y, i) => (
          <g key={`out${y}`}>
            <IsoBox x={OUT_X} y={y - 0.3} w={0.6} d={0.6} h={OUT_H[i]} u={u} o={o} p={WHITE} />
            <IsoBox x={OUT_X + 0.05} y={y - 0.25} z={OUT_H[i]} w={0.5} d={0.5} h={0.08} u={u} o={o} p={ROOF[i % 4]} />
          </g>
        ))}
      </g>

      {/* Data in, decisions out */}
      {!reduced && inLanes.map((d, i) => (
        <circle key={`di${i}`} r="2.8" fill="#f72282"><animateMotion dur="3.6s" begin={`-${i * 0.9}s`} repeatCount="indefinite" path={d} /></circle>
      ))}
      {!reduced && [0, 3, 6, 9, 12, 15].map((i, k) => (
        <circle key={`do${i}`} r="2.8" fill="#7e00cc"><animateMotion dur="4.2s" begin={`-${k * 0.7}s`} repeatCount="indefinite" path={outLanes[i]} /></circle>
      ))}

      <PrismMark at={P(0, 0, 0.65)} reduced={reduced} />
    </svg>
  );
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
    <section id="top" className="mesh-top relative mx-2 mt-3 overflow-hidden rounded-[22px] bg-paper sm:mx-3 sm:rounded-[28px]">
      <Container className="pt-14 text-center sm:pt-20">
        <motion.h1 {...rise(0)} className="mx-auto text-[42px] leading-[1] tracking-[-0.045em] sm:text-[60px] lg:text-[76px]">
          {hero.headline[0]}<br />{accentSplit(hero.headline[1])}
        </motion.h1>
        <motion.p {...rise(0.1)} className="mx-auto mt-6 max-w-[600px] text-[17px] leading-[1.5] text-muted sm:text-[19px]">{hero.body}</motion.p>
        <motion.div {...rise(0.18)} className="mt-8 flex justify-center">
          <Button location="hero">{hero.primary}</Button>
        </motion.div>
      </Container>
      <motion.div {...rise(0.26)} className="relative mx-auto mt-6 aspect-[880/470] w-full max-w-[1240px] [mask-composite:intersect] [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent),linear-gradient(transparent,black_12%,black_88%,transparent)] sm:mt-8">
        <FanScene />
      </motion.div>
    </section>
  );
}
