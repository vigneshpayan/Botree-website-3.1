import { finalCta } from "@/content/site";
import { Frame, Container, Tag } from "@/components/ui/Layout";
import { Button } from "@/components/ui/Button";

export function FinalCta() {
  return (
    <Frame id="demo" className="mesh-cta py-16 sm:py-24">
      <Container className="text-center">
        <Tag>Get started</Tag>
        <h2 className="mx-auto mt-4 text-[36px] leading-[1.02] tracking-[-0.035em] sm:text-[52px] lg:text-[60px]">{finalCta.headline[0]}<br />{finalCta.headline[1]}</h2>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Button location="final" href="https://www.botree.ai/get-started">{finalCta.primary}</Button>
          <Button location="final-talk" variant="secondary" href="mailto:contactus@botree.co.in">{finalCta.secondary}</Button>
        </div>
      </Container>
    </Frame>
  );
}
