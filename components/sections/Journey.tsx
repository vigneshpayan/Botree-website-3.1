"use client";
import { useEffect, useRef, useState } from "react";
import { journey, type Stop, type StopArt } from "@/content/site";
import { Frame, Container, Tag, H2, Mono } from "@/components/ui/Layout";
import { IsoBox, IsoWindowsLeft, IsoWindowsRight, isoPt, palettes, type Palette, type Pt } from "@/components/viz/Iso";
import { useReduced } from "@/lib/use-reduced";

/* ---------- Stop illustrations, drawn with the site's iso blocks ---------- */

const u = 20;
const o: Pt = [0, 0];
const KRAFT: Palette = { top: "#ecd7b4", left: "#d6b98c", right: "#c4a577", stroke: "#9c7f55" };
const SKIN: Palette = { top: "#ffe4d6", left: "#f6c7b1", right: "#e8ae95", stroke: "#c98a72" };
const SHOP: Palette = { top: "#e5d6ff", left: "#b794f6", right: "#9b6fe8", stroke: "#7e4fd0" };
const ANNEX: Palette = { top: "#e0c6fb", left: "#b794f6", right: "#a07ee6", stroke: "#7e4fd0" };
const pts = (a: Pt[]) => a.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");

/** Flat panel on the front (y = yf) face. */
const Front = ({ x, yf, z, w, h, fill }: { x: number; yf: number; z: number; w: number; h: number; fill: string }) => (
  <polygon points={pts([isoPt(x, yf, z, u, o), isoPt(x + w, yf, z, u, o), isoPt(x + w, yf, z + h, u, o), isoPt(x, yf, z + h, u, o)])} fill={fill} />
);
/** Flat panel on the side (x = xf) face. */
const Side = ({ xf, y, z, d, h, fill }: { xf: number; y: number; z: number; d: number; h: number; fill: string }) => (
  <polygon points={pts([isoPt(xf, y, z, u, o), isoPt(xf, y + d, z, u, o), isoPt(xf, y + d, z + h, u, o), isoPt(xf, y, z + h, u, o)])} fill={fill} />
);
const Box = (p: { x: number; y: number; z?: number; w: number; d: number; h: number; p: Palette }) => <IsoBox {...p} u={u} o={o} />;
const Ground = ({ p }: { p: Palette }) => <Box x={0} y={0} z={-0.5} w={9.5} d={9.5} h={0.5} p={p} />;

const scenes: Record<StopArt, React.ReactNode> = {
  distributor: (
    <>
      <Ground p={palettes.paper} />
      <Box x={1} y={1} w={5.6} d={4.6} h={3} p={palettes.lilac} />
      <Box x={0.8} y={0.8} z={3} w={6} d={5} h={0.5} p={palettes.violet} />
      <Front x={2.4} yf={5.6} z={0} w={2.2} h={2.1} fill="#3d0066" />
      {[0, 1, 2, 3].map((i) => <Front key={i} x={2.4} yf={5.6} z={0.4 + i * 0.45} w={2.2} h={0.08} fill="rgba(255,255,255,.22)" />)}
      <Side xf={6.6} y={2} z={1.2} d={2.4} h={1.1} fill="#f7f0ff" />
      <Box x={7} y={4.6} w={1.4} d={1.4} h={1.2} p={KRAFT} />
      <Box x={7} y={4.6} z={1.2} w={1.4} d={1.4} h={1.2} p={KRAFT} />
      <Box x={7} y={6.4} w={1.4} d={1.4} h={1.2} p={KRAFT} />
    </>
  ),
  salesperson: (
    <>
      <Ground p={palettes.pink} />
      <Box x={0.8} y={0.8} w={1.8} d={1.8} h={1.6} p={palettes.paper} />
      <Box x={3.2} y={0.6} w={1.8} d={1.8} h={2.2} p={palettes.lilac} />
      <Box x={0.6} y={3.4} w={1.8} d={1.8} h={1.3} p={palettes.paper} />
      <Box x={4.7} y={5} w={1.3} d={0.9} h={1.9} p={palettes.ink} />
      <Box x={4.5} y={4.8} z={1.9} w={1.7} d={1.3} h={2.2} p={palettes.magenta} />
      <Box x={6.2} y={5.1} z={2.3} w={0.5} d={0.8} h={1.1} p={palettes.violet} />
      <Box x={4.85} y={4.95} z={4.1} w={1} d={1} h={1} p={SKIN} />
      <Box x={7.2} y={6.6} w={1.2} d={1.2} h={1} p={KRAFT} />
    </>
  ),
  retailer: (
    <>
      <Ground p={palettes.lilac} />
      <Box x={1.4} y={1.4} w={5.6} d={4.6} h={3.2} p={SHOP} />
      <Front x={2.1} yf={6} z={0} w={1.5} h={2.2} fill="#3d0066" />
      <Front x={4.2} yf={6} z={1} w={2.2} h={1.3} fill="#f7f0ff" />
      {[0, 1, 2, 3, 4].map((i) => <Box key={i} x={1.4 + i * 1.12} y={6} z={2.5} w={1.12} d={1} h={0.34} p={i % 2 ? palettes.paper : palettes.violet} />)}
      <Box x={2.4} y={5.8} z={3.2} w={3.6} d={0.2} h={0.8} p={palettes.ink} />
      <Box x={7.3} y={6.8} w={1.2} d={1.2} h={1} p={KRAFT} />
    </>
  ),
  hq: (
    <>
      <Ground p={palettes.lilac} />
      <Box x={0.8} y={4.6} w={3} d={3.2} h={2} p={ANNEX} />
      <Box x={4.2} y={1.8} w={3.2} d={3.2} h={7.2} p={palettes.violet} />
      <IsoWindowsLeft x={4.2} y={1.8} z={0.3} w={3.2} d={3.2} h={6.6} u={u} o={o} cols={3} rows={6} fill="rgba(255,255,255,.4)" lit={[1, 5, 9, 13, 15]} litFill="#ff8fbf" pad={0.24} />
      <IsoWindowsRight x={4.2} y={1.8} z={0.3} w={3.2} d={3.2} h={6.6} u={u} o={o} cols={3} rows={6} fill="rgba(255,255,255,.22)" lit={[4, 11]} litFill="#f72282" pad={0.24} />
      <Box x={5.7} y={3.3} z={7.2} w={0.25} d={0.25} h={1.5} p={palettes.ink} />
      <Box x={5.6} y={3.2} z={8.7} w={0.45} d={0.45} h={0.45} p={palettes.magenta} />
    </>
  ),
};

