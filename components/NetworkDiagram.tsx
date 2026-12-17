/**
 * A still network map with pulses running along its links: a core in the
 * middle, the places a business network reaches around it. Decorative; the
 * card it sits in carries the words.
 */
const NODES = [
  { id: "hq", label: "Head office", x: 90, y: 70 },
  { id: "branch", label: "Branch sites", x: 90, y: 230 },
  { id: "dc", label: "Data centre", x: 430, y: 70 },
  { id: "cloud", label: "Cloud", x: 430, y: 230 },
  { id: "wifi", label: "Wi-Fi", x: 260, y: 268 },
];
const CORE = { x: 260, y: 150 };

export function NetworkDiagram({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 520 300" aria-hidden="true" className={`h-auto w-full ${className}`}>
      {NODES.map((n, i) => {
        const d = `M${CORE.x} ${CORE.y} L${n.x} ${n.y}`;
        return (
          <g key={n.id}>
            <path d={d} stroke="rgb(11 14 20 / 0.22)" strokeWidth="1.5" fill="none" />
            <path
              d={d}
              stroke="#2f6bff"
              strokeWidth="3"
              strokeLinecap="round"
              fill="none"
              className="pulse-line"
              style={{ animationDelay: `${i * -0.65}s` }}
            />
          </g>
        );
      })}
      <g>
        <rect x={CORE.x - 58} y={CORE.y - 24} width="116" height="48" rx="12" fill="#0b0e14" />
        <text x={CORE.x} y={CORE.y + 5} textAnchor="middle" fontSize="14" fontWeight="500" fill="#fff">
          Core network
        </text>
      </g>
      {NODES.map((n) => {
        const w = n.label.length * 7.4 + 28;
        return (
          <g key={n.label}>
            <rect
              x={n.x - w / 2}
              y={n.y - 18}
              width={w}
              height="36"
              rx="10"
              fill="#fff"
              stroke="rgb(11 14 20 / 0.12)"
            />
            <text x={n.x} y={n.y + 5} textAnchor="middle" fontSize="13" fill="#0b0e14">
              {n.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
