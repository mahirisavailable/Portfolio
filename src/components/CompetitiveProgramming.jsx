import { useEffect, useState, useCallback } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { AlertCircle, ArrowUpRight, RefreshCw, Terminal } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { fetchCodeforcesStats, fetchLeetCodeStats } from '../services/codeforces';
import RatingProgressChart from './RatingProgressChart';

function StatCell({ label, value }) {
  return (
    <div className="border border-[var(--border)] bg-[var(--bg-secondary)] p-4">
      <dt className="font-mono-tech text-[11px] tracking-wider text-[var(--text-muted)] uppercase">
        {label}
      </dt>
      <dd className="mt-1.5 font-display text-xl font-bold tracking-tight text-[var(--text-primary)] capitalize sm:text-2xl">
        {value ?? '—'}
      </dd>
    </div>
  );
}

function StatCell2({ label, value }) {
  return (
    <div className="border border-[var(--border)] bg-[var(--bg-secondary)] p-4">
      <dt className="font-mono-tech text-[11px] tracking-wider text-[var(--text-muted)] uppercase">
        {label}
      </dt>
      <dd className="mt-1 font-display text-2xl font-bold text-[var(--accent-ink)] capitalize sm:text-2xl">
        {value ?? '—'}
      </dd>
    </div>
  );
}

