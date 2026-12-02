export function Sparkline({ data, w = 120, h = 36, className = "", stroke = "currentColor", fill = true }: { data: number[]; w?: number; h?: number; className?: string; stroke?: string; fill?: boolean }) {
  const min = Math.min(...data), max = Math.max(...data);
  const pts = data.map((d, i) => [ (i / (data.length - 1)) * w, h - 3 - ((d - min) / (max - min || 1)) * (h - 6) ]);
  const line = pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" ");
  return (
    <svg viewBox={`0 0 ${w} ${h}`} width={w} height={h} className={className} aria-hidden>
      {fill && <path d={`${line} L${w} ${h} L0 ${h}Z`} fill={stroke} opacity={0.08} />}
      <path d={line} fill="none" stroke={stroke} strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
