"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { problem, type StakeholderId } from "@/content/site";
import { Frame, Container, Tag, H2, Mono, Check, Cross, StatusBadge } from "@/components/ui/Layout";
import { Floor, IsoBox, IsoTier, isoPt, palettes, type Pt } from "@/components/viz/Iso";
import { track } from "@/lib/analytics";
import { useReduced } from "@/lib/use-reduced";

const u = 50;
const o: Pt = [410, -138];
const S = 2.2;
// Cropped tight around the network so it fills its card (about square, like the card itself).
const VX = 55, VY = -45, VW = 730, VH = 640;
const C: Record<StakeholderId, [number, number]> = {
  salesperson: [10.85, 5.55],
  distributor: [5.55, 10.85],
  retailer: [10.6, 10.6],
};
const order: StakeholderId[] = ["salesperson", "distributor", "retailer"];
const links: [StakeholderId, StakeholderId][] = [["distributor", "salesperson"], ["salesperson", "retailer"], ["distributor", "retailer"]];
const tierH: Record<StakeholderId, [number, number, number]> = { salesperson: [0.32, 0.45, 0.7], distributor: [0.32, 0.55, 0.85], retailer: [0.32, 0.4, 0.55] };
const pct = (p: Pt) => ({ left: `${((p[0] - VX) / VW) * 100}%`, top: `${((p[1] - VY) / VH) * 100}%` });

// Prism sits at the back of the triangle, where it can reach all three.
const HUB: [number, number] = [6.0, 6.0];
const HS = 2.0;
const HM = HS * 0.72;

