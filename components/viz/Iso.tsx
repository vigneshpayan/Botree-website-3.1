/**
 * Tiny isometric engine for the block illustrations.
 * World axes: x → down-right, y → down-left, z → up. Units are grid cells.
 */
const C = Math.cos(Math.PI / 6);
const S = 0.5;

export type Pt = [number, number];
export const isoPt = (x: number, y: number, z: number, u: number, o: Pt = [0, 0]): Pt => [o[0] + (x - y) * C * u, o[1] + (x + y) * S * u - z * u];
const pts = (a: Pt[]) => a.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");

export type Palette = { top: string; left: string; right: string; stroke?: string };

export const palettes = {
  violet: { top: "#b794f6", left: "#7e00cc", right: "#5a0094", stroke: "#3d0066" },
  purple: { top: "#c9a6ff", left: "#8b2be2", right: "#7209b7", stroke: "#4b007a" },
  ink: { top: "#2b2238", left: "#16101f", right: "#0b0712", stroke: "#0b0712" },
  lilac: { top: "#f3e6ff", left: "#e0c6fb", right: "#cfb0f2", stroke: "#b794f6" },
  pink: { top: "#fde6f0", left: "#f9c3da", right: "#f0a9c8", stroke: "#e58ab3" },
  paper: { top: "#ffffff", left: "#ece8e1", right: "#ddd8cf", stroke: "#c8c2b6" },
  stone: { top: "#efece6", left: "#d9d4ca", right: "#c9c3b8", stroke: "#b4ad9f" },
  magenta: { top: "#ff8fbf", left: "#f72282", right: "#c4106a", stroke: "#8f0a4c" },
} satisfies Record<string, Palette>;

export function IsoBox({
  x, y, z = 0, w, d, h, u, o, p, strokeWidth = 1, dash, className, children, style,
}: {
  x: number; y: number; z?: number; w: number; d: number; h: number; u: number; o?: Pt; p: Palette; strokeWidth?: number; dash?: string; className?: string; children?: React.ReactNode; style?: React.CSSProperties;
}) {
  const P = (a: number, b: number, c: number) => isoPt(a, b, c, u, o);
  const top = [P(x, y, z + h), P(x + w, y, z + h), P(x + w, y + d, z + h), P(x, y + d, z + h)];
  const left = [P(x, y + d, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x, y + d, z + h)];
  const right = [P(x + w, y, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x + w, y, z + h)];
  const s = p.stroke ?? "none";
  return (
    <g className={className} style={style}>
      <polygon points={pts(left)} fill={p.left} stroke={s} strokeWidth={strokeWidth} strokeDasharray={dash} strokeLinejoin="round" style={{ transition: "fill .35s" }} />
      <polygon points={pts(right)} fill={p.right} stroke={s} strokeWidth={strokeWidth} strokeDasharray={dash} strokeLinejoin="round" style={{ transition: "fill .35s" }} />
      <polygon points={pts(top)} fill={p.top} stroke={s} strokeWidth={strokeWidth} strokeDasharray={dash} strokeLinejoin="round" style={{ transition: "fill .35s" }} />
      {children}
    </g>
  );
}

/** Flat floor tile. */
export function IsoTile({ x, y, w = 1, d = 1, u, o, fill, stroke = "#e6e2da" }: { x: number; y: number; w?: number; d?: number; u: number; o?: Pt; fill: string; stroke?: string }) {
  const P = (a: number, b: number) => isoPt(a, b, 0, u, o);
  return <polygon points={pts([P(x, y), P(x + w, y), P(x + w, y + d), P(x, y + d)])} fill={fill} stroke={stroke} strokeWidth={1} />;
}

/**
 * Text laid on a face.
 * face "left"  = the y+d face (reads along +x)
 * face "right" = the x+w face (reads along -y)
 * face "top"   = top face (reads along -y, lines advance along +x)
 */
export function IsoText({
  at, face, u, o, size = 0.28, fill = "#fff", children, weight = 500, mono = false, anchor = "start",
}: {
  at: [number, number, number]; face: "left" | "right" | "top"; u: number; o?: Pt; size?: number; fill?: string; children: React.ReactNode; weight?: number; mono?: boolean; anchor?: "start" | "middle" | "end";
}) {
  const [ex, ey] = isoPt(at[0], at[1], at[2], u, o);
  const m = face === "left" ? [C, S, 0, 1] : face === "right" ? [C, -S, 0, 1] : [C, -S, C, S];
  return (
    <text
      transform={`matrix(${m.join(" ")} ${ex.toFixed(1)} ${ey.toFixed(1)})`}
      fontSize={size * u}
      fill={fill}
      fontWeight={weight}
      textAnchor={anchor}
      style={{ fontFamily: mono ? "var(--font-geist-mono), monospace" : "var(--font-geist), sans-serif", letterSpacing: mono ? "0.04em" : "-0.01em" }}
    >
      {children}
    </text>
  );
}

/** Window grid on the left (y+d) face. */
export function IsoWindowsLeft({ x, y, z, w, d, h, u, o, cols, rows, fill, lit = [], litFill = "#0b0712", pad = 0.18 }: {
  x: number; y: number; z: number; w: number; d: number; h: number; u: number; o?: Pt; cols: number; rows: number; fill: string; lit?: number[]; litFill?: string; pad?: number;
}) {
  const cw = (w - pad * (cols + 1)) / cols;
  const rh = (h - pad * (rows + 1)) / rows;
  const out: React.ReactNode[] = [];
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const x0 = x + pad + c * (cw + pad), z0 = z + h - pad - (r + 1) * rh - r * pad;
    const P = (a: number, b: number) => isoPt(a, y + d, b, u, o);
    const i = r * cols + c;
    out.push(<polygon key={i} points={pts([P(x0, z0), P(x0 + cw, z0), P(x0 + cw, z0 + rh), P(x0, z0 + rh)])} fill={lit.includes(i) ? litFill : fill} />);
  }
  return <g>{out}</g>;
}

