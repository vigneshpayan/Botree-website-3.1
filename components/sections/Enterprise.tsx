"use client";
import { useState } from "react";
import { enterprise } from "@/content/site";
import { Frame, Container, Tag, H2, Mono } from "@/components/ui/Layout";
import { Floor, IsoBox, isoPt, palettes, type Pt } from "@/components/viz/Iso";

const u = 52;
const VW = 880, VH = 560;
const o: Pt = [390, -62];
const slab = { x: 5, y: 5, w: 6.4, d: 4.2, h: 0.62 };
const layers = [
  { id: "channels", z: 0, p: palettes.lilac, hot: palettes.purple, k: "Channels", t: "Web · Mobile · Offline sync" },
  { id: "platform", z: 1.35, p: palettes.violet, hot: palettes.magenta, k: "Botree platform", t: "DMS · SFA · Retailer App · Prism · Cloud-native" },
  { id: "systems", z: 2.7, p: palettes.stone, hot: palettes.lilac, k: "Your systems", t: "Two-way sync with your ERP, with compliance built into billing" },
];
const integrations = ["SAP", "Tally", "Client ERPs", "E-invoice", "E-way bill"];
const TOP = layers[2].z + slab.h;
// On hover, the integrations appear as tags standing on top of the stack (two staggered heights).
const tags = integrations.map((t, i) => {
  const s = -2 + i;
  return { t, x: 8.2 + s, y: 7.1 - s, stem: i % 2 ? 1.6 : 0.8 };
});
const pct = (p: Pt) => ({ left: `${(p[0] / VW) * 100}%`, top: `${(p[1] / VH) * 100}%` });

function Stack({ hover, setHover }: { hover: string | null; setHover: (v: string | null) => void }) {
  const cur = layers.find((l) => l.id === hover);
  return (
    <>
      <svg viewBox={`0 0 ${VW} ${VH}`} preserveAspectRatio="xMidYMid meet" className="absolute inset-0 h-full w-full" role="img" aria-label="Your ERP systems on top, the Botree platform in the middle, and channels below, connected by two-way sync">
        <Floor cols={30} rows={30} from={[-6, -6]} u={u} o={o} seed={9} density={0.04} />
        {layers.map((l, i) => {
          const on = hover === l.id;
          return (
            <g key={l.id} onMouseEnter={() => setHover(l.id)} onMouseLeave={() => setHover(null)} onClick={() => setHover(on ? null : l.id)}
              style={{ cursor: "pointer", transform: on ? "translateY(-10px)" : "none", transition: "transform .35s cubic-bezier(.22,1,.36,1)" }}>
              {i > 0 && [0.9, 2.1, 3.3].map((k) => <IsoBox key={k} x={slab.x + slab.w - 0.5} y={slab.y + k} z={layers[i - 1].z + slab.h} w={0.14} d={0.14} h={l.z - layers[i - 1].z - slab.h} u={u} o={o} p={palettes.magenta} strokeWidth={0} />)}
              <IsoBox {...slab} z={l.z} u={u} o={o} p={on ? { ...l.p, top: l.hot.top } : l.p} />
            </g>
          );
        })}
        <g style={{ opacity: hover === "systems" ? 1 : 0, transform: hover === "systems" ? "translateY(-10px)" : "translateY(0)", transition: "opacity .3s, transform .35s cubic-bezier(.22,1,.36,1)" }}>
          {tags.map((g) => {
            const a = isoPt(g.x, g.y, TOP, u, o), b = isoPt(g.x, g.y, TOP + g.stem, u, o);
            return (
              <g key={g.t}>
                <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="#7e00cc" strokeWidth="1.5" strokeDasharray="3 3" />
                <ellipse cx={a[0]} cy={a[1]} rx="5" ry="3" fill="#7e00cc" />
              </g>
            );
          })}
        </g>
      </svg>

      {tags.map((g, i) => {
        const show = hover === "systems";
        return (
          <span key={g.t} aria-hidden={!show}
            style={{ ...pct(isoPt(g.x, g.y, TOP + g.stem, u, o)), opacity: show ? 1 : 0, transform: `translate(-50%, ${show ? "calc(-100% - 10px)" : "calc(-100% + 4px)"})`, transitionDelay: show ? `${i * 40}ms` : "0ms" }}
            className="pointer-events-none absolute hidden whitespace-nowrap rounded-[10px] bg-paper px-3 py-1.5 text-[13px] font-medium shadow-[0_8px_20px_-10px_rgba(11,7,18,.35)] ring-1 ring-line transition-[opacity,transform] duration-300 sm:block">
            {g.t}
          </span>
        );
      })}

      {/* Layer name pinned to the left corner of each slab */}
      {layers.map((l) => {
        const a = isoPt(slab.x, slab.y + slab.d, l.z + slab.h / 2, u, o);
        const on = hover === l.id;
        return (
          <button key={l.id} type="button" onMouseEnter={() => setHover(l.id)} onMouseLeave={() => setHover(null)} onClick={() => setHover(on ? null : l.id)} style={pct(a)}
            className={`absolute hidden -translate-x-[calc(100%+14px)] -translate-y-1/2 whitespace-nowrap rounded-full px-3 py-1 text-[12.5px] font-medium transition-colors sm:block ${on ? "bg-violet text-white" : "bg-paper text-ink ring-1 ring-line"}`}>
            {l.k}
          </button>
        );
      })}

      <div className="absolute bottom-3 left-3 hidden max-w-[290px] sm:block" aria-live="polite">
        <p className="rounded-[14px] bg-paper/95 px-3.5 py-2.5 text-left shadow-[0_8px_24px_-14px_rgba(11,7,18,.35)] ring-1 ring-line backdrop-blur">
          {cur
            ? <><Mono className="text-violet">{cur.k}</Mono><span className="mt-0.5 block text-[13.5px]">{cur.t}</span></>
            : <Mono className="text-muted">Hover a layer to see how it connects</Mono>}
        </p>
      </div>
    </>
  );
}

