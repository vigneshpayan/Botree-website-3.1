import { footer } from "@/content/site";
import { Container, Mono } from "@/components/ui/Layout";

export function Footer() {
  return (
    <footer id="footer" className="relative mx-2 my-3 overflow-hidden rounded-[22px] bg-ink mesh-edge-dark-top text-white sm:mx-3 sm:rounded-[28px]">
      <Container className="pt-12">
        {/* Brand and certifications */}
        <div className="flex flex-col gap-8 border-b border-white/15 pb-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-[460px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/botree-logo.svg" alt="Botree Software" width={173} height={40} className="h-9 w-auto brightness-0 invert" />
            <p className="mt-4 text-[15.5px] leading-[1.6] text-white/70">{footer.about}</p>
          </div>
          <ul className="flex flex-wrap items-center gap-3" aria-label="Certifications">
            {footer.badges.map((b) => (
              <li key={b.src} className={`h-[76px] overflow-hidden rounded-[14px] ring-1 ring-white/10 ${b.square ? "w-[60px]" : "w-[184px]"}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={b.src} alt={b.alt} width={b.square ? 110 : 340} height={140} className="h-full w-full scale-[1.04] object-cover" loading="lazy" />
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-[repeat(4,1fr)_1.2fr]">
          {footer.groups.map((g) => (
            <nav key={g.title} aria-label={g.title}>
              <p className="border-b border-white/15 pb-1.5"><Mono className="text-white/60">{g.title}</Mono></p>
              <ul className="mt-3 space-y-1.5">{g.links.map((l) => <li key={l}><a href="#" className="text-[14px] text-white/85 transition-colors hover:text-lilac">{l}</a></li>)}</ul>
            </nav>
          ))}
          <div>
            <p className="border-b border-white/15 pb-1.5"><Mono className="text-white/60">Contact</Mono></p>
            <address className="mt-3 text-[14px] not-italic leading-relaxed text-white/85">
              {footer.address.map((l) => <span key={l} className="block">{l}</span>)}
              <a href={`tel:${footer.phone.replace(/\s/g, "")}`} className="mt-2 block hover:text-lilac">{footer.phone}</a>
              <a href={`mailto:${footer.email}`} className="block hover:text-lilac">{footer.email}</a>
            </address>
          </div>
        </div>
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-4 text-[13px] text-white/60">
          <p className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-lilac" aria-hidden />{footer.tagline}</p>
          <ul className="flex gap-5">{footer.legal.map((l) => <li key={l}><a href="#" className="hover:text-white">{l}</a></li>)}</ul>
        </div>
      </Container>
      <p aria-hidden className="grad-text -mb-[4vw] select-none px-3 pt-8 text-center text-[27vw] font-medium leading-[0.8] tracking-[-0.06em] opacity-90">Botree</p>
      <Container className="relative flex flex-wrap justify-between gap-2 border-t border-white/10 pb-5 pt-4 text-[12.5px] text-white/50">
        <span>The route-to-market backbone for the AI era.</span>
        <span>© 2026 Botree Software. Botree.ai is a trademark of Botree Software.</span>
      </Container>
    </footer>
  );
}
