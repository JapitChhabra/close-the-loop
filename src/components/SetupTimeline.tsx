import { motion } from 'framer-motion';
import { Calendar, Database, GitBranch, KeyRound } from 'lucide-react';
import { COLLECTION_STATS, RESEARCH_SETUP } from '../data/studyStats';
import { AnimatedCounter } from './AnimatedCounter';

export function SetupTimeline() {
  const beforeHumanPct =
    (COLLECTION_STATS.beforeCommentsHuman /
      COLLECTION_STATS.beforeCommentsTotal) *
    100;
  const afterHumanPct =
    (COLLECTION_STATS.afterCommentsHuman /
      COLLECTION_STATS.afterCommentsTotal) *
    100;

  return (
    <section id="setup" className="border-b border-zinc-200 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <div className="font-mono text-xs font-medium uppercase tracking-widest text-zinc-400">
            01 · Workflow Testbed
          </div>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl">
            I tested the workflow on{' '}
            <span className="font-mono">supabase/supabase</span>{' '}
            <span className="rounded-md border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-xl font-medium text-zinc-800 sm:text-2xl">
              v1.25.12
            </span>{' '}
            — here are the results
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base">
            This workflow can be run against any codebase, product, or release
            cycle. As a concrete testbed, I picked{' '}
            <code className="font-mono text-zinc-900">supabase/supabase</code>{' '}
            around its <code className="font-mono text-zinc-900">v1.25.12</code>{' '}
            release, collected two equal 30-day windows before and after the
            release, and matched participants by GitHub user ID and issue number.
          </p>
        </motion.div>

        {/* Parameter Grid */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-200 sm:grid-cols-2 lg:grid-cols-5"
        >
          {RESEARCH_SETUP.map((row, idx) => {
            const Icon =
              idx === 0
                ? GitBranch
                : idx === 4
                  ? KeyRound
                  : idx === 1
                    ? Database
                    : Calendar;
            return (
              <div key={row.parameter} className="bg-white p-5">
                <div className="flex items-center gap-1.5 text-xs text-zinc-400">
                  <Icon className="h-3.5 w-3.5" />
                  <span>{row.parameter}</span>
                </div>
                <div
                  className={`mt-2.5 text-sm font-semibold text-zinc-950 ${
                    row.mono ? 'font-mono' : ''
                  }`}
                >
                  {row.value}
                </div>
              </div>
            );
          })}
        </motion.div>

        {/* Timeline & Volume Comparison */}
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {/* Before Window Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="rounded-2xl border border-zinc-200 bg-zinc-50/40 p-6"
          >
            <div className="flex items-center justify-between border-b border-zinc-200 pb-4">
              <div>
                <div className="font-mono text-[11px] font-medium uppercase tracking-wider text-zinc-400">
                  Before v1.25.12
                </div>
                <div className="mt-0.5 text-base font-semibold text-zinc-950">
                  Nov 10 – Dec 9, 2025
                </div>
              </div>
              <span className="rounded-full border border-zinc-200 bg-white px-2.5 py-1 font-mono text-xs text-zinc-600">
                30 days
              </span>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-6">
              <div>
                <div className="text-xs text-zinc-500">Total comments</div>
                <div className="mt-1 text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl">
                  <AnimatedCounter value={COLLECTION_STATS.beforeCommentsTotal} />
                </div>
                <div className="mt-1 font-mono text-xs text-zinc-500">
                  <AnimatedCounter value={COLLECTION_STATS.beforeCommentsHuman} />{' '}
                  human comments
                </div>
              </div>

              <div>
                <div className="text-xs text-zinc-500">Unique human users</div>
                <div className="mt-1 text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl">
                  <AnimatedCounter value={COLLECTION_STATS.beforeUniqueUsers} />
                </div>
                <div className="mt-1 font-mono text-xs text-zinc-500">
                  Across {COLLECTION_STATS.totalIssuesInCohort} issues/PRs
                </div>
              </div>
            </div>

            {/* Animated Human vs Bot Stacked Bar */}
            <div className="mt-6">
              <div className="mb-2 flex items-center justify-between font-mono text-[11px] text-zinc-500">
                <span>
                  Human signal ({beforeHumanPct.toFixed(1)}%)
                </span>
                <span>
                  Bot / automated ({(100 - beforeHumanPct).toFixed(1)}%)
                </span>
              </div>
              <div className="flex h-3 w-full overflow-hidden rounded-full bg-zinc-200">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${beforeHumanPct}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full bg-zinc-950"
                />
              </div>
            </div>
          </motion.div>

          {/* After Window Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="rounded-2xl border border-zinc-200 bg-zinc-50/40 p-6"
          >
            <div className="flex items-center justify-between border-b border-zinc-200 pb-4">
              <div>
                <div className="font-mono text-[11px] font-medium uppercase tracking-wider text-zinc-400">
                  After v1.25.12
                </div>
                <div className="mt-0.5 text-base font-semibold text-zinc-950">
                  Dec 10, 2025 – Jan 8, 2026
                </div>
              </div>
              <span className="rounded-full border border-zinc-200 bg-white px-2.5 py-1 font-mono text-xs text-zinc-600">
                30 days
              </span>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-6">
              <div>
                <div className="text-xs text-zinc-500">Total comments</div>
                <div className="mt-1 text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl">
                  <AnimatedCounter value={COLLECTION_STATS.afterCommentsTotal} />
                </div>
                <div className="mt-1 font-mono text-xs text-zinc-500">
                  <AnimatedCounter value={COLLECTION_STATS.afterCommentsHuman} />{' '}
                  human comments
                </div>
              </div>

              <div>
                <div className="text-xs text-zinc-500">Unique human users</div>
                <div className="mt-1 text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl">
                  <AnimatedCounter value={COLLECTION_STATS.afterUniqueUsers} />
                </div>
                <div className="mt-1 font-mono text-xs text-zinc-500">
                  −49.5% human comment volume
                </div>
              </div>
            </div>

            {/* Animated Human vs Bot Stacked Bar */}
            <div className="mt-6">
              <div className="mb-2 flex items-center justify-between font-mono text-[11px] text-zinc-500">
                <span>
                  Human signal ({afterHumanPct.toFixed(1)}%)
                </span>
                <span>
                  Bot / automated ({(100 - afterHumanPct).toFixed(1)}%)
                </span>
              </div>
              <div className="flex h-3 w-full overflow-hidden rounded-full bg-zinc-200">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${afterHumanPct}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
                  className="h-full bg-zinc-950"
                />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Continuous 60-day visual ruler */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-6 rounded-2xl border border-zinc-200 bg-white px-5 py-4"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <span className="font-mono text-xs text-zinc-500">Nov 10, 2025</span>
            <div className="relative flex-1 sm:mx-6">
              <div className="h-1.5 w-full rounded-full bg-zinc-100">
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full w-1/2 origin-left rounded-l-full bg-zinc-900"
                />
              </div>
              <div className="mt-2 flex items-center justify-center">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-950 bg-zinc-950 px-3 py-0.5 font-mono text-[11px] font-medium text-white">
                  Release v1.25.12 · 829 pairs frozen
                </span>
              </div>
            </div>
            <span className="text-right font-mono text-xs text-zinc-500">
              Jan 8, 2026
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