export function Enterprise() {
  const [hover, setHover] = useState<string | null>(null);
  return (
    <Frame id="enterprise" className="py-12 sm:py-14">
      <Container className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-x-14 lg:gap-y-10">
        <div className="flex flex-col">
          <Tag>Enterprise readiness</Tag>
          <H2 className="mt-4">{enterprise.headline}</H2>
          <p className="mt-5 max-w-[480px] text-[16px] leading-[1.5] text-muted">{enterprise.body}</p>

          <Mono className="mt-10 block text-muted">Integrates with</Mono>
          <ul className="mt-4 flex flex-wrap gap-2.5" onMouseLeave={() => setHover(null)}>
            {integrations.map((t) => (
              <li key={t} onMouseEnter={() => setHover("systems")}
                className={`flex h-12 cursor-default items-center rounded-[14px] px-5 text-[16px] transition-colors ${hover === "systems" ? "bg-lilac-50 text-violet ring-1 ring-lilac" : "bg-canvas"}`}>
                {t}
              </li>
            ))}
          </ul>
          <p className="mt-5 flex items-center gap-2 text-[13.5px] text-muted"><span className="h-1.5 w-1.5 rounded-full bg-violet" aria-hidden />Two-way sync, on a cloud-native platform</p>
        </div>
        <div className="relative h-[260px] overflow-hidden rounded-[22px] bg-paper ring-1 ring-inset ring-line sm:h-[400px] lg:h-auto lg:min-h-[420px]">
          <div className="absolute inset-0 flex items-center justify-center p-2"><div className="relative aspect-[880/560] max-h-full w-full"><Stack hover={hover} setHover={setHover} /></div></div>
          <p className="absolute left-4 top-4 rounded-full bg-paper/90 px-3 py-1 font-mono text-[10.5px] uppercase tracking-[0.05em] text-muted">Two-way sync</p>
        </div>
        <ul className="-mt-6 space-y-2 sm:hidden">
          {[...layers].reverse().map((l) => (
            <li key={l.id} className="rounded-[16px] bg-canvas px-4 py-3">
              <Mono className="text-violet">{l.k}</Mono>
              <p className="mt-1 text-[14px]">{l.id === "systems" ? "SAP · Tally · Client ERPs · E-invoice · E-way bill" : l.t}</p>
            </li>
          ))}
        </ul>
        <div className="lg:col-span-2">
          <Mono className="block text-muted">Certified and attested</Mono>
          <ul className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-6">
            {enterprise.certs.map((c) => (
              <li key={c.t} className="flex flex-col items-center gap-3 rounded-[18px] bg-paper px-3 py-5 text-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/certs/${c.img}.png`} alt="" className="h-[68px] w-full max-w-[92px] object-contain" loading="lazy" />
                <span className="text-[14px] leading-tight">{c.t}</span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </Frame>
  );
}