function Scene({ active, onPick, connected }: { active: StakeholderId; onPick: (id: StakeholderId) => void; connected: boolean }) {
  const reduced = useReduced();
  const hub = isoPt(HUB[0], HUB[1], 0, u, o);
  const ease = "cubic-bezier(.22,1,.36,1)";
  const tier = (id: StakeholderId) => {
    const on = id === active;
    const pal: [typeof palettes.paper, typeof palettes.paper, typeof palettes.paper] = on ? [palettes.purple, palettes.violet, palettes.magenta] : [palettes.paper, palettes.lilac, palettes.lilac];
    return (
      <g key={id} onClick={() => onPick(id)} className="cursor-pointer">
        <IsoTier x={C[id][0] - S / 2} y={C[id][1] - S / 2} s={S} u={u} o={o} p={pal} h={tierH[id]} />
      </g>
    );
  };
  return (
    <>
      <svg viewBox={`${VX} ${VY} ${VW} ${VH}`} preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
        <Floor cols={30} rows={30} from={[-6, -6]} u={u} o={o} seed={3} density={0.05} />

        {/* Empty centre: fades out once Botree connects the network */}
        <ellipse cx={hub[0]} cy={hub[1]} rx="62" ry="36" fill="#fff" stroke="#cdb8ea" strokeDasharray="4 5" style={{ opacity: connected ? 0 : 1, transition: "opacity .4s" }} />

        {/* Spokes from every stakeholder into Prism (connected state only) */}
        {order.map((id, k) => {
          const A = isoPt(C[id][0], C[id][1], 0, u, o);
          const d = `M${A[0]} ${A[1]} L${hub[0]} ${hub[1]}`;
          return (
            <g key={`sp-${id}`} style={{ opacity: connected ? 1 : 0, transition: "opacity .5s .2s" }}>
              <path d={d} stroke="#b794f6" strokeWidth="1.6" strokeLinecap="round" className="flow-dash" fill="none" />
              {connected && !reduced && <circle r="3.5" fill="#f72282"><animateMotion dur="2.2s" begin={`-${k * 0.4}s`} repeatCount="indefinite" path={d} /></circle>}
            </g>
          );
        })}

        {/* Links between stakeholders: broken (✕) or connected (✓) */}
        {links.map(([a, b], k) => {
          const A = isoPt(C[a][0], C[a][1], 0, u, o), B = isoPt(C[b][0], C[b][1], 0, u, o);
          const hot = a === active || b === active;
          const m = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
          const broken = hot ? "#f72282" : "#c4b3dc";
          const stroke = connected ? "#7e00cc" : broken;
          const d = `M${A[0]} ${A[1]} L${B[0]} ${B[1]}`;
          return (
            <g key={a + b}>
              <path d={d} fill="none" strokeLinecap="round" strokeDasharray={connected ? "0" : "6 7"}
                style={{ stroke, strokeWidth: connected ? 2.5 : hot ? 2.5 : 1.5, transition: `stroke .45s ${ease}, stroke-width .45s` }} />
              {connected && !reduced && <circle r="3.5" fill="#7e00cc"><animateMotion dur="3s" begin={`-${k * 0.5}s`} repeatCount="indefinite" path={d} /></circle>}
              <circle cx={m[0]} cy={m[1]} r="11" fill={connected ? "#7e00cc" : "#fff"} style={{ stroke: connected ? "#7e00cc" : broken, transition: "fill .35s, stroke .35s" }} strokeWidth="1.5" />
              <path d={`M${m[0] - 4} ${m[1] - 4}l8 8M${m[0] + 4} ${m[1] - 4}l-8 8`} stroke={hot ? "#f72282" : "#9a8fb0"} strokeWidth="1.8" strokeLinecap="round" style={{ opacity: connected ? 0 : 1, transition: "opacity .25s" }} />
              <path d={`M${m[0] - 4.5} ${m[1] + 0.5}l3 3 6-6.5`} fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: connected ? 1 : 0, transition: "opacity .3s .15s" }} />
            </g>
          );
        })}

        {/* Botree Prism rises into the centre */}
        <g style={{ transform: connected ? "translateY(0)" : "translateY(36px)", opacity: connected ? 1 : 0, transition: `transform .7s ${ease} .1s, opacity .45s .1s` }}>
          {/* Hub: dark base, one lilac block, and the Botree Prism mark standing on top */}
          <IsoBox x={HUB[0] - HS / 2} y={HUB[1] - HS / 2} w={HS} d={HS} h={0.3} u={u} o={o} p={palettes.ink} />
          <IsoBox x={HUB[0] - HM / 2} y={HUB[1] - HM / 2} z={0.3} w={HM} d={HM} h={0.55} u={u} o={o} p={palettes.lilac} />
          {(() => {
            const [cx, cy] = isoPt(HUB[0], HUB[1], 0.85, u, o);
            const w = 54, h = (w * 112) / 128;
            return (
              <g style={{ pointerEvents: "none" }}>
                <ellipse cx={cx} cy={cy + 2} rx={w * 0.34} ry={w * 0.1} fill="rgba(61,0,102,.18)" style={{ filter: "blur(3px)" }} />
                <g>
                  <image href="/prism-logo.svg" x={cx - w / 2} y={cy - h + 4} width={w} height={h} />
                  {!reduced && <animateTransform attributeName="transform" type="translate" values="0 0; 0 -3; 0 0" dur="3.6s" repeatCount="indefinite" calcMode="spline" keySplines=".45 0 .55 1; .45 0 .55 1" />}
                </g>
              </g>
            );
          })()}
        </g>
        {tier("salesperson")}
        {tier("distributor")}
        {tier("retailer")}
      </svg>

      {order.map((id) => {
        const front = isoPt(C[id][0] + S / 2, C[id][1] + S / 2, 0, u, o);
        const st = problem.stakeholders.find((x) => x.id === id)!;
        const on = id === active;
        return (
          <button key={id} tabIndex={-1} aria-hidden onClick={() => onPick(id)}
            className={`absolute -translate-x-1/2 translate-y-2 whitespace-nowrap rounded-full px-2.5 py-1 t-caption font-medium shadow-sm transition-colors ${on ? "bg-violet text-white" : "bg-paper text-ink ring-1 ring-line"}`}
            style={pct(front)}>{st.label}</button>
        );
      })}
    </>
  );
}