/** Window grid on the right (x+w) face. */
export function IsoWindowsRight({ x, y, z, w, d, h, u, o, cols, rows, fill, lit = [], litFill = "#0b0712", pad = 0.18 }: {
  x: number; y: number; z: number; w: number; d: number; h: number; u: number; o?: Pt; cols: number; rows: number; fill: string; lit?: number[]; litFill?: string; pad?: number;
}) {
  const cw = (d - pad * (cols + 1)) / cols;
  const rh = (h - pad * (rows + 1)) / rows;
  const out: React.ReactNode[] = [];
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const y0 = y + d - pad - (c + 1) * cw - c * pad, z0 = z + h - pad - (r + 1) * rh - r * pad;
    const P = (b: number, zz: number) => isoPt(x + w, b, zz, u, o);
    const i = r * cols + c;
    out.push(<polygon key={i} points={pts([P(y0, z0), P(y0 + cw, z0), P(y0 + cw, z0 + rh), P(y0, z0 + rh)])} fill={lit.includes(i) ? litFill : fill} />);
  }
  return <g>{out}</g>;
}

/** Path along the floor through grid points. */
export function isoPath(points: [number, number][], u: number, o?: Pt, z = 0) {
  return points.map((p, i) => { const [a, b] = isoPt(p[0], p[1], z, u, o); return `${i ? "L" : "M"}${a.toFixed(1)} ${b.toFixed(1)}`; }).join(" ");
}

/** Line-grid floor with a few soft accent tiles. */
export function Floor({ cols, rows, u, o, seed = 7, from = [0, 0], accents = ["#f3e9ff", "#fbeaf3"], density = 0.07, stroke = "#ebe7f0" }: {
  cols: number; rows: number; u: number; o?: Pt; seed?: number; from?: [number, number]; accents?: string[]; density?: number; stroke?: string;
}) {
  let s = seed;
  const rnd = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  const lines: React.ReactNode[] = [];
  const [fx, fy] = from;
  for (let x = 0; x <= cols; x++) { const a = isoPt(fx + x, fy, 0, u, o), b = isoPt(fx + x, fy + rows, 0, u, o); lines.push(<line key={`x${x}`} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={stroke} strokeWidth={1} />); }
  for (let y = 0; y <= rows; y++) { const a = isoPt(fx, fy + y, 0, u, o), b = isoPt(fx + cols, fy + y, 0, u, o); lines.push(<line key={`y${y}`} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={stroke} strokeWidth={1} />); }
  const tiles: React.ReactNode[] = [];
  for (let x = 0; x < cols; x++) for (let y = 0; y < rows; y++) {
    const r = rnd();
    if (r < density) tiles.push(<IsoTile key={`${x}-${y}`} x={fx + x} y={fy + y} u={u} o={o} fill={accents[Math.floor(rnd() * accents.length)]} stroke="none" />);
  }
  return <g>{tiles}{lines}</g>;
}

type Line = { text: string; size: number; mono?: boolean; fill: string; weight?: number };

/**
 * Text block fitted inside one face of a box: lines stack from the face's top edge,
 * and each line shrinks until it fits the face width minus padding.
 */
export function IsoLabel({ box, face, lines, u, o, pad = 0.14, gap = 0.06 }: {
  box: { x: number; y: number; z?: number; w: number; d: number; h: number }; face: "left" | "right" | "top"; lines: Line[]; u: number; o?: Pt; pad?: number; gap?: number;
}) {
  const { x, y, w, d, h } = box;
  const z = box.z ?? 0;
  const avail = (face === "left" ? w : d) - 2 * pad;
  let cursor = pad;
  return (
    <g>
      {lines.map((l, i) => {
        const est = l.text.length * (l.mono ? 0.64 : 0.56);
        const size = Math.min(l.size, avail / Math.max(est, 0.01));
        cursor += size * 0.74;
        const at: [number, number, number] =
          face === "left" ? [x + pad, y + d, z + h - cursor] :
          face === "right" ? [x + w, y + d - pad, z + h - cursor] :
          [x + cursor, y + d - pad, z + h];
        cursor += size * 0.3 + gap;
        return <IsoText key={i} at={at} face={face} u={u} o={o} size={size} fill={l.fill} mono={l.mono} weight={l.weight}>{l.text}</IsoText>;
      })}
    </g>
  );
}

/** Stepped "ziggurat" block: base slab, middle tier, top token. */
export function IsoTier({ x, y, s, u, o, p, h = [0.32, 0.5, 0.9], strokeWidth = 1, dash, children }: {
  x: number; y: number; s: number; u: number; o?: Pt; p: [Palette, Palette, Palette]; h?: [number, number, number]; strokeWidth?: number; dash?: string; children?: React.ReactNode;
}) {
  const m = s * 0.66, t = s * 0.36;
  return (
    <g>
      <IsoBox x={x} y={y} w={s} d={s} h={h[0]} u={u} o={o} p={p[0]} strokeWidth={strokeWidth} dash={dash} />
      <IsoBox x={x + (s - m) / 2} y={y + (s - m) / 2} z={h[0]} w={m} d={m} h={h[1]} u={u} o={o} p={p[1]} strokeWidth={strokeWidth} dash={dash} />
      <IsoBox x={x + (s - t) / 2} y={y + (s - t) / 2} z={h[0] + h[1]} w={t} d={t} h={h[2]} u={u} o={o} p={p[2]} strokeWidth={strokeWidth} dash={dash} />
      {children}
    </g>
  );
}
