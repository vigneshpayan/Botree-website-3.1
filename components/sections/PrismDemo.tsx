"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { prism } from "@/content/site";
import { Frame, Container, Tag, H2, Mono, StatusBadge } from "@/components/ui/Layout";
import { Button } from "@/components/ui/Button";
import { track } from "@/lib/analytics";
import { useReduced } from "@/lib/use-reduced";

const towns = [{ t: "Chennai", v: 92 }, { t: "Coimbatore", v: 84 }, { t: "Madurai", v: 61 }, { t: "Trichy", v: 77 }, { t: "Salem", v: 70 }, { t: "Tirunelveli", v: 66 }];
const thinking = ["Reading secondary sales", "Checking distributor stock", "Matching beats and outlets", "Preparing next actions"];
const GREETING = "Hi, I'm Prism. Ask me anything about your distributors, beats, outlets or schemes.";
const FALLBACK = "This preview answers three sample questions. Book a personalised demo to ask Prism about your own distributors, beats and schemes.";

/** Prism's avatar: the Botree Prism mark. */
function Avatar() {
  return (
    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-[10px] bg-paper shadow-[0_4px_12px_-6px_rgba(102,4,160,.5)] ring-1 ring-lilac-100" aria-hidden>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/prism-logo.svg" alt="" width={18} height={16} className="h-4 w-[18px]" />
    </span>
  );
}

/** Counts the number inside a KPI string ("₹4.2 Cr", "68%") up from zero once visible. */
function CountUp({ value, start }: { value: string; start: boolean }) {
  const reduced = useReduced();
  const m = value.match(/[\d.]+/);
  const target = m ? parseFloat(m[0]) : 0;
  const dec = m && m[0].includes(".") ? m[0].split(".")[1].length : 0;
  const [v, setV] = useState(0);
  const has = !!m;
  // Depend on primitives only: `m` is a new array every render.
  useEffect(() => {
    if (!start || !has) return;
    if (reduced) { setV(target); return; }
    let raf = 0; const t0 = performance.now();
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / 1100), e = 1 - Math.pow(1 - k, 3);
      setV(target * e);
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, reduced, target, has]);
  if (!m) return <>{value}</>;
  return <>{value.replace(m[0], (start ? v : 0).toFixed(dec))}</>;
}

type Msg = { id: number; role: "user"; text: string } | { id: number; role: "prism"; qi: number | null };

function match(text: string): number | null {
  const t = text.toLowerCase();
  if (t.includes("madurai") || t.includes("secondary")) return 0;
  if (t.includes("beat") || t.includes("outlet")) return 1;
  if (t.includes("festive") || t.includes("scheme")) return 2;
  return null;
}

function Greeting({ start, onDone }: { start: boolean; onDone: () => void }) {
  const reduced = useReduced();
  const [n, setN] = useState(0);
  const done = reduced || n >= GREETING.length;
  useEffect(() => {
    if (!start || reduced) return;
    const id = setInterval(() => setN((x) => (x >= GREETING.length ? x : x + 1)), 26);
    return () => clearInterval(id);
  }, [start, reduced]);
  const fired = useRef(false);
  useEffect(() => { if (done && start && !fired.current) { fired.current = true; onDone(); } }, [done, start, onDone]);
  if (!start && !reduced) return null;
  return (
    <div className="flex items-start gap-2.5">
      <Avatar />
      <div className="rounded-[16px] rounded-tl-[6px] bg-paper p-3.5 text-[14.5px] shadow-[0_1px_0_rgba(11,7,18,.04)] ring-1 ring-line" aria-label={GREETING}>
        {reduced ? GREETING : GREETING.slice(0, n)}
        {!done && <span className="caret ml-0.5 inline-block h-3.5 w-[6px] translate-y-0.5 rounded-sm bg-violet" />}
      </div>
    </div>
  );
}

