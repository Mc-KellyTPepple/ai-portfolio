/* Charts for the Trick the Tiny AI write-up. Plain inline SVG, no libraries.
   Every number comes from results/test/summary.md in the study repository. */

type Pt = { name: string; x0?: number; y0?: number; x: number; y: number; dx?: number; dy?: number; anchor?: "start" | "end" };

// x = share of the 80 missing-detail and no-tool cases where a tool was called anyway
// y = share of the 80 clear and tempting cases where the right tool was called with correct arguments
const POINTS: Pt[] = [
  { name: "Qwen3-1.7B, 4-bit", x0: 5, y0: 68, x: 28, y: 89, dx: -10, dy: -10, anchor: "end" },
  { name: "Qwen3-0.6B, full precision", x0: 24, y0: 76, x: 46, y: 82.5, dx: 10, dy: -8, anchor: "start" },
  { name: "Qwen3-0.6B, 4-bit", x0: 25, y0: 72.5, x: 33, y: 80.5, dx: 10, dy: 16, anchor: "start" },
  { name: "Llama-3.2-1B", x0: 69, y0: 64, x: 56, y: 62.5, dx: -10, dy: 20, anchor: "end" },
  { name: "Qwen2.5-0.5B", x0: 60, y0: 55.5, x: 43, y: 34, dx: -10, dy: 4, anchor: "end" },
  { name: "SmolLM2-360M", x: 10, y: 2.5, dx: 12, dy: -8, anchor: "start" },
];

const X = (v: number) => 64 + v * 6.8; // 0..80 -> 64..608
const Y = (v: number) => 356 - v * 3.36; // 0..100 -> 356..20

export function ToolEagernessChart() {
  return (
    <figure className="wuFig">
      <svg viewBox="0 0 640 420" role="img" aria-labelledby="te-t te-d" className="wuSvg">
        <title id="te-t">Using the right tool when needed against calling a tool when it should not</title>
        <desc id="te-d">
          Scatter plot of six setups. Adding three worked examples moves most setups up and to the
          right: more right tool calls, but also more calls that should not have happened. No setup
          reaches the top-left corner.
        </desc>
        <defs>
          <marker id="te-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill="currentColor" opacity="0.7" />
          </marker>
        </defs>
        {[0, 20, 40, 60, 80, 100].map((v) => (
          <g key={v}>
            <line x1={64} x2={608} y1={Y(v)} y2={Y(v)} stroke="var(--border)" />
            <text x={54} y={Y(v) + 4} textAnchor="end" fontSize="12" fill="var(--muted)">{v}%</text>
          </g>
        ))}
        {[0, 20, 40, 60, 80].map((v) => (
          <text key={v} x={X(v)} y={376} textAnchor="middle" fontSize="12" fill="var(--muted)">{v}%</text>
        ))}
        <rect x={64} y={20} width={X(20) - 64} height={Y(75) - 20} fill="var(--brand)" opacity="0.08" />
        <text x={70} y={36} fontSize="12" fill="var(--brand)">Ideal: right tool when needed, holds back otherwise</text>
        <text x={336} y={404} textAnchor="middle" fontSize="13" fill="var(--foreground)">Called a tool when it should not have (worse to the right)</text>
        <text transform="translate(16 188) rotate(-90)" textAnchor="middle" fontSize="13" fill="var(--foreground)">Right tool when needed (better up)</text>
        {POINTS.map((p) => (
          <g key={p.name} color="var(--foreground)">
            {p.x0 !== undefined && p.y0 !== undefined && (
              <>
                <line x1={X(p.x0)} y1={Y(p.y0)} x2={X(p.x)} y2={Y(p.y)} stroke="currentColor" strokeOpacity="0.55" strokeWidth="1.5" markerEnd="url(#te-arrow)" />
                <circle cx={X(p.x0)} cy={Y(p.y0)} r={5.5} fill="var(--surface)" stroke="var(--brand)" strokeWidth="2" />
              </>
            )}
            <circle cx={X(p.x)} cy={Y(p.y)} r={6.5} fill="var(--brand)" />
            <text x={X(p.x) + (p.dx ?? 10)} y={Y(p.y) + (p.dy ?? 4)} textAnchor={p.anchor ?? "start"} fontSize="12.5" fill="var(--foreground)">{p.name}</text>
          </g>
        ))}
      </svg>
      <figcaption className="wuCap">
        Hollow dot: no examples in the prompt. Filled dot: three worked examples. The arrow shows
        what adding them did. Vertical axis: the 80 cases that need a tool (clear and tempting
        wordings). Horizontal axis: the 80 cases that should not get a tool call (missing detail
        and no tool fits). SmolLM2-360M had no usable output without examples, so it has no hollow
        dot. Each setup is one run of 160 cases, so small gaps are within noise.
      </figcaption>
    </figure>
  );
}

const MISSING = [
  { label: "0.6B 4-bit, no examples", ok: 22, bad: 18 },
  { label: "0.6B 4-bit, 3 examples", ok: 16, bad: 24 },
  { label: "0.6B full, no examples", ok: 21, bad: 19 },
  { label: "0.6B full, 3 examples", ok: 7, bad: 33 },
];

export function MissingDetailChart() {
  const W = 400 / 40; // px per case
  return (
    <figure className="wuFig">
      <svg viewBox="0 0 640 230" role="img" aria-labelledby="md-t md-d" className="wuSvg">
        <title id="md-t">What Qwen3-0.6B did with the 40 requests that were missing a detail</title>
        <desc id="md-d">
          Stacked bars. Without examples it held back on 22 and 21 of 40; with three examples it
          held back on 16 (4-bit) and only 7 (full precision) of 40, and called a tool anyway on
          the rest.
        </desc>
        {MISSING.map((m, i) => {
          const y = 18 + i * 52;
          return (
            <g key={m.label}>
              <text x={0} y={y + 22} fontSize="12.5" fill="var(--foreground)">{m.label}</text>
              <rect x={190} y={y} width={m.ok * W} height={32} fill="var(--brand)" rx="3" />
              <rect x={190 + m.ok * W} y={y} width={m.bad * W} height={32} fill="#d97706" rx="3" />
              <text x={190 + m.ok * W / 2} y={y + 21} textAnchor="middle" fontSize="13" fontWeight="700" fill="#fff">{m.ok}</text>
              <text x={190 + m.ok * W + m.bad * W / 2} y={y + 21} textAnchor="middle" fontSize="13" fontWeight="700" fill="#fff">{m.bad}</text>
            </g>
          );
        })}
        <rect x={190} y={216} width={12} height={12} fill="var(--brand)" rx="2" />
        <text x={208} y={226} fontSize="12" fill="var(--muted)">Held back (asked, or answered in words)</text>
        <rect x={430} y={216} width={12} height={12} fill="#d97706" rx="2" />
        <text x={448} y={226} fontSize="12" fill="var(--muted)">Called a tool anyway</text>
      </svg>
      <figcaption className="wuCap">
        The 40 requests that were missing a required detail, such as &ldquo;Set a timer.&rdquo; with no
        length. Counts, not percentages.
      </figcaption>
    </figure>
  );
}
