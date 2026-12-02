import { Nav } from "@/components/sections/Nav";
import { Hero } from "@/components/sections/Hero";
import { Logos } from "@/components/sections/Logos";
import { Statement } from "@/components/sections/Statement";
import { MarketProblem } from "@/components/sections/MarketProblem";
import { AiInAction } from "@/components/sections/AiInAction";
import { ContextLoop } from "@/components/sections/ContextLoop";
import { PrismDemo } from "@/components/sections/PrismDemo";
import { Journey } from "@/components/sections/Journey";
import { PrismModules } from "@/components/sections/PrismModules";
import { CustomerProof } from "@/components/sections/CustomerProof";
import { Enterprise } from "@/components/sections/Enterprise";
import { FinalCta } from "@/components/sections/FinalCta";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-paper focus:px-4 focus:py-2">Skip to content</a>
      <Nav />
      <main id="main">
        <Hero />
        <Logos />
        <Statement />
        <MarketProblem />
        <AiInAction />
        <ContextLoop />
        <PrismDemo />
        <PrismModules />
        <Journey />
        <CustomerProof />
        <Enterprise />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