/** Shared viewBox so every ground slab renders at the same size. */
const SCENE_VB = "-170 -110 340 320";
const ROAD_ANCHOR = 0.9; // where the road meets each scene, as a fraction of its height

function Carton() {
  return (
    <svg viewBox="-42 -46 84 84" className="h-full w-full motion-safe:animate-[journey-bob_1.4s_ease-in-out_infinite]" aria-hidden>
      <IsoBox x={0} y={0} w={2} d={2} h={1.7} u={u} o={o} p={KRAFT} />
      <polygon points={pts([isoPt(0.9, 0, 1.7, u, o), isoPt(1.1, 0, 1.7, u, o), isoPt(1.1, 2, 1.7, u, o), isoPt(0.9, 2, 1.7, u, o)])} fill="#9c7f55" opacity=".55" />
      <polygon points={pts([isoPt(0.9, 2, 1.1, u, o), isoPt(1.1, 2, 1.1, u, o), isoPt(1.1, 2, 1.7, u, o), isoPt(0.9, 2, 1.7, u, o)])} fill="#9c7f55" opacity=".55" />
    </svg>
  );
}

/* ---------- Stop card ---------- */

const dot: Record<StopArt, string> = { distributor: "bg-magenta", salesperson: "bg-purple-2", retailer: "bg-lilac", hq: "bg-violet" };

function StopCard({ s, i, n, lit }: { s: Stop; i: number; n: number; lit: boolean }) {
  return (
    <article className={`w-full max-w-[540px] rounded-[22px] bg-paper p-6 shadow-[0_1px_0_rgba(11,7,18,.06),0_30px_60px_-42px_rgba(42,18,64,.5)] ring-1 ring-inset ring-line transition-[opacity,transform] duration-500 ease-out-soft max-sm:p-5 sm:p-8 ${lit ? "translate-y-0 opacity-100" : "translate-y-3.5 opacity-50"}`}>
      <div className="flex flex-wrap items-center gap-x-3.5 gap-y-2">
        <Mono className="inline-flex items-center gap-2 text-[12px] text-ink"><span className={`h-2.5 w-2.5 rounded-[3px] ${dot[s.art]}`} aria-hidden />{s.who}</Mono>
        <Mono className="text-[12px] text-muted">Stop {i + 1} of {n}</Mono>
        <span className="ml-auto rounded-full px-2.5 py-1 text-[12.5px] font-medium text-ink ring-1 ring-inset ring-line">{s.prod}</span>
      </div>
      <h3 className="mt-4 text-balance text-[24px] font-medium leading-[1.15] tracking-[-0.02em] lg:text-[28px]">{s.h}</h3>
      <p className="mt-3 text-[16px] leading-[1.5] text-muted">{s.p}</p>
      <div className="mt-5 grid border-y border-line sm:grid-cols-2">
        <div className="border-b border-line py-4 sm:border-b-0 sm:border-r sm:pr-4">
          <Mono className="text-muted">Usually</Mono>
          <p className="mt-2 text-[14.5px] leading-[1.45] text-ink/80">{s.wrong}</p>
        </div>
        <div className="mesh-corner -my-px rounded-[14px] p-4 sm:my-2 sm:ml-4">
          <Mono className="text-violet">✦ With Prism</Mono>
          <p className="mt-2 text-[14.5px] leading-[1.45] text-ink">{s.prism}</p>
        </div>
      </div>
      <div className="mt-4 grid gap-2">
        {s.stats.map((st) => (
          <p key={st.l} className="flex flex-wrap items-baseline gap-x-3"><span className="text-[34px] leading-none tracking-[-0.03em] sm:text-[40px]">{st.v}</span><span className="text-[14.5px] text-muted">{st.l}</span></p>
        ))}
      </div>
    </article>
  );
}

