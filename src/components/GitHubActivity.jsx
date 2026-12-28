import { useEffect, useMemo, useState, useCallback } from "react";
import { m, useReducedMotion } from "framer-motion";
import { AlertCircle, ArrowUpRight, RefreshCw } from "lucide-react";
import { PROFILE } from "../data/profile";
import { fetchGitHubActivity } from "../services/codeforces";
import { formatDate } from "../utils/formatDate";
import BrandIcon from "./BrandIcon";

const LEVEL_COLORS = [
  "var(--heatmap-0)",
  "var(--heatmap-1)",
  "var(--heatmap-2)",
  "var(--heatmap-3)",
  "var(--heatmap-4)",
];

const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function getWeekMonthLabels(weeks) {
  const labels = new Array(weeks.length).fill("");
  let lastLabeledIdx = -4;

  for (let i = 0; i < weeks.length; i++) {
    const days = weeks[i].filter(Boolean);
    if (days.length === 0) continue;

    // Anchor month labels to the week containing the 1st of the month (or early week 0)
    const firstOfMonth = days.find((d) => d.date.slice(8, 10) === "01");
    const targetDay =
      firstOfMonth ||
      (i === 0 && Number(days[0].date.slice(8, 10)) <= 7 ? days[0] : null);

    if (!targetDay) continue;

    const month = Number(targetDay.date.slice(5, 7)) - 1;
    const isNearRightEdge = weeks.length - i < 2;
    if (!isNearRightEdge && i - lastLabeledIdx >= 3) {
      labels[i] = MONTH_NAMES[month] || "";
      lastLabeledIdx = i;
    }
  }
  return labels;
}

function groupIntoWeeks(contributions) {
  if (!contributions || contributions.length === 0) return [];
  const weeks = [];
  let currentWeek = [];

  const firstDate = new Date(contributions[0].date + "T00:00:00");
  const startDay = firstDate.getDay();
  for (let i = 0; i < startDay; i++) {
    currentWeek.push(null);
  }

  for (const day of contributions) {
    currentWeek.push(day);
    if (currentWeek.length === 7) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
  }

  if (currentWeek.length > 0) {
    while (currentWeek.length < 7) {
      currentWeek.push(null);
    }
    weeks.push(currentWeek);
  }

  return weeks;
}

