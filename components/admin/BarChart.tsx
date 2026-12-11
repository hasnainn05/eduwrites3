"use client";

import { useEffect, useMemo, useRef, useState } from "react";

export interface BarDatum {
  /** Short axis label, e.g. "Mar" or "14". */
  label: string;
  /** Full label for the tooltip, e.g. "March 2026" or "Dec 14". */
  title: string;
  value: number;
}

const COLOR = "#3d5afe"; // single series, validated against the white surface
const PAD = { top: 12, right: 8, bottom: 26, left: 52 };
const HEIGHT = 260;

function niceMax(v: number) {
  if (v <= 0) return 1;
  const pow = 10 ** Math.floor(Math.log10(v));
  const n = v / pow;
  const step = n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10;
  return step * pow;
}

/** Single-series column chart with hover tooltips. */
export default function BarChart({
  data,
  format,
  axisFormat,
  ariaLabel,
  color = COLOR,
  dark = false,
  height = HEIGHT,
}: {
  data: BarDatum[];
  /** Bar colour (default indigo). */
  color?: string;
  /** Dark surface: dimmer grid and labels. */
  dark?: boolean;
  height?: number;
  format: (v: number) => string;
  /** Shorter labels for the axis (default: format). */
  axisFormat?: (v: number) => string;
  ariaLabel: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(640);
  const [hover, setHover] = useState<number | null>(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setWidth(Math.max(280, e.contentRect.width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const { max, ticks } = useMemo(() => {
    const m = niceMax(Math.max(0, ...data.map((d) => d.value)));
    return { max: m, ticks: [0, m / 4, m / 2, (3 * m) / 4, m] };
  }, [data]);

  const plotW = width - PAD.left - PAD.right;
  const HEIGHT_ = height;
  const plotH = HEIGHT_ - PAD.top - PAD.bottom;
  const band = plotW / Math.max(1, data.length);
  const barW = Math.max(3, Math.min(24, band - 2)); // <=24px, 2px air between bars
  const y = (v: number) => PAD.top + plotH - (v / max) * plotH;
  // Show at most ~12 x labels.
  const every = Math.max(1, Math.ceil(data.length / 12));
  const tickFmt = (v: number) => (max >= 10_000 ? `${Math.round(v / 1000)}K` : (axisFormat ?? format)(v).replace(/\.00$/, ""));

  const h = hover !== null ? data[hover] : null;
  const hx = hover !== null ? PAD.left + band * hover + band / 2 : 0;

  return (
    <div ref={wrapRef} className="relative w-full">
      <svg width={width} height={HEIGHT_} role="img" aria-label={ariaLabel} className="block">
        {/* Grid + y ticks */}
        {ticks.map((t) => (
          <g key={t}>
            <line x1={PAD.left} x2={width - PAD.right} y1={y(t)} y2={y(t)} stroke={dark ? "#1f2640" : "#eef0f5"} strokeWidth={1} strokeDasharray={t === 0 ? undefined : "3 4"} />
            <text
              x={PAD.left - 8}
              y={y(t)}
              textAnchor="end"
              dominantBaseline="middle"
              className="text-[11px] tabular-nums" fill={dark ? "#5d6588" : "#94a3b8"}
            >
              {tickFmt(t)}
            </text>
          </g>
        ))}

        {/* Bars: 4px rounded top, square at the baseline */}
        {data.map((d, i) => {
          const x = PAD.left + band * i + (band - barW) / 2;
          const top = y(d.value);
          const hgt = PAD.top + plotH - top;
          const r = Math.min(4, barW / 2, hgt);
          const path =
            hgt <= 0
              ? ""
              : `M${x},${top + r} Q${x},${top} ${x + r},${top} L${x + barW - r},${top} Q${x + barW},${top} ${x + barW},${top + r} L${x + barW},${PAD.top + plotH} L${x},${PAD.top + plotH} Z`;
          return (
            <g key={i}>
              {path && <path d={path} fill={color} opacity={hover === null ? 0.85 : hover === i ? 1 : 0.35} />}
              {/* Hit target: the whole band, taller than the mark */}
              <rect
                x={PAD.left + band * i}
                y={PAD.top}
                width={band}
                height={plotH}
                fill="transparent"
                onMouseEnter={() => setHover(i)}
                onMouseLeave={() => setHover(null)}
                onTouchStart={() => setHover(i)}
              />
              {i % every === 0 && (
                <text
                  x={PAD.left + band * i + band / 2}
                  y={HEIGHT_ - 8}
                  textAnchor="middle"
                  className="text-[11px]"
                  fill={dark ? "#5d6588" : "#94a3b8"}
                >
                  {d.label}
                </text>
              )}
            </g>
          );
        })}

        {/* Baseline */}
        <line
          x1={PAD.left}
          x2={width - PAD.right}
          y1={PAD.top + plotH}
          y2={PAD.top + plotH}
          stroke={dark ? "#2a3250" : "#dfe3ec"}
          strokeWidth={1}
        />
      </svg>

      {h && (
        <div
          className={`pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-full rounded-lg px-3 py-2 text-xs shadow-lg ${dark ? "bg-white text-slate-900" : "bg-[#0b1020] text-white"}`}
          style={{ left: Math.min(Math.max(hx, 60), width - 60), top: y(h.value) - 8 }}
        >
          <p className={dark ? "text-slate-500" : "text-slate-300"}>{h.title}</p>
          <p className="mt-0.5 text-sm font-semibold tabular-nums">{format(h.value)}</p>
        </div>
      )}

      {/* Table view for screen readers */}
      <table className="sr-only">
        <caption>{ariaLabel}</caption>
        <tbody>
          {data.map((d) => (
            <tr key={d.title}>
              <th scope="row">{d.title}</th>
              <td>{format(d.value)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
