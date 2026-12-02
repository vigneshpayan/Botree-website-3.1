"use client";
import { useState } from "react";
import { customers, logo } from "@/content/site";
import { Frame } from "@/components/ui/Layout";

/** All 68 customer logos, in two rows that drift in opposite directions. */
const ALL = Array.from({ length: 68 }, (_, i) => i + 1);
const nameOf = (n: number) => customers.find((c) => c.n === n)?.name;
const rows = [ALL.slice(0, 34), ALL.slice(34)];

function Row({ items, reverse }: { items: number[]; reverse?: boolean }) {
  const loop = [...items, ...items];
  return (
    <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
      <ul className={`marquee flex w-max items-center gap-6 py-2 ${reverse ? "marquee-reverse" : ""}`}>
        {loop.map((n, i) => (
          <li key={i} aria-hidden={i >= items.length} className="grid h-[64px] w-[140px] shrink-0 place-items-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={logo(n)} alt={i < items.length ? nameOf(n) ?? "Botree customer" : ""} width={200} height={100} className="h-[70%] w-auto max-w-[85%] object-contain" loading="lazy" />
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Logos() {
  // WCAG 2.2.2: anything that moves for more than 5s needs a way to pause it.
  const [paused, setPaused] = useState(false);
  return (
    <Frame id="customers-logos" label="Customers" className={`marquee-wrap py-10 sm:py-12 ${paused ? "is-paused" : ""}`}>
      <div className="relative">
        <p className="text-center t-title-lg">Trusted by leading companies</p>
        <button type="button" onClick={() => setPaused((v) => !v)} aria-pressed={paused} aria-label={paused ? "Play logo animation" : "Pause logo animation"}
          className="absolute right-5 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-canvas text-ink ring-1 ring-inset ring-line-2 transition-colors hover:bg-lilac-50 hover:text-violet motion-reduce:hidden sm:right-8 lg:right-10">
          <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden>
            {paused ? <path d="M3.5 2v8l6.5-4z" fill="currentColor" /> : <path d="M3.5 2v8M8.5 2v8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />}
          </svg>
        </button>
      </div>
      <div className="mt-7 space-y-3">
        {rows.map((r, i) => <Row key={i} items={r} reverse={i === 1} />)}
      </div>
    </Frame>
  );
}
