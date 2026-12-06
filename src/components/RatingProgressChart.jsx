import { useMemo, useState } from 'react';
import { TrendingUp } from 'lucide-react';

const VIEW_W = 880;
const VIEW_H = 260;
const PAD = { top: 22, right: 20, bottom: 34, left: 48 };

function buildNiceTicks(minVal, maxVal) {
  const span = Math.max(100, maxVal - minVal);
  const rawStep = span / 4;
  const step = rawStep <= 100 ? 100 : Math.ceil(rawStep / 100) * 100;
  const low = Math.floor(minVal / step) * step;
  const high = Math.ceil(maxVal / step) * step;

  const ticks = [];
  for (let v = low; v <= high; v += step) {
    ticks.push(v);
  }
  return { ticks, low, high };
}

export default function RatingProgressChart({ history, loading, error, handle }) {
  const [activeIndex, setActiveIndex] = useState(null);

  const chart = useMemo(() => {
    if (!Array.isArray(history) || history.length === 0) return null;

    const ratings = history.map((d) => d.newRating);
    const minRating = Math.min(...ratings);
    const maxRating = Math.max(...ratings);

    const { ticks, low, high } = buildNiceTicks(minRating - 50, maxRating + 50);
    const plotW = VIEW_W - PAD.left - PAD.right;
    const plotH = VIEW_H - PAD.top - PAD.bottom;
    const range = Math.max(1, high - low);

    const points = history.map((item, idx) => {
      const x =
        history.length === 1
          ? PAD.left + plotW / 2
          : PAD.left + (idx / (history.length - 1)) * plotW;
      const y = PAD.top + (1 - (item.newRating - low) / range) * plotH;
      const delta =
        typeof item.oldRating === 'number' && idx > 0
          ? item.newRating - item.oldRating
          : null;
      return { ...item, idx, x, y, delta };
    });

    const linePath = points
      .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x.toFixed(2)} ${pt.y.toFixed(2)}`)
      .join(' ');

    const areaPath =
      points.length > 1
        ? `${linePath} L ${points[points.length - 1].x.toFixed(2)} ${(
            PAD.top + plotH
          ).toFixed(2)} L ${points[0].x.toFixed(2)} ${(PAD.top + plotH).toFixed(2)} Z`
        : '';

    let peakIdx = 0;
    for (let i = 1; i < points.length; i++) {
      if (points[i].newRating >= points[peakIdx].newRating) peakIdx = i;
    }

    return {
      points,
      ticks,
      low,
      high,
      plotW,
      plotH,
      linePath,
      areaPath,
      peakPoint: points[peakIdx],
      latestPoint: points[points.length - 1],
    };
  }, [history]);

  const inspected =
    chart && activeIndex !== null && chart.points[activeIndex]
      ? chart.points[activeIndex]
      : chart?.latestPoint || null;

  return (
    <article className="mt-6 border border-[var(--border)] bg-[var(--bg-card)] p-6 sm:p-8">
      <div className="flex flex-col justify-between gap-4 border-b border-[var(--border)] pb-5 sm:flex-row sm:items-end">
        <div>
          <div className="flex items-center gap-2 font-mono-tech text-[11px] tracking-widest text-[var(--accent-ink)] uppercase">
            <TrendingUp className="h-3.5 w-3.5" />
            <span>Rating Progression</span>
          </div>
          <h3 className="mt-1 font-display text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
            Codeforces Contest History
          </h3>
        </div>

        {chart && (
          <div className="flex flex-wrap items-center gap-4 font-mono-tech text-xs">
            <span className="text-[var(--text-secondary)]">
              Contests:{' '}
              <strong className="font-semibold text-[var(--text-primary)]">
                {chart.points.length}
              </strong>
            </span>
            <span className="text-[var(--text-secondary)]">
              Peak:{' '}
              <strong className="font-semibold text-[var(--accent-ink)]">
                {chart.peakPoint.newRating}
              </strong>
            </span>
            <span className="text-[var(--text-secondary)]">
              Latest:{' '}
              <strong className="font-semibold text-[var(--text-primary)]">
                {chart.latestPoint.newRating}
              </strong>
            </span>
          </div>
        )}
      </div>

      {/* Loading Skeleton */}
      {loading && (
        <div
          aria-busy="true"
          aria-label="Loading Codeforces rating graph"
          className="mt-6 flex h-56 animate-pulse items-center justify-center border border-[var(--border)] bg-[var(--bg-secondary)]"
        >
          <span className="font-mono-tech text-xs text-[var(--text-muted)]">
            Loading contest rating history...
          </span>
        </div>
      )}

      {/* Error / Empty Fallback */}
      {!loading && (error || !chart) && (
        <div className="mt-6 border border-[var(--border)] bg-[var(--bg-secondary)] p-6 text-center">
          <p className="font-mono-tech text-xs text-[var(--text-secondary)]">
            {error
              ? 'Contest rating history could not be loaded right now.'
              : `No rated contest history found for ${handle}.`}
          </p>
        </div>
      )}

      {/* Interactive Chart */}
      {!loading && !error && chart && (
        <div className="mt-6">
          {/* Active Contest Telemetry Bar */}
          {inspected && (
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border border-[var(--border)] bg-[var(--bg-secondary)] px-4 py-2.5 font-mono-tech text-xs">
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="h-2 w-2 shrink-0 rounded-full bg-[var(--accent)]" />
                <span className="truncate font-medium text-[var(--text-primary)]">
                  {inspected.contestName}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-[11px]">
                <span className="text-[var(--text-muted)]">{inspected.date}</span>
                {typeof inspected.rank === 'number' && (
                  <span className="text-[var(--text-secondary)]">
                    Rank <strong className="text-[var(--text-primary)]">#{inspected.rank}</strong>
                  </span>
                )}
                <span className="text-[var(--text-secondary)]">
                  Rating{' '}
                  <strong className="text-[var(--accent-ink)]">{inspected.newRating}</strong>
                  {inspected.delta !== null && (
                    <span className="ml-1 text-[var(--text-muted)]">
                      ({inspected.delta >= 0 ? `+${inspected.delta}` : inspected.delta})
                    </span>
                  )}
                </span>
              </div>
            </div>
          )}

          {/* Responsive SVG Line Chart */}
          <div className="w-full border border-[var(--border)] bg-[var(--bg-secondary)] p-2 sm:p-4">
            <svg
              viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
              role="img"
              aria-label={`Codeforces rating progression chart for ${handle} across ${chart.points.length} rated contests`}
              className="h-auto w-full overflow-visible select-none"
              onMouseLeave={() => setActiveIndex(null)}
            >
              <defs>
                <linearGradient id="cf-rating-area" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {/* Horizontal Gridlines + Y-axis labels */}
              {chart.ticks.map((tick) => {
                const y =
                  PAD.top +
                  (1 - (tick - chart.low) / Math.max(1, chart.high - chart.low)) * chart.plotH;
                return (
                  <g key={tick}>
                    <line
                      x1={PAD.left}
                      y1={y}
                      x2={VIEW_W - PAD.right}
                      y2={y}
                      stroke="var(--border)"
                      strokeDasharray={tick === 1200 ? '4 4' : undefined}
                      strokeWidth="1"
                    />
                    <text
                      x={PAD.left - 10}
                      y={y + 4}
                      textAnchor="end"
                      fill="var(--text-muted)"
                      fontSize="11"
                      fontFamily="'JetBrains Mono', monospace"
                    >
                      {tick}
                    </text>
                  </g>
                );
              })}

              {/* X-axis Start & Latest Date Labels */}
              <text
                x={PAD.left}
                y={VIEW_H - 8}
                textAnchor="start"
                fill="var(--text-muted)"
                fontSize="11"
                fontFamily="'JetBrains Mono', monospace"
              >
                {chart.points[0].date}
              </text>
              {chart.points.length > 1 && (
                <text
                  x={VIEW_W - PAD.right}
                  y={VIEW_H - 8}
                  textAnchor="end"
                  fill="var(--text-muted)"
                  fontSize="11"
                  fontFamily="'JetBrains Mono', monospace"
                >
                  {chart.latestPoint.date}
                </text>
              )}

              {/* Area Fill */}
              {chart.areaPath && <path d={chart.areaPath} fill="url(#cf-rating-area)" />}

              {/* Rating Line */}
              {chart.points.length > 1 && (
                <path
                  d={chart.linePath}
                  fill="none"
                  stroke="var(--accent-ink)"
                  strokeWidth="2.25"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
              )}

              {/* Active Vertical Guide */}
              {inspected && (
                <line
                  x1={inspected.x}
                  y1={PAD.top}
                  x2={inspected.x}
                  y2={PAD.top + chart.plotH}
                  stroke="var(--border-strong)"
                  strokeDasharray="3 3"
                  strokeWidth="1"
                />
              )}

              {/* Data Points with generous hit targets */}
              {chart.points.map((pt) => {
                const isSelected = inspected?.idx === pt.idx;
                const isPeak = pt.idx === chart.peakPoint.idx;
                return (
                  <g key={`${pt.contestId}-${pt.idx}`}>
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={isSelected ? 5.5 : isPeak ? 4 : 3}
                      fill={isSelected || isPeak ? 'var(--accent)' : 'var(--bg-card)'}
                      stroke="var(--accent-ink)"
                      strokeWidth={isSelected ? 2 : 1.5}
                    />
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={14}
                      fill="transparent"
                      tabIndex={0}
                      role="button"
                      data-cursor="interactive"
                      aria-label={`${pt.contestName}, ${pt.date}, rating ${pt.newRating}`}
                      onMouseEnter={() => setActiveIndex(pt.idx)}
                      onFocus={() => setActiveIndex(pt.idx)}
                      onBlur={() => setActiveIndex(null)}
                    />
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      )}
    </article>
  );
}
