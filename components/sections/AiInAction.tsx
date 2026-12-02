"use client";
import { useState } from "react";
import { ai } from "@/content/site";
import { Frame, Container, Tag, H2, Mono } from "@/components/ui/Layout";
import { Floor, IsoBox, IsoLabel, palettes, type Pt } from "@/components/viz/Iso";

const u = 48;
const o: Pt = [700, -208];
const steps = [0, 1, 2, 3].map((i) => ({ x: 4.9 + 2.6 * i, y: 13.1 - 2.6 * i, w: 2.2, d: 1.4, h: 0.9 + i }));

export function AiInAction() {
  const [active, setActive] = useState(3);
  return (
    <Frame id="ai" className="py-12 lg:py-10">
      <Container>
        <div className="grid gap-5 lg:grid-cols-[1fr_420px] lg:items-end">
          <div><Tag>AI in action</Tag><H2 className="mt-4">{ai.headline}</H2></div>
          <div>
            <p className="text-[20px] leading-snug tracking-[-0.02em]">{ai.sub}</p>
            <p className="mt-2 text-[15px] leading-[1.5] text-muted">{ai.body}</p>
          </div>
        </div>

        <div className="mt-8 overflow-hidden rounded-[22px] bg-canvas">
          <div className="relative h-[220px] sm:h-[300px]">
            <svg viewBox="0 0 1400 340" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
              <Floor cols={44} rows={44} from={[-12, -12]} u={u} o={o} seed={21} density={0.04} stroke="#e8e3dc" />
              {steps.map((s, i) => {
                const on = i <= active;
                const p = i === active ? palettes.violet : on ? palettes.purple : palettes.paper;
                return (
                  <g key={i} onMouseEnter={() => setActive(i)} className="cursor-pointer">
                    <IsoBox {...s} u={u} o={o} p={p}>
                      <IsoLabel box={s} face="top" u={u} o={o} pad={0.22} lines={[{ text: ai.ladder[i].n, size: 0.55, fill: on ? "#3d0066" : "#77727f", weight: 500 }]} />
                      <IsoLabel box={s} face="left" u={u} o={o} lines={[{ text: ai.ladder[i].t.toUpperCase(), size: 0.24, mono: true, fill: on ? "#ffffff" : "#6b6672" }]} />
                    </IsoBox>
                  </g>
                );
              })}
            </svg>
          </div>
          <ol className="grid gap-2 p-2 sm:grid-cols-2 lg:grid-cols-4">
            {ai.ladder.map((l, i) => (
              <li key={l.n}>
                <button onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} onClick={() => setActive(i)} aria-pressed={i === active}
                  className={`flex h-full w-full flex-col items-start rounded-[16px] p-4 text-left transition-colors ${i === active ? "bg-ink text-white" : "bg-paper hover:bg-lilac-50"}`}>
                  <Mono className={i === active ? "text-lilac" : "text-muted"}>{l.n} · {l.q}</Mono>
                  <p className="mt-2 text-[20px] tracking-[-0.02em]">{l.t}</p>
                  <p className={`mt-1 text-[13.5px] leading-[1.45] ${i === active ? "text-white/70" : "text-muted"}`}>{l.b}</p>
                </button>
              </li>
            ))}
          </ol>
        </div>

      </Container>
    </Frame>
  );
}
