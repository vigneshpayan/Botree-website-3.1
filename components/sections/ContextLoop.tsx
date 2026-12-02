import { ai } from "@/content/site";
import { Frame, Container, Tag, H2, Mono } from "@/components/ui/Layout";

// Line icons for each outcome, stroked in the brand gradient.
const ICONS = [
  // more sell-out per outlet: storefront
  "M4 10h16M5 10l1.2-5h11.6L19 10M6 10v9h12v-9M10 19v-5h4v5",
  // fewer stock-outs: a full box
  "M4 8l8-4 8 4-8 4-8-4zM4 8v8l8 4 8-4V8M12 12v8",
  // faster claims and billing: receipt with a check
  "M6 3h12v18l-3-2-3 2-3-2-3 2V3zM9 11l2 2 4-4",
  // schemes that pay back: price tag
  "M3 12V4h8l10 10-8 8L3 12zM7.5 8.5h.01",
];

/** Outcome card: the four things a board watches, each as a result tile. */
function OutcomeBoard() {
  const o = ai.flow.outcome;
  return (
    <div className="border-grad border-grad-3 relative rounded-[22px] p-6 shadow-[0_18px_40px_-28px_rgba(238,35,121,.55)]">
      <Mono className="text-violet">{o.k}</Mono>
      <p className="mt-2 text-[26px] leading-tight tracking-[-0.025em]">{o.t}</p>
      <svg width="0" height="0" className="absolute" aria-hidden>
        <defs>
          <linearGradient id="outcome-icon" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ff7b3a" /><stop offset=".55" stopColor="#ee2379" /><stop offset="1" stopColor="#b32bd6" />
          </linearGradient>
        </defs>
      </svg>
      <ul className="mt-6 grid grid-cols-2 gap-2.5">
        {o.items.map((t, i) => (
          <li key={t} className="flex flex-col gap-4 rounded-[16px] bg-canvas p-4">
            <span className="grid h-10 w-10 place-items-center rounded-[12px] bg-paper shadow-[0_4px_12px_-6px_rgba(42,18,64,.3)]" aria-hidden>
              <svg width="22" height="22" viewBox="0 0 24 24"><path d={ICONS[i]} fill="none" stroke="url(#outcome-icon)" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </span>
            <span className="text-[15px] leading-snug tracking-[-0.01em]">{t.replace(/-/g, "\u2011")}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Connector() {
  return (
    <div className="grid place-items-center py-1 lg:px-1" aria-hidden>
      <svg width="56" height="24" viewBox="0 0 56 24" className="rotate-90 lg:rotate-0"><path d="M2 12h44" stroke="#7e00cc" strokeWidth="1.6" strokeLinecap="round" className="flow-dash" /><path d="M44 6l8 6-8 6" fill="none" stroke="#7e00cc" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
    </div>
  );
}

/** Context → Intelligence → Outcome. */
export function ContextLoop() {
  const f = ai.flow;
  return (
    <Frame id="how-prism-works" className="py-14 sm:py-16">
      <Container>
        <div className="grid gap-5 lg:grid-cols-[1fr_420px] lg:items-end">
          <div><Tag>How Prism works</Tag><H2 className="mt-4">Context in. Outcomes out.</H2></div>
          <p className="text-[16px] leading-[1.5] text-muted">Prism reads the transactions Botree already runs, decides what should happen next, and measures what changed.</p>
        </div>

        <div className="mt-10 grid gap-2 lg:grid-cols-[1fr_auto_1fr_auto_1fr]">
          <div className="rounded-[22px] bg-canvas p-6">
            <Mono className="text-muted">{f.context.k}</Mono>
            <p className="mt-2 text-[26px] leading-tight tracking-[-0.025em]">{f.context.t}</p>
            <ul className="mt-6 flex flex-wrap gap-2">{f.context.items.map((t) => <li key={t} className="rounded-full bg-paper px-3 py-1.5 text-[13.5px]">{t}</li>)}</ul>
          </div>
          <Connector />
          <div className="rounded-[22px] bg-violet bg-[radial-gradient(70%_60%_at_100%_100%,rgba(255,79,123,.32),transparent_70%)] p-6 text-white">
            <Mono className="text-white/70">{f.intelligence.k}</Mono>
            <p className="mt-2 flex items-center gap-3 text-[26px] leading-tight tracking-[-0.025em]">
              {/* White tile keeps the mark's purple half from blending into the violet card */}
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[12px] bg-white shadow-[0_6px_16px_-8px_rgba(11,7,18,.5)]" aria-hidden>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/prism-logo.svg" alt="" width={24} height={21} className="h-[21px] w-6" />
              </span>
              {f.intelligence.t}
            </p>
            <ol className="mt-6 space-y-2.5">
              {f.intelligence.items.map((t, i) => (
                <li key={t} className="flex items-center gap-3 rounded-[14px] bg-white/10 px-3 py-2.5 text-[14.5px]">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-[9px] bg-white text-[12px] font-medium text-violet">{i + 1}</span>{t}
                </li>
              ))}
            </ol>
          </div>
          <Connector />
          <OutcomeBoard />
        </div>
      </Container>
    </Frame>
  );
}
