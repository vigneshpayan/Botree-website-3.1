"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { modules, type PrismModule } from "@/content/site";
import { Frame, Container, Tag, H2, Mono, Check } from "@/components/ui/Layout";
import { track } from "@/lib/analytics";
import { useReduced } from "@/lib/use-reduced";

// Cards keep one width: four across for a full tab, three-up columns otherwise.
const cols = (n: number) => (n >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3");

/** Same surface as the Outcome card in "How Prism works": lilac card, white inner panel. */
function ModuleCard({ m }: { m: PrismModule }) {
  return (
    <article className="flex h-full flex-col rounded-[22px] bg-lilac-50 p-6">
      <div className="flex items-center justify-between gap-3">
        <Mono className="text-violet">{m.for}</Mono>
        <span className={`shrink-0 rounded-full px-2.5 py-1 text-[12px] font-medium ${m.kind === "Agentic" ? "bg-violet text-white" : "bg-paper text-violet ring-1 ring-inset ring-lilac"}`}>{m.kind}</span>
      </div>
      <h3 className="mt-3 text-[24px] leading-tight tracking-[-0.025em]">{m.name}</h3>
      <p className="mt-2.5 text-[15px] leading-[1.5] text-muted">{m.body}</p>
      <div className="mt-auto pt-6">
        <div className="rounded-[14px] bg-paper px-4 py-3.5">
          {m.stat ? (
            <p className="flex items-center gap-3"><span className="text-[30px] leading-none tracking-[-0.03em] text-violet">{m.stat}</span><span className="text-[14px] leading-snug text-muted">{m.outcome}</span></p>
          ) : (
            <p className="flex gap-2.5 text-[14.5px] leading-snug"><Check className="mt-[3px]! text-violet" />{m.outcome}</p>
          )}
        </div>
      </div>
    </article>
  );
}

export function PrismModules() {
  const reduced = useReduced();
  const [active, setActive] = useState(modules.jobs[0].id);
  const job = modules.jobs.find((j) => j.id === active)!;
  const pick = (id: string) => { setActive(id); track("product_explore", { job: id }); };
  const onKey = (e: React.KeyboardEvent, i: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const n = modules.jobs.length;
    const next = modules.jobs[(i + (e.key === "ArrowRight" ? 1 : n - 1)) % n];
    pick(next.id); document.getElementById(`job-${next.id}`)?.focus();
  };

  return (
    <Frame id="platform" className="py-14 sm:py-16">
      <Container>
        <div className="grid gap-5 lg:grid-cols-[1fr_380px] lg:items-end">
          <div><Tag>{modules.tag}</Tag><H2 className="mt-4 max-w-[860px]">{modules.headline}</H2></div>
          <p className="text-[16px] leading-[1.5] text-muted">{modules.body}</p>
        </div>

        <div role="tablist" aria-label="Jobs to be done" className="mt-8 inline-flex max-w-full gap-1 overflow-x-auto rounded-full bg-canvas p-1 ring-1 ring-inset ring-line">
          {modules.jobs.map((j, i) => {
            const on = j.id === active;
            return (
              <button key={j.id} id={`job-${j.id}`} role="tab" aria-selected={on} aria-controls="job-panel" tabIndex={on ? 0 : -1} onClick={() => pick(j.id)} onKeyDown={(e) => onKey(e, i)}
                className={`relative shrink-0 rounded-full px-5 py-2.5 text-[15px] font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet/60 ${on ? "text-white" : "text-muted hover:text-ink"}`}>
                {on && <motion.span layoutId="job-tab-pill" className="absolute inset-0 rounded-full bg-violet shadow-[0_6px_16px_-8px_rgba(126,0,204,.6)]" transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 500, damping: 40 }} aria-hidden />}
                <span className="relative">{j.label}</span>
              </button>
            );
          })}
        </div>

        <div id="job-panel" role="tabpanel" aria-labelledby={`job-${active}`} className="mt-4">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={active} initial={reduced ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={reduced ? undefined : { opacity: 0 }} transition={{ duration: 0.22 }}>
              <div className={`grid gap-3 sm:grid-cols-2 ${cols(job.items.length)}`}>
                {job.items.map((m) => <ModuleCard key={m.name} m={m} />)}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </Container>
    </Frame>
  );
}
