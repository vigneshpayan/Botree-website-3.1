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
  return (
    <Frame id="customers-logos" label="Customers" className="marquee-wrap py-10 sm:py-12">
      <p className="text-center text-[22px] tracking-[-0.02em] sm:text-[26px]">Trusted by leading companies</p>
      <div className="mt-7 space-y-3">
        {rows.map((r, i) => <Row key={i} items={r} reverse={i === 1} />)}
      </div>
    </Frame>
  );
}
