"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { stories, logo } from "@/content/site";
import { Frame, Container, Tag, H2, Mono } from "@/components/ui/Layout";
import { Button } from "@/components/ui/Button";
import { track } from "@/lib/analytics";
import { useReduced } from "@/lib/use-reduced";

function Brand({ s, className = "" }: { s: (typeof stories)[number]; className?: string }) {
  return s.logo
    // eslint-disable-next-line @next/next/no-img-element
    ? <img src={logo(s.logo)} alt={s.customer} width={200} height={100} className={`w-auto object-contain mix-blend-multiply ${className}`} />
    : <span className="t-body font-medium">{s.customer}</span>;
}

export function CustomerProof() {
  const [i, setI] = useState(0);
  const reduced = useReduced();
  const s = stories[i];
  const onKey = (e: React.KeyboardEvent, k: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const n = stories.length, next = (k + (e.key === "ArrowRight" ? 1 : n - 1)) % n;
    pick(next); document.getElementById(`story-${next}`)?.focus();
  };
  const pick = (k: number) => { setI(k); track("case_study_click", { location: "proof-select", customer: stories[k].customer }); };
  return (
    <Frame id="customers" className="py-14 sm:py-16">
      <Container>
        <div className="grid gap-5 lg:grid-cols-[1fr_auto] lg:items-end">
          <div><Tag>Customer proof</Tag><H2 className="mt-4">Growth is better when you can prove it.</H2></div>
          <p className="max-w-[360px] t-lead text-muted">Join the lead of 70+ blue-chip companies. Simplifying RTM, amplifying growth.</p>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={i} initial={reduced ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={reduced ? undefined : { opacity: 0 }} transition={{ duration: 0.28 }}
            className="mt-10 grid gap-3 lg:grid-cols-[400px_1fr]" role="tabpanel" id="story-panel" aria-labelledby={`story-${i}`}>
            <div className="relative overflow-hidden rounded-[22px] bg-lilac-50">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={s.photo} alt={s.photoIsLogo ? `${s.customer} logo` : s.person} width={380} height={360} className="aspect-[380/360] h-full w-full object-cover" />
            </div>
            <div className="flex flex-col rounded-[22px] bg-paper p-6 ring-1 ring-inset ring-line sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="grid h-14 min-w-[120px] place-items-center rounded-[14px] bg-paper px-4 ring-1 ring-inset ring-line"><Brand s={s} className="h-10" /></span>
                <Mono className="rounded-full bg-lilac-100 px-3 py-1.5 text-violet">{s.title}</Mono>
              </div>
              <blockquote className="mt-7 t-title-lg">“{s.quote}”</blockquote>
              <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-8">
                <p className="text-[15px]">{s.person}<span className="block t-caption text-muted">{s.role}</span></p>
                <div className="flex flex-wrap gap-2.5">
                  <Button href="#customers" variant="secondary" event="case_study_click" location={`case-${i}`}>Read case study</Button>
                  <Button location={`case-${i}`}>Discuss a similar challenge</Button>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        <div role="tablist" aria-label="Customer stories" className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {stories.map((x, k) => {
            const on = k === i;
            return (
                <button key={x.title} id={`story-${k}`} role="tab" aria-selected={on} aria-controls="story-panel" tabIndex={on ? 0 : -1} aria-label={`${x.customer}: ${x.title}`} onClick={() => pick(k)} onKeyDown={(e) => onKey(e, k)}
                  className={`grid h-[88px] w-full place-items-center rounded-[18px] px-4 transition-[background-color,box-shadow,opacity] ${on ? "border-grad opacity-100 shadow-[0_10px_24px_-18px_rgba(247,37,133,.6)]" : "border border-transparent bg-canvas opacity-70 hover:bg-lilac-50 hover:opacity-100"}`}>
                  <Brand s={x} className="h-11" />
                </button>
            );
          })}
        </div>
      </Container>
    </Frame>
  );
}