function PanelSkeleton() {
  return (
    <div className="grid grid-cols-2 gap-3" aria-busy="true" aria-label="Loading statistics">
      {[0, 1, 2, 3].map((i) => (
        <div
          key={i}
          className="h-[78px] animate-pulse border border-[var(--border)] bg-[var(--bg-secondary)] p-4"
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

  const [cfState, setCfState] = useState({ loading: true, data: null, error: null });
  const [lcState, setLcState] = useState({ loading: true, data: null });

  const loadCodeforces = useCallback(async () => {
    setCfState({ loading: true, data: null, error: null });
    try {
      const data = await fetchCodeforcesStats(PROFILE.handles.codeforces);
      setCfState({ loading: false, data, error: null });
    } catch (err) {
      setCfState({
        loading: false,
        data: null,
        error: err?.message || 'Unable to reach Codeforces API',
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
            error: err?.message || 'Unable to reach Codeforces API',
          });
        }
      }

      const lc = await fetchLeetCodeStats(PROFILE.handles.leetcode);
      if (!cancelled) {
        setLcState({ loading: false, data: lc });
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
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
        >
          <div className="mb-10 flex items-center gap-3 font-mono-tech text-xs tracking-[0.18em] text-[var(--accent-ink)] uppercase">
            <span>05 // COMPETITIVE PROGRAMMING</span>
            <span className="h-px flex-1 bg-[var(--border)]" />
          </div>

          <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-5xl">
                Tracking ratings, practice milestones, and algorithmic progress.
              </h2>
              <p className="mt-3 text-base text-[var(--text-secondary)] sm:text-lg">
                Problem-solving is a journey, not a destination.
              </p>
            </div>
            <span className="font-mono-tech text-xs text-[var(--text-muted)]">
              Live public API telemetry · No fabricated metrics
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Codeforces Panel */}
            <article className="flex flex-col justify-between border border-[var(--border)] bg-[var(--bg-card)] p-6 sm:p-8">
              <div>
                <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] pb-5">
                  <div>
                    <span className="font-mono-tech text-[11px] tracking-widest text-[var(--accent-ink)] uppercase">
                      Platform 01
                    </span>
                    <h3 className="mt-1 font-display text-2xl font-bold text-[var(--text-primary)]">
                      Codeforces
                    </h3>
                    <p className="mt-1 font-mono-tech text-xs text-[var(--text-secondary)]">
                      handle: <span className="text-[var(--text-primary)]">{PROFILE.handles.codeforces}</span>
                    </p>
                  </div>

                  <a
                    href={`https://codeforces.com/profile/${PROFILE.handles.codeforces}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-3 py-1.5 font-mono-tech text-xs text-[var(--text-primary)] transition-colors hover:border-[var(--accent-ink)] hover:text-[var(--accent-ink)]"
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
                              className="inline-flex items-center gap-1.5 border border-[var(--border-strong)] px-3 py-1.5 font-mono-tech text-xs text-[var(--text-primary)] hover:border-[var(--accent-ink)]"
                            >
                              <RefreshCw className="h-3 w-3" />
                              <span>Retry</span>
                            </button>
                            <a
                              href={`https://codeforces.com/profile/${PROFILE.handles.codeforces}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 bg-[var(--accent)] px-3 py-1.5 font-mono-tech text-xs font-semibold text-[var(--accent-on-fill)]"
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
                    <dl className="grid grid-cols-2 gap-3">
                      <StatCell
                        label="Current Rating"
                        value={cfState.data.rating ?? 'Unrated'}
                      />
                      <StatCell2
                        label="Max Rating"
                        value={cfState.data.maxRating ?? 'Unrated'}
                      />
                      <StatCell
                        label="Current Rank"
                        value={cfState.data.rank ?? 'Unrated'}
                      />
                      <StatCell2
                        label="Max Rank"
                        value={cfState.data.maxRank ?? 'Unrated'}
                      />
                      {typeof cfState.data.solvedCount === 'number' && (
                        <div className="col-span-2 border border-[var(--border)] bg-[var(--bg-secondary)] p-4">
                          <dt className="font-mono-tech text-[11px] tracking-wider text-[var(--text-muted)] uppercase">
                            Solved Problems
                          </dt>
                          <dd className="mt-1.5 font-display text-xl font-bold tracking-tight text-[var(--text-primary)] capitalize sm:text-2xl">
                            {cfState.data.solvedCount}
                          </dd>
                        </div>
                      )}
                    </dl>
                  )}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[var(--border)] pt-4 font-mono-tech text-[11px] text-[var(--text-muted)]">
                <span>Source: codeforces.com/api</span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                  Public API
                </span>
              </div>
            </article>

            {/* LeetCode Panel */}
            <article className="flex flex-col justify-between border border-[var(--border)] bg-[var(--bg-card)] p-6 sm:p-8">
              <div>
                <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] pb-5">
                  <div>
                    <span className="font-mono-tech text-[11px] tracking-widest text-[var(--accent-ink)] uppercase">
                      Platform 02
                    </span>
                    <h3 className="mt-1 font-display text-2xl font-bold text-[var(--text-primary)]">
                      LeetCode
                    </h3>
                    <p className="mt-1 font-mono-tech text-xs text-[var(--text-secondary)]">
                      username: <span className="text-[var(--text-primary)]">{PROFILE.handles.leetcode}</span>
                    </p>
                  </div>

                  <a
                    href={`https://leetcode.com/u/${PROFILE.handles.leetcode}/`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-3 py-1.5 font-mono-tech text-xs text-[var(--text-primary)] transition-colors hover:border-[var(--accent-ink)] hover:text-[var(--accent-ink)]"
                  >
                    <span>Profile</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>

                <div className="mt-6">
                  {lcState.loading && <PanelSkeleton />}

                  {!lcState.loading && lcState.data ? (
                    <dl className="grid grid-cols-2 gap-3">
                      <StatCell2
                        label="Total Solved"
                        value={lcState.data.totalSolved}
                      />
                      <StatCell
                        label="Easy"
                        value={lcState.data.easySolved}
                      />
                      <StatCell
                        label="Medium"
                        value={lcState.data.mediumSolved}
                      />
                      <StatCell
                        label="Hard"
                        value={lcState.data.hardSolved}
                      />
                    </dl>
                  ) : null}

                  {!lcState.loading && !lcState.data && (
                    <div className="border border-[var(--border)] bg-[var(--bg-secondary)] p-5">
                      <div className="flex items-start gap-3">
                        <Terminal className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-ink)]" />
                        <div>
                          <p className="text-sm font-medium text-[var(--text-primary)]">
                            View live problem-solving activity on LeetCode
                          </p>
                          <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                            LeetCode does not expose an unauthenticated browser-accessible public API
                            without CORS restrictions. To avoid displaying unverified numbers, no
                            synthetic counts are shown.
                          </p>
                          <a
                            href={`https://leetcode.com/u/${PROFILE.handles.leetcode}/`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-4 inline-flex items-center gap-1.5 bg-[var(--accent)] px-4 py-2 font-mono-tech text-xs font-semibold text-[var(--accent-on-fill)] transition-colors hover:bg-[var(--accent-hover)]"
                          >
                            <span>Open LeetCode Profile</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[var(--border)] pt-4 font-mono-tech text-[11px] text-[var(--text-muted)]">
                <span>leetcode.com/u/{PROFILE.handles.leetcode}</span>
                <span>DSA &amp; Interview Prep</span>
              </div>
            </article>
          </div>

          <RatingProgressChart
            history={cfState.data?.ratingHistory}
            loading={cfState.loading}
            error={cfState.error}
            handle={PROFILE.handles.codeforces}
          />
        </motion.div>
      </div>
    </section>
  );
}
