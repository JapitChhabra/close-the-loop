import { motion } from 'framer-motion';
import { ArrowRight, GitPullRequest, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  MANUAL_REVIEW_METRICS,
  OUTCOME_STATS,
  STRONGEST_EXAMPLES,
} from '../data/studyStats';
import { AnimatedCounter } from './AnimatedCounter';

export function ManualReviewSection() {
  const outcomeLookup = Object.fromEntries(OUTCOME_STATS.map((o) => [o.key, o]));

  return (
    <section id="review" className="border-b border-zinc-200 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div className="max-w-2xl">
            <div className="font-mono text-xs font-medium uppercase tracking-widest text-zinc-400">
              05 · Manual Review &amp; Strongest Evidence
            </div>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl">
              Inspecting all 23 returning pairs by hand
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base">
              I audited every returning pair manually to verify authorship,
              separate pull requests from product feedback, and evaluate whether
              the post-<code className="font-mono text-zinc-900">v1.25.12</code>{' '}
              follow-up confirmed a fix or an ongoing bug.
            </p>
          </div>

          <Link
            to="/evidence"
            className="inline-flex w-fit items-center gap-2 rounded-lg bg-zinc-950 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-800"
          >
            Open Evidence Explorer (23)
            <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>

        {/* Review Summary Strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5"
        >
          {[
            { label: 'Total returning pairs', value: MANUAL_REVIEW_METRICS.totalReturningPairs, note: '100% manually reviewed' },
            { label: 'Original reporter pairs', value: MANUAL_REVIEW_METRICS.originalReporterPairs, note: '30.4% of returning pairs' },
            { label: 'Other participant pairs', value: MANUAL_REVIEW_METRICS.otherParticipantPairs, note: 'Contributors, maintainers, users' },
            { label: 'Distinct issue numbers', value: MANUAL_REVIEW_METRICS.distinctIssues, note: '13 distinct returning users' },
            { label: 'Product-feedback cohort', value: MANUAL_REVIEW_METRICS.productFeedbackReturningPairs, note: '4 associated PRs excluded' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-zinc-200 bg-zinc-50/50 p-4"
            >
              <div className="text-xs text-zinc-500">{stat.label}</div>
              <div className="mt-2 text-2xl font-semibold text-zinc-950">
                <AnimatedCounter value={stat.value} />
              </div>
              <div className="mt-1 font-mono text-[11px] text-zinc-400">
                {stat.note}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Reporter Split + PR Exclusion Pills */}
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-zinc-200 bg-white p-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-medium text-zinc-700">
                <Users className="h-4 w-4 text-zinc-400" />
                <span>Reporter vs. Other Participant Split (23 pairs)</span>
              </div>
              <span className="font-mono text-xs text-zinc-500">7 vs 16</span>
            </div>
            <div className="mt-4 flex h-3 w-full overflow-hidden rounded-full bg-zinc-100">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${(7 / 23) * 100}%` }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="h-full bg-zinc-950"
              />
            </div>
            <div className="mt-2.5 flex justify-between font-mono text-[11px] text-zinc-500">
              <span>7 Original reporters (30.4%)</span>
              <span>16 Other participants (69.6%)</span>
            </div>
          </div>

          <div className="rounded-xl border border-zinc-200 bg-white p-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-medium text-zinc-700">
                <GitPullRequest className="h-4 w-4 text-zinc-400" />
                <span>4 Returning Pairs Excluded as Pull Requests</span>
              </div>
              <span className="font-mono text-xs text-zinc-500">23 − 4 = 19</span>
            </div>
            <div className="mt-3.5 flex flex-wrap gap-2">
              {MANUAL_REVIEW_METRICS.prPairs.map((pr) => (
                <Link
                  key={pr}
                  to={`/evidence?issue=${pr}`}
                  className="rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-xs text-zinc-700 transition-colors hover:border-zinc-950 hover:text-zinc-950"
                >
                  #{pr}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Strongest Examples */}
        <div className="mt-10">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-base font-semibold text-zinc-950">
              Strongest Examples
            </h3>
            <span className="font-mono text-xs text-zinc-400">
              Click any row to inspect full Before/After thread
            </span>
          </div>

          <div className="divide-y divide-zinc-200 overflow-hidden rounded-2xl border border-zinc-200 bg-white">
            {STRONGEST_EXAMPLES.map((ex, idx) => {
              const badge = outcomeLookup[ex.outcome];
              return (
                <motion.div
                  key={`${ex.issueNumber}-${ex.participant}`}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                >
                  <Link
                    to={`/evidence?issue=${ex.issueNumber}&user=${encodeURIComponent(ex.participant)}`}
                    className="group grid items-center gap-3 p-4 transition-colors hover:bg-zinc-50 sm:grid-cols-[100px_140px_190px_1fr_auto] sm:px-6"
                  >
                    <div className="font-mono text-sm font-semibold text-zinc-950">
                      #{ex.issueNumber}
                    </div>
                    <div className="font-mono text-xs text-zinc-600">
                      @{ex.participant}
                    </div>
                    <div>
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${badge.badgeBg} ${badge.badgeText} ${badge.borderColor}`}
                      >
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: badge.dotColor }}
                        />
                        {ex.result}
                      </span>
                    </div>
                    <div className="text-xs leading-relaxed text-zinc-500">
                      {ex.summary}
                    </div>
                    <div className="flex items-center justify-end text-xs font-medium text-zinc-400 transition-colors group-hover:text-zinc-950">
                      Inspect <ArrowRight className="ml-1 h-3.5 w-3.5" />
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
