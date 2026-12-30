import { order } from "./order";

const WIDTH = 600;
const HEIGHT = 240;
/** Keeps the line and its marker inside the frame. */
const MARGIN = 16;

type Point = { x: number; y: number };

/** Smooth curve through the points, with level tangents so it never overshoots. */
function curve(points: readonly Point[]) {
  return points
    .map(({ x, y }, index) => {
      if (index === 0) return `M${x} ${y}`;
      const previous = points[index - 1];
      const middle = (previous.x + x) / 2;
      return `C${middle} ${previous.y} ${middle} ${y} ${x} ${y}`;
    })
    .join("");
}

type AreaChartProps = {
  /** Unique on the page; names the gradient. */
  id: string;
  /** Shares from 0 to 1, evenly spaced. */
  values: readonly number[];
  labels: readonly string[];
  /** The one point worth reading, with its note. */
  highlight: { index: number; note: string };
};

/** One line over a soft fill. It stretches to the space it is given. */
export function AreaChart({ id, values, labels, highlight }: AreaChartProps) {
  const points = values.map((value, index) => ({
    x: (index / (values.length - 1)) * WIDTH,
    y: MARGIN + (1 - value) * (HEIGHT - 2 * MARGIN),
  }));
  const line = curve(points);
  const marked = points[highlight.index];

  return (
    <div className="flex min-h-32 flex-1 flex-col gap-2 lg:gap-3">
      <div className="relative min-h-0 flex-1">
        <div className="absolute inset-0 flex flex-col justify-between">
          {[0, 1, 2, 3].map((row) => (
            <span key={row} className="border-t border-line/60" />
          ))}
        </div>
        <svg
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          preserveAspectRatio="none"
          className="absolute inset-0 size-full overflow-visible text-accent-vivid"
        >
          <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="currentColor" stopOpacity="0.32" />
            <stop offset="1" stopColor="currentColor" stopOpacity="0" />
          </linearGradient>
          <path d={`${line}V${HEIGHT}H0Z`} fill={`url(#${id})`} />
          <path
            d={line}
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <span data-art="cover" className="absolute -inset-x-1 -inset-y-2 bg-surface" />
        <span
          className="absolute size-0"
          style={{
            left: `${(marked.x / WIDTH) * 100}%`,
            top: `${(marked.y / HEIGHT) * 100}%`,
          }}
        >
          <span
            data-art="pop"
            style={order(12)}
            className="absolute -top-2 -left-2 size-4 rounded-full border-[3px] border-surface bg-accent-vivid shadow-card"
          />
          <span
            data-art="pop"
            style={order(13)}
            className="absolute right-0 bottom-4 translate-x-1/2 rounded-xl bg-ink px-3 py-1.5 text-xs font-medium whitespace-nowrap text-white lg:text-sm"
          >
            {highlight.note}
          </span>
        </span>
      </div>
      <div className="flex shrink-0 justify-between text-xs text-ink-muted lg:text-sm">
        {labels.map((label) => (
          <span key={label}>{label}</span>
        ))}
      </div>
    </div>
  );
}
