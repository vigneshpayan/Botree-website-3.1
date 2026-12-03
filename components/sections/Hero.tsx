"use client";
import { motion } from "motion/react";
import { hero } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Layout";
import { ShelfField } from "@/components/viz/ShelfField";
import { useReduced } from "@/lib/use-reduced";

/** "The Route-to-Market Backbone": keep the hyphenated phrase whole, and keep "The" with it from 640px up. */
function heroLead(line: string) {
  const [first, ...rest] = line.replace(/-/g, "‑").split(" ");
  return <>{first}<span className="sm:hidden"> </span><span className="hidden sm:inline">{" "}</span>{rest.join(" ")}</>;
}

/** Only the last two words ("AI Era.") carry the brand gradient. */
function accentSplit(line: string) {
  const words = line.split(" ");
  const tail = words.splice(-2).join(" ");
  return <>{words.join(" ")} <span className="grad-accent">{tail}</span></>;
}

export function Hero() {
  const reduced = useReduced();
  // Always keep `animate`: the reduced flag flips after mount, and dropping the props
  // would leave elements stuck at their initial (hidden) state.
  const rise = (d: number) => ({
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: reduced ? { duration: 0 } : { delay: d, duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  });
  return (
    <section id="top" className="relative mx-2 -mt-[72px] flex flex-col justify-center overflow-hidden rounded-[22px] bg-paper sm:-mt-[84px] sm:mx-3 sm:rounded-[28px] lg:min-h-[calc(100svh-24px)]">
      {/* Background: a field of shelves lit by orders, faded to white behind the centred copy (the fade is drawn inside the canvas) */}
      <ShelfField />

      <Container className="relative w-full pb-16 pt-[124px] sm:pt-[152px] lg:pb-14 lg:pt-[136px]">
        {/* Text: centred */}
        <div className="mx-auto flex max-w-[900px] flex-col items-center text-center">
          <motion.h1 {...rise(0)} className="t-display lg:!text-[58px] xl:!text-[68px] 2xl:!text-[76px]">
            {heroLead(hero.headline[0])}{" "}{accentSplit(hero.headline[1])}
          </motion.h1>
          <motion.p {...rise(0.1)} className="mt-6 max-w-[620px] text-[17px] leading-[1.5] text-muted sm:text-[19px] xl:text-[21px]">{hero.body}</motion.p>
          <motion.div {...rise(0.18)} className="mt-8 flex justify-center">
            <Button location="hero">{hero.primary}</Button>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