function Answer({ qi, onTick, onDone }: { qi: number | null; onTick: () => void; onDone: () => void }) {
  const reduced = useReduced();
  const q = qi === null ? null : prism.questions[qi];
  const words = (q ? q.summary : FALLBACK).split(" ");
  const [n, setN] = useState(reduced ? words.length : 0);
  const done = n >= words.length;
  useEffect(() => {
    if (reduced) return;
    const id = setInterval(() => setN((x) => Math.min(words.length, x + 1)), 38);
    return () => clearInterval(id);
  }, [reduced, words.length]);
  const fired = useRef(false);
  useEffect(() => { onTick(); }, [n, onTick]);
  useEffect(() => {
    if (!done || fired.current) return;
    fired.current = true;
    setTimeout(onDone, 500);
  }, [done, onDone]);
  const [approved, setApproved] = useState<string[]>([]);
  const approve = (a: string) => { setApproved((x) => (x.includes(a) ? x : [...x, a])); track("prism_interaction", { action: "approve", item: a }); };
  const appear = (d: number) => (reduced ? {} : { initial: { opacity: 0, y: 6 }, animate: { opacity: 1, y: 0 }, transition: { delay: d, duration: 0.3 } });
  return (
    <div className="max-w-[92%] rounded-[16px] rounded-tl-[6px] bg-paper p-3.5 shadow-[0_1px_0_rgba(11,7,18,.04)] ring-1 ring-line">
      <p className="text-[14.5px] leading-[1.5]">{words.slice(0, n).join(" ")}{!done && <span className="caret ml-0.5 inline-block h-3.5 w-[6px] translate-y-0.5 rounded-sm bg-violet" />}</p>
      {done && q && (
        <div className="mt-3 space-y-2.5">
          <motion.div {...appear(0)}>
            <Mono className="text-muted">Evidence</Mono>
            <ul className="mt-1 space-y-0.5">{q.evidence.map((e) => <li key={e} className="flex gap-2 text-[13px] text-muted"><span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-lilac" />{e}</li>)}</ul>
          </motion.div>
          <motion.div {...appear(0.12)} className="rounded-[12px] bg-lilac-50 p-2.5">
            <Mono className="text-violet">Ready for review</Mono>
            <ul className="mt-1.5 space-y-1">{q.actions.map((a) => {
              const ok = approved.includes(a);
              return (
                <li key={a} className="flex items-center justify-between gap-2 text-[13px]">
                  <span className={ok ? "text-muted line-through decoration-lilac" : ""}>{a}</span>
                  <button type="button" onClick={() => approve(a)} disabled={ok}
                    className={`inline-flex shrink-0 items-center gap-1 rounded-[8px] px-2 py-0.5 text-[11px] transition-[background-color,transform] duration-200 active:scale-95 ${ok ? "bg-lilac-100 text-violet" : "bg-violet text-white hover:bg-purple"}`}>
                    {ok ? <><svg width="10" height="10" viewBox="0 0 10 10" aria-hidden><path d="M2 5.2 4.2 7.4 8 3" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>Approved</> : "Approve"}
                  </button>
                </li>
              );
            })}</ul>
          </motion.div>
          <motion.p {...appear(0.24)} className="text-[13px]"><Mono className="text-muted">Impact · </Mono>{q.impact}</motion.p>
        </div>
      )}
      {done && !q && <a href="#demo" className="mt-2 inline-block text-[13px] text-violet underline underline-offset-2">Book a personalised demo →</a>}
    </div>
  );
}

export function PrismDemo() {
  const reduced = useReduced();
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [draft, setDraft] = useState("");
  const [phase, setPhase] = useState<"idle" | "typing" | "thinking" | "answering">("idle");
  const [step, setStep] = useState(0);
  const [focus, setFocus] = useState<number | null>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const idc = useRef(0);
  const chatRef = useRef<HTMLDivElement>(null);
  const inView = useInView(chatRef, { once: true, margin: "-120px" });
  const [greeted, setGreeted] = useState(false);
  const busy = phase !== "idle" || !greeted;
  const dashRef = useRef<HTMLDivElement>(null);
  const dashIn = useInView(dashRef, { once: true, margin: "-80px" });
  const [touched, setTouched] = useState(false);
  const reset = () => { if (phase !== "idle") return; setMsgs([]); setFocus(null); setDraft(""); };

  const later = (fn: () => void, ms: number) => { timers.current.push(setTimeout(fn, ms)); };
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const toBottom = () => { const el = scroller.current; if (el) el.scrollTop = el.scrollHeight; };
  useEffect(toBottom, [msgs, phase]);

  useEffect(() => {
    if (phase !== "thinking") return;
    const id = setInterval(() => setStep((s) => (s + 1) % thinking.length), 420);
    return () => clearInterval(id);
  }, [phase]);

  const send = (text: string) => {
    setTouched(true);
    const qi = match(text);
    track("prism_interaction", { question: text, matched: qi });
    setMsgs((m) => [...m, { id: idc.current++, role: "user", text }]);
    setDraft("");
    setStep(0);
    setPhase("thinking");
    later(() => { setMsgs((m) => [...m, { id: idc.current++, role: "prism", qi }]); setFocus(qi); setPhase("answering"); }, reduced ? 200 : 1700);
  };

  const ask = (i: number) => {
    if (busy) return;
    const text = prism.questions[i].q;
    if (reduced) { send(text); return; }
    setPhase("typing");
    let k = 0;
    const id = setInterval(() => {
      k++;
      setDraft(text.slice(0, k));
      if (k >= text.length) { clearInterval(id); later(() => send(text), 280); }
    }, 24);
    timers.current.push(id as unknown as ReturnType<typeof setTimeout>);
  };

  const onSubmit = (e: React.FormEvent) => { e.preventDefault(); if (!busy && draft.trim()) send(draft.trim()); };

  return (
    <Frame id="prism" dark className="mesh-edge-dark py-14 sm:py-20">
      <Container className="relative">
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-12">
          <div><Tag dark>Botree Prism</Tag><H2 className="mt-4 max-w-[820px]">{prism.headline}</H2></div>
          <div className="lg:max-w-[540px]">
            <p className="text-[15.5px] leading-[1.5] text-muted-dark">{prism.body}</p>
            <div className="mt-5 flex flex-wrap gap-2.5 lg:flex-nowrap">
              <Button location="prism" variant="light" href="#platform" event="product_explore">{prism.primary}</Button>
              <Button location="prism" variant="violet">{prism.secondary}</Button>
            </div>
          </div>
        </div>

        <div className="mt-10 overflow-hidden rounded-[22px] bg-paper text-ink shadow-[0_40px_80px_-40px_rgba(126,0,204,.6)]">
          <div className="flex items-center justify-between border-b border-line px-4 py-3">
            <div className="flex items-center gap-3">
              <span className="flex gap-1.5" aria-hidden>{[0, 1, 2].map((i) => <i key={i} className="h-2.5 w-2.5 rounded-full bg-line" />)}</span>
              <span className="text-[14px] font-medium">Botree Prism</span>
              <Mono className="hidden text-muted sm:inline">South region · Last 30 days</Mono>
            </div>
            <StatusBadge status="illustrative" />
          </div>
          <div className="grid lg:grid-cols-[1fr_480px]">
            <div ref={dashRef} className="hidden border-r border-line p-4 md:block">
              <div className="grid grid-cols-3 gap-2.5">
                {prism.kpis.map((k, i) => (
                  <div key={k.label} className={`group rounded-[16px] p-4 transition-[background-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-16px_rgba(42,18,64,.45)] ${(focus === 0 && i === 0) || (focus === 1 && i === 1) || (focus === 2 && i === 0) ? "bg-lilac-100 ring-1 ring-inset ring-lilac" : "bg-canvas hover:bg-lilac-50"}`}>
                    <Mono className="text-muted">{k.label}</Mono>
                    <p className="mt-2 text-[26px] leading-none tracking-[-0.03em] tabular-nums"><CountUp value={k.value} start={dashIn} /></p>
                    <span className={`mt-2 inline-block rounded-full px-2 py-0.5 font-mono text-[11px] ${k.delta.startsWith("-") ? "bg-pink-100 text-[#8f0a4c]" : "bg-lilac-100 text-purple"}`}>{k.delta}</span>
                  </div>
                ))}
              </div>
              <div className="mt-2.5 rounded-[16px] bg-canvas p-4">
                <Mono className="text-muted">Secondary sales index by town</Mono>
                <div className="mt-3.5 space-y-2">
                  {towns.map((t, i) => {
                    const hot = t.t === "Madurai" && focus === 0;
                    const askable = t.t === "Madurai";
                    return (
                      <button key={t.t} type="button" onClick={() => askable && ask(0)} disabled={askable ? busy : true} tabIndex={askable ? 0 : -1}
                        className={`group/row -mx-2 grid w-[calc(100%+16px)] grid-cols-[90px_1fr_30px] items-center gap-3 rounded-[10px] px-2 py-1 text-left text-[13px] transition-colors hover:bg-paper ${askable ? "cursor-pointer" : "cursor-default"}`}>
                        <span className={`flex items-center gap-1.5 transition-colors ${hot ? "font-medium text-ink" : "text-muted group-hover/row:text-ink"}`}>
                          {t.t}{askable && !hot && <span className="h-1.5 w-1.5 rounded-full bg-magenta" aria-hidden />}
                        </span>
                        <span className="h-2.5 overflow-hidden rounded-full bg-paper group-hover/row:bg-canvas">
                          <motion.span className={`block h-full rounded-full transition-colors ${hot ? "bg-magenta" : "bg-lilac group-hover/row:bg-violet"}`} initial={{ width: 0 }} animate={{ width: dashIn ? `${t.v}%` : 0 }} transition={reduced ? { duration: 0 } : { duration: 0.9, delay: 0.15 + i * 0.07, ease: [0.22, 1, 0.36, 1] }} />
                        </span>
                        <span className="text-right font-mono text-[11.5px] text-muted group-hover/row:text-ink">
                          {askable ? <><span className="group-hover/row:hidden">{t.v}</span><span className="hidden text-violet group-hover/row:inline">Ask</span></> : t.v}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
              <div className="mt-2.5 rounded-[16px] bg-canvas p-4">
                <Mono className="text-muted">Distributor stock alerts</Mono>
                <ul className="mt-1.5 divide-y divide-line text-[13px]">
                  {[{ d: "Madurai Central Distributors", s: "Fast lines · under 3 days", hot: true }, { d: "Trichy Agencies", s: "Detergent 1kg · low", hot: false }, { d: "Salem Traders", s: "Tea 250g · low", hot: false }].map((r) => (
                    <li key={r.d} className="group/al flex items-center justify-between gap-3 py-2 transition-colors">
                      <span className="flex items-center gap-2">
                        {r.hot && <span className="relative flex h-2 w-2" aria-hidden><span className="absolute inset-0 animate-ping rounded-full bg-magenta/60 motion-reduce:hidden" /><span className="relative h-2 w-2 rounded-full bg-magenta" /></span>}
                        {r.hot ? <button type="button" onClick={() => ask(0)} disabled={busy} className="underline decoration-line-2 underline-offset-4 transition-colors hover:text-violet hover:decoration-violet disabled:no-underline">{r.d}</button> : r.d}
                      </span>
                      <span className={`shrink-0 rounded-full px-2 py-0.5 font-mono text-[10.5px] transition-colors duration-500 ${r.hot && focus === 0 ? "bg-magenta text-white" : "bg-paper text-muted"}`}>{r.s}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Chat fills the dashboard's height on desktop without growing past it */}
            <div className="relative h-[560px] lg:h-auto">
            <div ref={chatRef} className="flex h-full flex-col bg-gradient-to-b from-lilac-50 to-paper lg:absolute lg:inset-0">
              <div className="flex items-center justify-between border-b border-line/70 px-4 py-2.5">
                <div className="flex items-center gap-2.5">
                  <Avatar />
                  <div>
                    <p className="text-[14px] font-medium leading-tight">Ask Prism</p>
                    <p className="flex items-center gap-1.5 text-[11.5px] text-muted"><span className="relative flex h-1.5 w-1.5" aria-hidden><span className="absolute inset-0 animate-ping rounded-full bg-violet/50 motion-reduce:hidden" /><span className="relative h-1.5 w-1.5 rounded-full bg-violet" /></span>Live on your sales data</p>
                  </div>
                </div>
                <button type="button" onClick={reset} disabled={phase !== "idle" || msgs.length === 0}
                  className="rounded-full px-2.5 py-1 text-[12px] text-muted ring-1 ring-line transition-colors hover:bg-paper hover:text-ink disabled:opacity-0">New chat</button>
              </div>
              <div ref={scroller} className="min-h-0 flex-1 space-y-3 overflow-y-auto scroll-smooth p-4" aria-live="polite">
                <Greeting start={inView} onDone={() => setGreeted(true)} />
                {msgs.map((m) => m.role === "user" ? (
                  <motion.div key={m.id} initial={reduced ? false : { opacity: 0, y: 8, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} className="ml-auto w-fit max-w-[85%] rounded-[16px] rounded-tr-[6px] bg-violet px-3.5 py-2.5 text-[14px] text-white shadow-[0_8px_18px_-10px_rgba(126,0,204,.7)]">{m.text}</motion.div>
                ) : (
                  <div key={m.id} className="flex items-start gap-2.5">
                    <Avatar />
                    <Answer qi={m.qi} onTick={toBottom} onDone={() => setPhase("idle")} />
                  </div>
                ))}
                {phase === "thinking" && (
                  <div className="flex items-start gap-2.5">
                    <Avatar />
                    <div className="rounded-[16px] rounded-tl-[6px] bg-paper px-3.5 py-3 ring-1 ring-line">
                      <span className="flex items-center gap-1" aria-hidden>{[0, 1, 2].map((i) => <i key={i} className="think-dot h-1.5 w-1.5 rounded-full bg-violet" style={{ animationDelay: `${i * 0.15}s` }} />)}</span>
                      <Mono className="mt-1.5 block text-muted">{thinking[step]}…</Mono>
                    </div>
                  </div>
                )}
              </div>
              <div className="border-t border-line/70 bg-paper p-3">
                <Mono className={`mb-1.5 block text-muted transition-opacity duration-500 ${greeted ? "opacity-100" : "opacity-0"}`}>Try asking</Mono>
                <div className={`mb-2.5 flex flex-wrap gap-1.5 transition-opacity duration-500 ${greeted ? "opacity-100" : "opacity-0"}`}>
                  {prism.questions.map((q, i) => (
                    <button key={q.q} onClick={() => ask(i)} disabled={busy}
                      className="group/chip inline-flex items-center gap-1.5 rounded-full bg-paper px-3 py-1.5 text-left text-[12.5px] ring-1 ring-inset ring-lilac-100 transition-[background-color,color,box-shadow,transform] duration-200 hover:bg-violet hover:text-white hover:ring-violet active:scale-[0.97] disabled:opacity-50 disabled:hover:bg-paper disabled:hover:text-ink">
                      {q.q}<span className="-mr-0.5 w-0 overflow-hidden transition-[width] duration-200 group-hover/chip:w-3" aria-hidden>→</span>
                    </button>
                  ))}
                </div>
                <form onSubmit={onSubmit} className={`flex items-center gap-2 rounded-[14px] bg-paper p-1.5 pl-3.5 transition-shadow duration-300 ${phase === "typing" ? "ring-2 ring-violet" : "ring-1 ring-lilac focus-within:ring-2 focus-within:ring-violet focus-within:shadow-[0_0_0_6px_rgba(126,0,204,.08)]"} ${greeted && !touched && !draft && phase === "idle" ? "prism-nudge" : ""}`}>
                  <label htmlFor="prism-q" className="sr-only">Ask Prism</label>
                  <input id="prism-q" value={draft} onChange={(e) => setDraft(e.target.value)} readOnly={phase === "typing"} placeholder={greeted ? "Ask Prism in plain English…" : ""} className="h-10 flex-1 bg-transparent text-[15px] outline-none placeholder:text-muted" autoComplete="off" />
                  <kbd className="hidden rounded-[6px] px-1.5 py-0.5 font-mono text-[10.5px] text-muted ring-1 ring-line sm:block" aria-hidden>Enter</kbd>
                  <button type="submit" disabled={busy || !draft.trim()} aria-label="Send" className="grid h-10 w-10 place-items-center rounded-[10px] bg-violet text-white transition-[opacity,transform] duration-200 hover:bg-purple active:scale-90 disabled:opacity-40">
                    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden><path d="M7 12V2M3 6l4-4 4 4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </button>
                </form>
              </div>
            </div>
            </div>
          </div>
        </div>
        <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.04em] text-muted-dark">Interface and data are illustrative. The production experience will use approved Botree Prism UI.</p>
      </Container>
    </Frame>
  );
}
