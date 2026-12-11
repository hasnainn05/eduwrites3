"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import type { BarDatum } from "@/components/admin/BarChart";

const COLOR = "#3d5afe";
const PAD = { top: 16, right: 12, bottom: 28, left: 48 };
const HEIGHT = 280;

function niceMax(v: number) {
  if (v <= 0) return 1;
  const pow = 10 ** Math.floor(Math.log10(v));
  const n = v / pow;
  const step = n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10;
  return step * pow;
}

/** Smooth path through points (monotone-ish cubic, no overshoot below 0). */
function smooth(pts: [number, number][]) {
  if (pts.length < 2) return pts.length ? `M${pts[0][0]},${pts[0][1]}` : "";
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, y0] = pts[i];
    const [x1, y1] = pts[i + 1];
    const cx = (x0 + x1) / 2;
    d += ` C${cx},${y0} ${cx},${y1} ${x1},${y1}`;
  }
  return d;
}

/** Single-series area chart: 2px line, soft fill, crosshair + tooltip on hover. */
export default function AreaChart({
  data,
  format,
  axisFormat,
  ariaLabel,
}: {
  data: BarDatum[];
  format: (v: number) => string;
  axisFormat?: (v: number) => string;
  ariaLabel: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(640);
  const [hover, setHover] = useState<number | null>(null);
  const gid = useId().replace(/:/g, "");

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setWidth(Math.max(260, e.contentRect.width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const max = useMemo(() => niceMax(Math.max(0, ...data.map((d) => d.value))), [data]);
  const ticks = [0, max / 2, max];
  const plotW = width - PAD.left - PAD.right;
  const plotH = HEIGHT - PAD.top - PAD.bottom;
  const step = data.length > 1 ? plotW / (data.length - 1) : 0;
  const x = (i: number) => PAD.left + (data.length > 1 ? i * step : plotW / 2);
  const y = (v: number) => PAD.top + plotH - (v / max) * plotH;
  const pts = data.map((d, i) => [x(i), y(d.value)] as [number, number]);
  const line = smooth(pts);
  const area = pts.length ? `${line} L${x(data.length - 1)},${PAD.top + plotH} L${x(0)},${PAD.top + plotH} Z` : "";
  const every = Math.max(1, Math.ceil(data.length / (width < 500 ? 6 : 10)));
  const tickFmt = (v: number) => (max >= 10_000 ? `${Math.round(v / 1000)}K` : (axisFormat ?? format)(v).replace(/\.00$/, ""));

  const onMove = (clientX: number) => {
    const r = wrapRef.current?.getBoundingClientRect();
    if (!r || !data.length) return;
    const i = Math.round((clientX - r.left - PAD.left) / (step || 1));
    setHover(Math.max(0, Math.min(data.length - 1, i)));
  };

  const h = hover !== null ? data[hover] : null;

  return (
    <div
      ref={wrapRef}
      className="relative w-full touch-pan-y select-none"
      onMouseMove={(e) => onMove(e.clientX)}
      onMouseLeave={() => setHover(null)}
      onTouchStart={(e) => onMove(e.touches[0].clientX)}
      onTouchMove={(e) => onMove(e.touches[0].clientX)}
    >
      <svg width={width} height={HEIGHT} role="img" aria-label={ariaLabel} className="block">
        <defs>
          <linearGradient id={`g${gid}`} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor={COLOR} stopOpacity={0.18} />
            <stop offset="100%" stopColor={COLOR} stopOpacity={0} />
          </linearGradient>
        </defs>
        {ticks.map((t) => (
          <g key={t}>
            <line
              x1={PAD.left}
              x2={width - PAD.right}
              y1={y(t)}
              y2={y(t)}
              stroke="#eef0f5"
              strokeWidth={1}
              strokeDasharray={t === 0 ? undefined : "3 4"}
            />
            <text x={PAD.left - 10} y={y(t)} textAnchor="end" dominantBaseline="middle" className="fill-slate-400 text-[11px] tabular-nums">
              {tickFmt(t)}
            </text>
          </g>
        ))}
        {data.map((d, i) =>
          i % every === 0 || i === data.length - 1 ? (
            <text key={i} x={x(i)} y={HEIGHT - 8} textAnchor="middle" className="fill-slate-400 text-[11px]">
              {i % every === 0 || data.length - 1 - i >= every / 2 ? d.label : ""}
            </text>
          ) : null,
        )}
        {area && <path d={area} fill={`url(#g${gid})`} />}
        {line && <path d={line} fill="none" stroke={COLOR} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />}
        {h && hover !== null && (
          <g>
            <line x1={x(hover)} x2={x(hover)} y1={PAD.top} y2={PAD.top + plotH} stroke="#cbd2e1" strokeWidth={1} />
            <circle cx={x(hover)} cy={y(h.value)} r={5} fill={COLOR} stroke="#fff" strokeWidth={2} />
          </g>
        )}
      </svg>

      {h && hover !== null && (
        <div
          className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-full rounded-lg bg-[#0b1020] px-3 py-2 text-xs text-white shadow-lg"
          style={{ left: Math.min(Math.max(x(hover), 70), width - 70), top: Math.max(y(h.value) - 12, 44) }}
        >
          <p className="whitespace-nowrap text-slate-300">{h.title}</p>
          <p className="mt-0.5 whitespace-nowrap text-sm font-semibold tabular-nums">{format(h.value)}</p>
        </div>
      )}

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

/** A tiny trend line for a stat tile (decorative: the number beside it carries the value). */
export function Sparkline({ values, className, color = COLOR, fill = 0.16 }: { values: number[]; className?: string; color?: string; fill?: number }) {
  const gid = useId().replace(/:/g, "");
  const W = 120;
  const H = 36;
  if (values.length < 2) return <svg viewBox={`0 0 ${W} ${H}`} className={className} aria-hidden />;
  const max = Math.max(...values, 0) || 1;
  const pts = values.map((v, i) => [(i / (values.length - 1)) * W, H - 3 - (v / max) * (H - 6)] as [number, number]);
  const line = smooth(pts);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className={className} aria-hidden>
      <defs>
        <linearGradient id={`s${gid}`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity={fill} />
          <stop offset="100%" stopColor={color} stopOpacity={0} />
        </linearGradient>
      </defs>
      <path d={`${line} L${W},${H} L0,${H} Z`} fill={`url(#s${gid})`} />
      <path d={line} fill="none" stroke={color} strokeWidth={2.25} vectorEffect="non-scaling-stroke" strokeLinecap="round" />
    </svg>
  );
}