export function MarketProblem() {
  const [active, setActive] = useState<StakeholderId>("distributor");
  // The section always shows the network as it runs with Botree.
  const connected = true;
  const reduced = useReduced();
  const cur = problem.stakeholders.find((s) => s.id === active)!;
  const pick = (id: StakeholderId) => { setActive(id); track("stakeholder_select", { id }); };
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const n = problem.stakeholders.length;
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = problem.stakeholders[(i + (e.key === "ArrowRight" ? 1 : n - 1)) % n];
    pick(next.id); document.getElementById(`tab-${next.id}`)?.focus();
  };

  return (
    <Frame id="problem" className="py-12 lg:py-10">
      <Container>
        <div className="grid gap-5 lg:grid-cols-[1fr_400px] lg:items-end">
          <div><Tag>The market problem</Tag><H2 className="mt-4">{problem.headline}</H2></div>
          <p className="t-lead text-muted">{problem.body}</p>
        </div>

        {/* Who: a segmented tab control; the active pill slides between options */}
        <div role="tablist" aria-label="Stakeholders" className="mt-7 inline-flex max-w-full gap-1 overflow-x-auto rounded-full bg-canvas p-1 ring-1 ring-inset ring-line">
          {problem.stakeholders.map((s, i) => {
            const on = s.id === active;
            return (
              <button key={s.id} id={`tab-${s.id}`} role="tab" aria-selected={on} aria-controls="problem-panel" tabIndex={on ? 0 : -1} onClick={() => pick(s.id)} onKeyDown={(e) => onKey(e, i)}
                className={`relative shrink-0 rounded-full px-5 py-2.5 text-[15px] font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet/60 ${on ? "text-white" : "text-muted hover:text-ink"}`}>
                {on && <motion.span layoutId="problem-tab-pill" className="absolute inset-0 rounded-full bg-violet shadow-[0_6px_16px_-8px_rgba(126,0,204,.6)]" transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 500, damping: 40 }} aria-hidden />}
                <span className="relative">{s.label}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-3 grid gap-3 lg:grid-cols-2">
          <div className="relative h-[320px] overflow-hidden rounded-[22px] bg-[#fcfaff] ring-1 ring-inset ring-line sm:h-[420px] lg:h-auto lg:min-h-[460px]">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative aspect-[730/640] max-h-full w-full"><Scene active={active} onPick={pick} connected={connected} /></div>
            </div>
          </div>
          <div id="problem-panel" role="tabpanel" aria-labelledby={`tab-${active}`} className="rounded-[22px] bg-canvas p-5 sm:p-6">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={active} className="flex h-full flex-col" initial={reduced ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={reduced ? undefined : { opacity: 0 }} transition={{ duration: 0.22 }}>
                <Mono className="text-violet">{cur.label} · {cur.decides}</Mono>
                <h3 className="mt-2 t-card-title">{cur.title}</h3>
                <div className="mt-5 flex flex-1 flex-col gap-3">
                  <div className={`flex flex-col rounded-[16px] bg-paper p-4 transition-[box-shadow,opacity] duration-500 ring-1 ring-inset ring-line ${connected ? "" : "ring-2 ring-magenta/50"}`}>
                    <Mono className="text-muted">Without Botree</Mono>
                    <ul className="mt-2.5 space-y-2">{cur.today.map((t) => <li key={t} className="flex gap-2 t-compact text-muted"><Cross className="text-magenta" />{t}</li>)}</ul>
                  </div>
                  <div className={`flex flex-col rounded-[16px] p-4 transition-[box-shadow,opacity] duration-500 ${connected ? "border-grad border-grad-2 shadow-[0_14px_30px_-20px_rgba(247,37,133,.45)]" : "bg-paper opacity-60"}`}>
                    <Mono className="text-violet">With Botree</Mono>
                    <ul className="mt-2.5 space-y-2">{cur.withBotree.map((t) => <li key={t} className="flex gap-2 t-compact"><Check className="text-violet" />{t}</li>)}</ul>
                    <div className="mt-4 grid grid-cols-2 gap-x-5 gap-y-3 border-t border-line pt-3.5">
                      {cur.stats.map((st) => <div key={st.l}><p className="grad-num w-fit pb-0.5 t-stat-sm">{st.v}</p><Mono className="mt-1.5 block text-muted">{st.l}</Mono></div>)}
                    </div>
                    <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-line pt-3.5">
                      <Mono className="text-muted">Runs on</Mono>
                      <ul className="flex flex-wrap gap-1.5">
                        {cur.runsOn.map((r) => <li key={r} className="flex items-center gap-1.5 rounded-full bg-lilac-50 px-2.5 py-1 t-caption text-ink"><span className="h-1.5 w-1.5 rounded-full bg-violet" aria-hidden />{r}</li>)}
                      </ul>
                    </div>
                  </div>
                </div>
                {cur.source === "pending" && <div className="pt-4"><StatusBadge status="pending" /></div>}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </Container>
    </Frame>
  );
}
