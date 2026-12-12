import { Suspense, lazy, useEffect, useState, useCallback } from "react";
import { m, useReducedMotion } from "framer-motion";
import { AlertCircle, ArrowUpRight, RefreshCw, Trophy } from "lucide-react";
import { PROFILE } from "../data/profile";
import { fetchCodeforcesStats } from "../services/codeforces";
import BrandIcon from "./BrandIcon";

const RatingProgressChart = lazy(() => import("./RatingProgressChart"));

function StatCell({ label, value, highlight = false, capitalizeValue = true }) {
  return (
    <div className="min-w-0 border border-[var(--border)] bg-[var(--bg-secondary)] p-3.5 sm:p-4">
      <dt className="font-mono-tech text-[11px] tracking-wider text-[var(--text-muted)] uppercase">
        {label}
      </dt>
      <dd
        className={`mt-1.5 font-display text-lg font-bold tracking-tight break-words sm:text-xl lg:text-2xl ${
          capitalizeValue ? "capitalize" : ""
        } ${highlight ? "text-[var(--accent-ink)]" : "text-[var(--text-primary)]"}`}
      >
        {value ?? "—"}
      </dd>
    </div>
  );
}

function PanelSkeleton() {
  return (
    <div
      className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6"
      aria-busy="true"
      aria-label="Loading Codeforces statistics"
    >
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <div
          key={i}
          className="h-[82px] animate-pulse border border-[var(--border)] bg-[var(--bg-secondary)] p-4"
        >
          <div className="h-2.5 w-16 bg-[var(--border)]" />
          <div className="mt-3 h-5 w-20 bg-[var(--border-strong)]" />
        </div>
      ))}
    </div>
  );
}

