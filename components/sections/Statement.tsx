"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { statement, metrics } from "@/content/site";
import { Frame, Container, Mono } from "@/components/ui/Layout";
import { useReduced } from "@/lib/use-reduced";

function Word({ w, p, range, accent }: { w: string; p: MotionValue<number>; range: [number, number]; accent: boolean }) {
  const op = useTransform(p, range, [0.14, 1]);
  return <motion.span style={{ opacity: op }} className={accent ? "text-violet" : ""}>{w} </motion.span>;
}

/** Statement that fills in word by word as it scrolls through the viewport. */
export function Statement() {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduced = useReduced();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const lead = statement.lead.split(" ");
  const words = [...lead, ...statement.rest.split(" ")];
  return (
    <Frame label="Scale" className="py-20 sm:py-28">
      <Container>
        <p ref={ref} className="mx-auto max-w-[1080px] text-[28px] leading-[1.2] tracking-[-0.025em] sm:text-[38px] lg:text-[46px]">
          {reduced
            ? <>{statement.lead} <span className="text-tone2">{statement.rest}</span></>
            : words.map((w, i) => <Word key={i} w={w} p={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} accent={i >= lead.length - 2 && i < lead.length} />)}
        </p>
        <dl className="mt-16 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {metrics.map((m) => (
            <div key={m.label} className="rounded-[18px] bg-canvas px-5 py-5">
              <dd className="text-[30px] leading-none tracking-[-0.04em] sm:text-[36px]">{m.value}</dd>
              <dt className="mt-3"><Mono className="text-muted">{m.label}</Mono></dt>
            </div>
          ))}
        </dl>
      </Container>
    </Frame>
  );
}
