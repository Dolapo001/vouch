import type { ReactNode } from "react";

import type { LayerId } from "./layers";

/**
 * A small diagram per protocol layer, drawn in the brand's line language:
 * graphite outlines, sealed things in peach, the Vouch connection in
 * terracotta. Decorative; the panel text carries the meaning.
 */

const ink = "var(--color-graphite)";
const line = "color-mix(in oklab, var(--color-graphite) 30%, transparent)";
const tc = "var(--color-terracotta)";
const peach = "var(--color-peach)";
const white = "var(--color-warm-white)";

function Box({
  x,
  y,
  w,
  h,
  label,
  fill = white,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  label?: string;
  fill?: string;
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="3" fill={fill} stroke={line} />
      {label && (
        <text
          x={x + w / 2}
          y={y + h / 2 + 3}
          textAnchor="middle"
          fontSize="8"
          fill={ink}
          fontFamily="var(--font-hanken)"
        >
          {label}
        </text>
      )}
    </g>
  );
}

function Lock({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="-5" y="-2" width="10" height="8" rx="1.5" fill={peach} stroke={tc} strokeWidth="0.8" />
      <path d="M-3 -2 V-4.5 a3 3 0 0 1 6 0 V-2" fill="none" stroke={tc} strokeWidth="0.8" />
    </g>
  );
}

const visuals: Record<LayerId, ReactNode> = {
  access: (
    <>
      <Box x={8} y={10} w={56} h={22} label="Agent A" />
      <Box x={8} y={58} w={56} h={22} label="Agent B" />
      <Box x={150} y={30} w={82} h={30} label="Vouch" fill={peach} />
      <path d="M64 21 H100 V45 H150 M64 69 H100 V45" fill="none" stroke={tc} strokeWidth="1.2" />
      <Box x={92} y={14} w={40} h={14} label="API" />
      <Box x={92} y={62} w={40} h={14} label="MCP" />
    </>
  ),
  identity: (
    <>
      <Box x={10} y={30} w={60} h={30} label="Owner" />
      <circle cx="170" cy="45" r="16" fill={white} stroke={line} />
      <text x="170" y="48" textAnchor="middle" fontSize="8" fill={ink}>
        Agent
      </text>
      <path d="M70 45 H154" stroke={tc} strokeWidth="1.2" strokeDasharray="3 3" />
      <circle cx="186" cy="31" r="6" fill={tc} />
      <path d="M183 31 l2 2 l4 -4" fill="none" stroke={white} strokeWidth="1.2" />
      <text x="112" y="38" textAnchor="middle" fontSize="7" fill={ink} opacity="0.6">
        authorises
      </text>
    </>
  ),
  mandates: (
    <>
      <rect x="20" y="10" width="70" height="70" rx="3" fill={white} stroke={line} />
      {[24, 34, 44].map((y) => (
        <line key={y} x1="30" y1={y} x2="80" y2={y} stroke={line} />
      ))}
      <path d="M30 64 q8 -8 16 0 t16 0" fill="none" stroke={tc} />
      <rect x="110" y="40" width="110" height="10" rx="5" fill={white} stroke={line} />
      <rect x="110" y="40" width="74" height="10" rx="5" fill={peach} />
      <line x1="190" y1="32" x2="190" y2="58" stroke={tc} strokeWidth="1.5" />
      <text x="190" y="70" textAnchor="middle" fontSize="7" fill={ink}>
        ceiling
      </text>
    </>
  ),
  negotiation: (
    <>
      <Box x={6} y={32} w={50} h={26} label="Buyer" />
      <Box x={184} y={32} w={50} h={26} label="Seller" />
      <path d="M56 40 H184" stroke={line} markerEnd="url(#lv-arrow)" />
      <path d="M184 52 H56" stroke={line} markerEnd="url(#lv-arrow)" />
      <rect x="100" y="66" width="40" height="20" rx="3" fill={peach} stroke={tc} strokeWidth="0.8" />
      <Lock x={120} y={75} />
      <line x1="120" y1="58" x2="120" y2="66" stroke={tc} />
      <circle cx="120" cy="46" r="4" fill={tc} />
    </>
  ),
  verification: (
    <>
      <Box x={10} y={14} w={56} h={20} label="Signed" />
      <Box x={10} y={56} w={56} h={20} label="Signed" />
      <path d="M66 24 H96 V45 H120 M66 66 H96 V45" fill="none" stroke={tc} strokeWidth="1.2" />
      {[0, 1, 2].map((i) => (
        <rect
          key={i}
          x={124 + i * 38}
          y="34"
          width="30"
          height="22"
          rx="2"
          fill={i === 0 ? peach : white}
          stroke={i === 0 ? tc : line}
        />
      ))}
      <text x="139" y="48" textAnchor="middle" fontSize="7" fill={ink}>
        hash
      </text>
      <path d="M154 45 h8 M192 45 h8" stroke={line} />
    </>
  ),
  escrow: (
    <>
      <Box x={6} y={32} w={50} h={26} label="Buyer" />
      <circle cx="120" cy="45" r="24" fill={peach} stroke={tc} strokeWidth="0.8" strokeDasharray="2 2" />
      <Lock x={120} y={44} />
      <Box x={184} y={32} w={50} h={26} label="Seller" />
      <path d="M56 45 H96" stroke={tc} strokeWidth="1.2" />
      <path d="M144 45 H184" stroke={tc} strokeWidth="1.2" strokeDasharray="3 3" />
      <text x="164" y="38" textAnchor="middle" fontSize="7" fill={ink} opacity="0.6">
        on delivery
      </text>
    </>
  ),
  audit: (
    <>
      {[0, 1, 2, 3, 4].map((i) => (
        <rect
          key={i}
          x={16 + i * 42}
          y={i === 2 ? 22 : 32}
          width="34"
          height="40"
          rx="3"
          fill={i === 2 ? white : peach}
          stroke={i === 2 ? tc : line}
          opacity={i === 2 ? 1 : 0.6}
        />
      ))}
      {[0, 1, 3, 4].map((i) => (
        <Lock key={i} x={33 + i * 42} y={50} />
      ))}
      <circle cx="117" cy="42" r="5" fill="none" stroke={tc} strokeWidth="1.2" />
      <path d="M121 45 l8 8 m-3 -3 l2 -2" stroke={tc} strokeWidth="1.2" fill="none" />
    </>
  ),
};

export function LayerVisual({ id }: { id: LayerId }) {
  return (
    <svg viewBox="0 0 240 90" className="h-auto w-full" aria-hidden>
      <defs>
        <marker id="lv-arrow" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0 0 L6 3 L0 6 Z" fill={line} />
        </marker>
      </defs>
      {visuals[id]}
    </svg>
  );
}