/* ---------- Section ---------- */

// Background moves from morning to night as the carton travels.
const SKY = ["#ffffff", "#fcf1f6", "#efe3fc", "#16101f"];
const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a: string, b: string, t: number) => "#" + hex(a).map((v, i) => Math.round(v + (hex(b)[i] - v) * t).toString(16).padStart(2, "0")).join("");

export function Journey() {
  const reduced = useReduced();
  const n = journey.stops.length;
  const skyRef = useRef<HTMLDivElement>(null);
  const tripRef = useRef<HTMLDivElement>(null);
  const roadRef = useRef<SVGSVGElement>(null);
  const cartonRef = useRef<HTMLDivElement>(null);
  const artRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [cur, setCur] = useState(0);
  const [night, setNight] = useState(false);

  useEffect(() => {
    const root = tripRef.current!, road = roadRef.current!, carton = cartonRef.current!, sky = skyRef.current!;
    const paths = Array.from(road.querySelectorAll("path"));
    const prog = paths[paths.length - 1];
    let samples: [number, number, number][] = [], total = 0, firstY = 0, lastY = 0, nodeYs: number[] = [];
    let curIdx = -1, isNight = false, ticking = false;

    const update = () => {
      ticking = false;
      if (!samples.length) return;
      const r = root.getBoundingClientRect();
      const y = reduced ? lastY : Math.min(lastY, Math.max(firstY, innerHeight * 0.5 - r.top));
      let lo = 0, hi = samples.length - 1;
      while (lo < hi) { const m = (lo + hi) >> 1; if (samples[m][2] < y) lo = m + 1; else hi = m; }
      const [len, x, py] = samples[lo];
      carton.style.transform = `translate(${x.toFixed(1)}px, ${py.toFixed(1)}px) translate(-50%, -78%)`;
      prog.style.strokeDashoffset = (total - len).toFixed(1);
      let a = 0;
      nodeYs.forEach((ny, i) => { if (y >= ny - 120) a = i; });
      if (a !== curIdx) { curIdx = a; setCur(a); }
      const t = ((y - firstY) / Math.max(1, lastY - firstY)) * (SKY.length - 1);
      const i = Math.min(SKY.length - 2, Math.floor(t));
      sky.style.backgroundColor = reduced ? SKY[0] : mix(SKY[i], SKY[i + 1], t - i);
      const nn = !reduced && t > 2.55;
      if (nn !== isNight) { isNight = nn; setNight(nn); }
    };

    const build = () => {
      const box = root.getBoundingClientRect();
      const W = Math.round(box.width), H = Math.round(box.height);
      const P = artRefs.current.map((el) => { const q = el!.getBoundingClientRect(); return [q.left - box.left + q.width / 2, q.top - box.top + q.height * ROAD_ANCHOR]; });
      nodeYs = P.map((p) => p[1]);
      const lead = Math.min(140, P[0][1]);
      let d = `M${P[0][0].toFixed(1)} ${(P[0][1] - lead).toFixed(1)} L${P[0][0].toFixed(1)} ${P[0][1].toFixed(1)}`;
      for (let k = 1; k < P.length; k++) {
        const [x1, y1] = P[k - 1], [x2, y2] = P[k], c = (y2 - y1) * 0.55;
        d += ` C${x1.toFixed(1)} ${(y1 + c).toFixed(1)} ${x2.toFixed(1)} ${(y2 - c).toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
      }
      road.setAttribute("width", String(W)); road.setAttribute("height", String(H)); road.setAttribute("viewBox", `0 0 ${W} ${H}`);
      paths.forEach((p) => p.setAttribute("d", d));
      road.querySelector("linearGradient")?.setAttribute("y2", String(H));
      total = prog.getTotalLength();
      prog.style.strokeDasharray = String(total);
      samples = [];
      for (let l = 0; l <= total; l += 4) { const p = prog.getPointAtLength(l); samples.push([l, p.x, p.y]); }
      firstY = P[0][1]; lastY = P[P.length - 1][1];
      update();
    };

    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    let rt: ReturnType<typeof setTimeout>;
    const rebuild = () => { clearTimeout(rt); rt = setTimeout(build, 120); };
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", rebuild);
    const ro = new ResizeObserver(rebuild);
    ro.observe(root);
    document.fonts?.ready.then(build);
    build();
    return () => { removeEventListener("scroll", onScroll); removeEventListener("resize", rebuild); ro.disconnect(); clearTimeout(rt); };
  }, [reduced]);

  return (
    <Frame id="journey" label="Prism in action">
      <div ref={skyRef} className="pb-20 pt-14 sm:pb-28 sm:pt-16" style={{ backgroundColor: SKY[0] }}>
        <Container>
          <div className="grid gap-5 lg:grid-cols-[1fr_380px] lg:items-end">
            <div>
              <Tag dark={night}>{journey.tag}</Tag>
              <H2 className={`mt-4 transition-colors ${night ? "text-white" : ""}`}>{journey.headline} <span className={night ? "text-white/60" : "text-tone2"}>{journey.headlineTone}</span></H2>
            </div>
            <p className={`text-[16px] leading-[1.5] transition-colors ${night ? "text-white/70" : "text-muted"}`}>{journey.body}</p>
          </div>

          {/* The carton rides the road through four stops as you scroll */}
          <div ref={tripRef} className="relative mt-10 sm:mt-16">
            <svg ref={roadRef} className="pointer-events-none absolute left-0 top-0 z-0 overflow-visible" aria-hidden>
              <defs>
                {/* User-space units: a perfectly straight (zero-width) road would otherwise drop the gradient */}
                <linearGradient id="journeyRoadGrad" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="1000">
                  <stop offset="0" stopColor="#ff7b3a" /><stop offset=".55" stopColor="#ee2379" /><stop offset="1" stopColor="#b32bd6" />
                </linearGradient>
              </defs>
              <path fill="none" strokeLinecap="round" className="stroke-[20] transition-[stroke] duration-300 lg:stroke-[34]" style={{ stroke: night ? "rgba(183,148,246,.12)" : "rgba(126,0,204,.08)" }} />
              <path fill="none" strokeLinecap="round" className="stroke-[16] transition-[stroke] duration-300 lg:stroke-[28]" style={{ stroke: night ? "rgba(255,255,255,.12)" : "rgba(255,255,255,.85)" }} />
              <path fill="none" strokeLinecap="round" strokeWidth={2} strokeDasharray="10 12" style={{ stroke: night ? "rgba(255,255,255,.25)" : "rgba(42,18,64,.2)" }} />
              <path fill="none" strokeLinecap="round" strokeWidth={5} stroke="url(#journeyRoadGrad)" />
            </svg>
            <div ref={cartonRef} className="pointer-events-none absolute left-0 top-0 z-[3] h-10 w-10 drop-shadow-[0_12px_10px_rgba(42,18,64,.28)] will-change-transform motion-reduce:hidden lg:h-14 lg:w-14" aria-hidden><Carton /></div>

            <ol className="relative z-[1] grid gap-16 pb-6 pt-14 sm:gap-24 lg:gap-32">
              {journey.stops.map((s, i) => {
                const on = reduced || i === cur, done = i < cur;
                const even = i % 2 === 1;
                return (
                  <li key={s.time} className="grid grid-cols-[84px_minmax(0,1fr)] items-start gap-5 lg:grid-cols-2 lg:items-center lg:gap-24">
                    <div className={`flex flex-col items-center gap-3 lg:justify-self-end lg:mr-20 ${even ? "lg:order-2 lg:mr-0 lg:ml-20 lg:justify-self-start" : ""}`}>
                      <div ref={(el) => { artRefs.current[i] = el; }} className={`w-[84px] transition-transform duration-700 ease-out-soft lg:w-[clamp(180px,17vw,240px)] ${on ? "-translate-y-2 scale-[1.04]" : ""}`} style={{ filter: "drop-shadow(0 14px 18px rgba(42,18,64,.12))" }}>
                        <svg viewBox={SCENE_VB} className="block h-auto w-full overflow-visible" aria-hidden>{scenes[s.art]}</svg>
                      </div>
                      <span className={`rounded-full px-2 py-1 font-mono text-[11px] font-semibold tracking-[0.04em] shadow-[0_1px_0_rgba(11,7,18,.06),0_8px_20px_-10px_rgba(11,7,18,.35)] transition-colors duration-300 lg:px-3 lg:py-1.5 lg:text-[12px] ${on ? "bg-ink text-white ring-1 ring-white/20" : "bg-paper text-ink"}`}>{s.time}</span>
                    </div>
                    <div className={`flex ${even ? "lg:justify-end" : ""}`}><StopCard s={s} i={i} n={n} lit={on || done} /></div>
                  </li>
                );
              })}
            </ol>
          </div>
        </Container>
      </div>
    </Frame>
  );
}