export default function CompetitiveProgramming() {
  const prefersReducedMotion = useReducedMotion();

  const [cfState, setCfState] = useState({
    loading: true,
    data: null,
    error: null,
  });

  const loadCodeforces = useCallback(async () => {
    setCfState({ loading: true, data: null, error: null });
    try {
      const data = await fetchCodeforcesStats(PROFILE.handles.codeforces, {
        forceRefresh: true,
      });
      setCfState({ loading: false, data, error: null });
    } catch (err) {
      setCfState({
        loading: false,
        data: null,
        error: err?.message || "Unable to reach Codeforces API",
      });
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function init() {
      try {
        const cf = await fetchCodeforcesStats(PROFILE.handles.codeforces);
        if (!cancelled) setCfState({ loading: false, data: cf, error: null });
      } catch (err) {
        if (!cancelled) {
          setCfState({
            loading: false,
            data: null,
            error: err?.message || "Unable to reach Codeforces API",
          });
        }
      }
    }

    init();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section
      id="cp"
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
            <span>/* COMPETITIVE PROGRAMMING */</span>
            <span className="h-px flex-1 bg-[var(--border)]" />
          </div>

          <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-5xl">
                Algorithms under the clock
              </h2>
              <p className="mt-3 text-base text-[var(--text-secondary)] sm:text-lg">
                Tracking ratings, practice milestones, and algorithmic progress
              </p>
            </div>
          </div>

          {/* Primary Codeforces Profile & Rating Graph Panel */}
          <article className="flex min-w-0 flex-col justify-between border border-[var(--border)] bg-[var(--bg-card)] p-5 sm:p-8">
            <div>
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--border)] pb-5 sm:gap-4">
                <div className="min-w-0">
                  <span className="font-mono-tech text-[11px] tracking-widest text-[var(--accent-ink)] uppercase">
                    Primary Judge
                  </span>
                  <h3 className="mt-1 flex items-center gap-2 font-display text-xl font-bold text-[var(--text-primary)] sm:gap-2.5 sm:text-2xl">
                    <BrandIcon
                      name="Codeforces"
                      className="h-5 w-5 shrink-0 text-[var(--text-secondary)] sm:h-6 sm:w-6"
                    />
                    <span>Codeforces</span>
                  </h3>
                  <p className="mt-1 font-mono-tech text-xs text-[var(--text-secondary)]">
                    handle:{" "}
                    <span className="text-[var(--text-primary)]">
                      {PROFILE.handles.codeforces}
                    </span>
                  </p>
                </div>

                <a
                  href={`https://codeforces.com/profile/${PROFILE.handles.codeforces}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-3 py-1.5 font-mono-tech text-xs text-[var(--text-primary)] transition-colors hover:border-[var(--accent-ink)] hover:text-[var(--accent-ink)]"
                >
                  <span>Profile</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>

              <div className="mt-6">
                {cfState.loading && <PanelSkeleton />}

                {!cfState.loading && cfState.error && (
                  <div className="border border-[var(--border)] bg-[var(--bg-secondary)] p-5">
                    <div className="flex items-start gap-3">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-ink)]" />
                      <div>
                        <p className="text-sm font-medium text-[var(--text-primary)]">
                          Could not load live Codeforces statistics
                        </p>
                        <p className="mt-1 font-mono-tech text-xs text-[var(--text-muted)]">
                          {cfState.error}
                        </p>
                        <div className="mt-4 flex flex-wrap gap-3">
                          <button
                            type="button"
                            onClick={loadCodeforces}
                            className="inline-flex items-center gap-1.5 border border-[var(--border-strong)] bg-[var(--bg-card)] px-3 py-1.5 font-mono-tech text-xs text-[var(--text-primary)] transition-colors hover:border-[var(--accent-ink)] hover:text-[var(--accent-ink)]"
                          >
                            <RefreshCw className="h-3 w-3" />
                            <span>Retry</span>
                          </button>
                          <a
                            href={`https://codeforces.com/profile/${PROFILE.handles.codeforces}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 border border-transparent bg-[var(--accent)] px-3 py-1.5 font-mono-tech text-xs font-semibold text-[var(--accent-on-fill)] transition-colors hover:bg-[var(--accent-hover)]"
                          >
                            <span>Open Codeforces Profile</span>
                            <ArrowUpRight className="h-3 w-3" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {!cfState.loading && cfState.data && (
                  <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
                    <StatCell
                      label="Current Rating"
                      value={cfState.data.rating ?? "Unrated"}
                    />
                    <StatCell
                      label="Max Rating"
                      value={cfState.data.maxRating ?? "Unrated"}
                      highlight
                    />
                    <StatCell
                      label="Current Rank"
                      value={cfState.data.rank ?? "Unrated"}
                    />
                    <StatCell
                      label="Max Rank"
                      value={cfState.data.maxRank ?? "Unrated"}
                      highlight
                    />
                    <StatCell
                      label="Solved Problems"
                      value={
                        typeof cfState.data.solvedCount === "number"
                          ? cfState.data.solvedCount
                          : "—"
                      }
                    />
                    <StatCell
                      label="Contests"
                      value={
                        Array.isArray(cfState.data.ratingHistory)
                          ? cfState.data.ratingHistory.length
                          : "—"
                      }
                    />
                  </dl>
                )}
              </div>
              {/* Codeforces Rating Progress Graph */}
              {!cfState.error && (
                <Suspense
                  fallback={
                    <div className="mt-7 border-t border-[var(--border)] pt-6">
                      <div className="h-56 animate-pulse border border-[var(--border)] bg-[var(--bg-secondary)]" />
                    </div>
                  }
                >
                  <RatingProgressChart
                    history={cfState.data?.ratingHistory}
                    loading={cfState.loading}
                    error={cfState.error}
                    handle={PROFILE.handles.codeforces}
                  />
                </Suspense>
              )}
            </div>

            <div className="mt-6 flex items-center justify-between gap-2 border-t border-[var(--border)] pt-4 font-mono-tech text-[11px] text-[var(--text-muted)]">
              <span>Source: codeforces.com/api</span>
              <span className="inline-flex shrink-0 items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                Public API
              </span>
            </div>
          </article>

          {/* Contest Milestones */}
          <div className="mt-10">
            <div className="mb-5 flex items-center justify-between">
              <h3 className="font-mono-tech text-xs tracking-[0.16em] text-[var(--text-muted)] uppercase">
                Contest Milestones
              </h3>
              <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                Verified Official Standings
              </span>
            </div>

            <div className="space-y-4">
              {PROFILE.cpAchievements.map((item) => (
                <article
                  key={item.title}
                  className="border border-[var(--border)] bg-[var(--bg-card)] p-6 sm:p-8"
                >
                  <div className="flex flex-col justify-between gap-4 border-b border-[var(--border)] pb-5 sm:flex-row sm:items-start">
                    <div>
                      <div className="flex items-center gap-2 font-mono-tech text-[11px] tracking-widest text-[var(--accent-ink)] uppercase">
                        <Trophy className="h-3.5 w-3.5" />
                        <span>{item.badge}</span>
                      </div>
                      <h4 className="mt-2 font-display text-xl font-bold tracking-tight text-[var(--text-primary)] sm:text-2xl">
                        {item.title}
                      </h4>
                      <p className="mt-1.5 font-mono-tech text-xs text-[var(--text-secondary)]">
                        {item.subtitle || item.institution}
                      </p>
                    </div>

                    {item.verificationUrl && (
                      <a
                        href={item.verificationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-fit shrink-0 items-center gap-1.5 border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-3.5 py-2 font-mono-tech text-xs text-[var(--text-primary)] transition-colors hover:border-[var(--accent-ink)] hover:text-[var(--accent-ink)]"
                      >
                        <span>
                          {item.verificationLabel || "Verify Standings"}
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>

                  <dl className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <StatCell
                      label="Team"
                      value={item.team}
                      capitalizeValue={false}
                    />
                    <StatCell
                      label="Position"
                      value={item.rank}
                      highlight
                      capitalizeValue={false}
                    />
                    <StatCell
                      label="Field Size"
                      value={item.participants}
                      capitalizeValue={false}
                    />
                  </dl>
                </article>
              ))}
            </div>
          </div>

          {/* Other Competitive Programming Profiles */}
          <div className="mt-10">
            <div className="mb-5 flex items-center justify-between">
              <h3 className="font-mono-tech text-xs tracking-[0.16em] text-[var(--text-muted)] uppercase">
                Other CP Profiles
              </h3>
              <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                Online Judges &amp; Practice Platforms
              </span>
            </div>

            <div className="grid grid-cols-1 gap-px border border-[var(--border)] bg-[var(--border)] sm:grid-cols-2 lg:grid-cols-4">
              {PROFILE.otherCpProfiles.map((platform) => (
                <a
                  key={platform.name}
                  href={platform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between bg-[var(--bg-card)] p-6 transition-colors duration-200 hover:bg-[var(--bg-elevated)]"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tech text-[11px] text-[var(--accent-ink)]">
                        {platform.index}
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-ink)]" />
                    </div>

                    <h4 className="mt-4 flex items-center gap-2 font-display text-lg font-semibold text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-ink)]">
                      <BrandIcon
                        name={platform.name}
                        className="h-5 w-5 shrink-0 text-[var(--text-secondary)] transition-colors group-hover:text-[var(--accent-ink)]"
                      />
                      <span>{platform.name}</span>
                    </h4>

                    <p className="mt-1 font-mono-tech text-xs text-[var(--text-secondary)]">
                      @{platform.handle}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-[var(--border)] pt-3.5 font-mono-tech text-[11px] text-[var(--text-muted)]">
                    {platform.focus}
                  </div>
                </a>
              ))}
            </div>
          </div>
        </m.div>
      </div>
    </section>
  );
}