export default function GitHubActivity() {
  const prefersReducedMotion = useReducedMotion();
  const [state, setState] = useState({
    loading: true,
    data: null,
    error: null,
  });
  const [hoveredDay, setHoveredDay] = useState(null);

  const loadGitHub = useCallback(async (forceRefresh = false) => {
    setState({ loading: true, data: null, error: null });
    try {
      const data = await fetchGitHubActivity(PROFILE.handles.github, {
        forceRefresh,
      });
      setState({ loading: false, data, error: null });
    } catch (err) {
      setState({
        loading: false,
        data: null,
        error: err?.message || "Unable to load GitHub contribution data",
      });
    }
  }, []);

  useEffect(() => {
    loadGitHub(false);
  }, [loadGitHub]);

  const weeks = useMemo(
    () => groupIntoWeeks(state.data?.contributions),
    [state.data?.contributions],
  );

  const monthLabels = useMemo(() => getWeekMonthLabels(weeks), [weeks]);

  return (
    <section
      id="github"
      className="border-b border-[var(--border)] bg-[var(--bg-secondary)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <m.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
        >
          <div className="mb-10 flex items-center gap-3 font-mono-tech text-xs tracking-[0.18em] text-[var(--accent-ink)] uppercase">
            <span>/* GITHUB ACTIVITY */</span>
            <span className="h-px flex-1 bg-[var(--border)]" />
          </div>

          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-5xl">
                Open-source rhythm
              </h2>
              <p className="mt-3 text-sm text-[var(--text-secondary)] sm:text-base">
                Tracking daily coding habits and repository activity on{" "}
                <span className="font-mono-tech text-[var(--text-primary)]">
                  @{PROFILE.handles.github}
                </span>
                .
              </p>
            </div>

            <a
              href={`https://github.com/${PROFILE.handles.github}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover-glow-btn group inline-flex w-fit items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-card)] px-4 py-2.5 font-mono-tech text-xs text-[var(--text-primary)]"
            >
              <BrandIcon
                name="GitHub"
                className="h-4 w-4 shrink-0 text-[var(--text-secondary)] transition-colors group-hover:text-[var(--accent-ink)]"
              />
              <span>View GitHub Profile</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-5 sm:p-8">
            {/* Top Header Row */}
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2 font-mono-tech text-xs">
              {state.data ? (
                <>
                  <span className="text-[var(--text-secondary)]">
                    <strong className="font-semibold text-[var(--accent-ink)]">
                      {state.data.totalLastYear}
                    </strong>{" "}
                    {state.data.totalLastYear === 1
                      ? "contribution"
                      : "contributions"}
                  </span>
                  {typeof state.data.publicRepos === "number" && (
                    <span className="text-[var(--text-secondary)]">
                      <strong className="font-semibold text-[var(--text-primary)]">
                        {state.data.publicRepos}
                      </strong>{" "}
                      {state.data.publicRepos === 1
                        ? "public repo"
                        : "public repos"}
                    </span>
                  )}
                </>
              ) : (
                <span className="text-[var(--text-muted)]">
                  GitHub Contribution Matrix
                </span>
              )}
            </div>

            {/* Loading State */}
            {state.loading && (
              <div
                aria-busy="true"
                aria-label="Loading GitHub contribution graph"
                className="flex h-36 animate-pulse items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)]"
              >
                <span className="font-mono-tech text-xs text-[var(--text-muted)]">
                  Fetching live contribution history...
                </span>
              </div>
            )}

            {/* Error Fallback */}
            {!state.loading && state.error && (
              <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] p-6">
                <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-ink)]" />
                    <div>
                      <p className="text-sm font-medium text-[var(--text-primary)]">
                        Live contribution graph is temporarily unavailable
                      </p>
                      <p className="mt-1 font-mono-tech text-xs text-[var(--text-muted)]">
                        {state.error} — visit GitHub directly to view full
                        activity.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => loadGitHub(true)}
                      className="hover-glow-btn inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-card)] px-3 py-2 font-mono-tech text-xs text-[var(--text-primary)]"
                    >
                      <RefreshCw className="h-3.5 w-3.5" />
                      <span>Retry</span>
                    </button>
                    <a
                      href={`https://github.com/${PROFILE.handles.github}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-transparent bg-[var(--accent)] px-3.5 py-2 font-mono-tech text-xs font-semibold text-[var(--accent-on-fill)] transition-colors hover:bg-[var(--accent-hover)]"
                    >
                      <span>Open GitHub</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            )}

            {/* Contribution Grid */}
            {!state.loading && state.data && weeks.length > 0 && (
              <>
                <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] p-3.5 sm:p-5">
                  <div className="overflow-x-auto pb-1">
                    <div
                      role="region"
                      aria-label={`GitHub contribution heatmap for ${PROFILE.handles.github} showing ${state.data.totalLastYear} contributions over the last year`}
                      style={{
                        gridTemplateColumns: `repeat(${weeks.length}, minmax(11px, 1fr))`,
                      }}
                      className="grid w-max min-w-full gap-[3px] py-0.5 sm:gap-1"
                    >
                      {weeks.map((week, wIdx) => (
                        <div key={wIdx} className="flex min-w-0 flex-col gap-[3px] sm:gap-1">
                          <div
                            aria-hidden="true"
                            className="relative mb-1 h-3.5 overflow-visible"
                          >
                            {monthLabels[wIdx] && (
                              <span className="absolute top-0 left-0 font-mono-tech text-[10px] leading-none whitespace-nowrap text-[var(--text-muted)]">
                                {monthLabels[wIdx]}
                              </span>
                            )}
                          </div>

                          {week.map((day, dIdx) => {
                            if (!day) {
                              return (
                                <span
                                  key={`empty-${wIdx}-${dIdx}`}
                                  className="aspect-square w-full bg-transparent"
                                  aria-hidden="true"
                                />
                              );
                            }

                            const level = Math.min(
                              4,
                              Math.max(0, day.level || 0),
                            );
                            return (
                              <button
                                key={day.date}
                                type="button"
                                onMouseEnter={() => setHoveredDay(day)}
                                onFocus={() => setHoveredDay(day)}
                                onMouseLeave={() => setHoveredDay(null)}
                                aria-label={`${day.count} contributions on ${formatDate(day.date)}`}
                                style={{ backgroundColor: LEVEL_COLORS[level] }}
                                className="aspect-square w-full rounded-[3px] border border-black/15 transition-transform hover:scale-125 focus-visible:scale-125"
                              />
                            );
                          })}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer: Hover Inspector (Left) & Legend (Right) */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 font-mono-tech text-[11px] text-[var(--text-muted)]">
                  <div className="text-[var(--text-secondary)]">
                    {hoveredDay ? (
                      <span>
                        <strong className="text-[var(--accent-ink)]">
                          {hoveredDay.count}
                        </strong>{" "}
                        {hoveredDay.count === 1
                          ? "contribution"
                          : "contributions"}{" "}
                        on {formatDate(hoveredDay.date)}
                      </span>
                    ) : (
                      <span>Hover a cell to inspect date</span>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5">
                    <span>Less</span>
                    {LEVEL_COLORS.map((color, idx) => (
                      <span
                        key={idx}
                        aria-hidden="true"
                        style={{ backgroundColor: color }}
                        className="inline-block h-3 w-3 rounded-[3px] border border-black/15"
                      />
                    ))}
                    <span>More</span>
                  </div>
                </div>
              </>
            )}
          </div>
        </m.div>
      </div>
    </section>
  );
}
