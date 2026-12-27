import { useState } from 'react';
import { motion } from 'framer-motion';
import { COHORT_RETURN_STATS } from '../data/studyStats';
import { AnimatedCounter } from './AnimatedCounter';

type ViewMode = 'pair' | 'user';

export function CohortFlowDiagram() {
  const [hoveredBranch, setHoveredBranch] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>('pair');

  return (
    <section id="funnel" className="border-b border-zinc-200 bg-zinc-50/40 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="flex flex-col justify-between gap-4 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <div className="font-mono text-xs font-medium uppercase tracking-widest text-zinc-400">
              02 · Cohort Funnel &amp; PR Exclusions
            </div>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl">
              From 829 frozen pairs to 19 product-feedback follow-ups
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base">
              I froze <strong className="font-medium text-zinc-950">829</strong>{' '}
              unique issue–user pairs before <code className="font-mono text-zinc-900">v1.25.12</code>, excluded{' '}
              <strong className="font-medium text-zinc-950">495</strong> pull
              request pairs to isolate product feedback, and tracked same-issue
              returns after the release.
            </p>
          </div>
        </motion.div>

        {/* Animated SVG Sankey / Cohort Flow */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55 }}
          className="mt-10 rounded-2xl border border-zinc-200 bg-white p-5 sm:p-8"
        >
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div className="font-mono text-xs text-zinc-500">
              Interactive Cohort Attribution Flow (hover branches to isolate)
            </div>
            <div className="flex flex-wrap items-center gap-4 font-mono text-[11px] text-zinc-500">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-zinc-950" /> Product feedback
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-zinc-300" /> Excluded / No follow-up
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-emerald-600" /> Returning follow-up
              </span>
            </div>
          </div>

          {/* Desktop/Tablet SVG Flow */}
          <div className="hidden md:block">
            <svg
              viewBox="0 0 920 310"
              className="h-auto w-full overflow-visible"
              role="img"
              aria-label="Cohort flow from 829 frozen pairs to 334 product feedback pairs and 19 returning pairs"
            >
              {/* Stage 1 -> Stage 2 PR (495) */}
              <motion.path
                d="M 200 115 C 310 115, 310 62, 410 62"
                fill="none"
                stroke="#e4e4e7"
                strokeWidth="36"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                opacity={hoveredBranch && hoveredBranch !== 'pr' ? 0.3 : 1}
                onMouseEnter={() => setHoveredBranch('pr')}
                onMouseLeave={() => setHoveredBranch(null)}
                className="cursor-pointer transition-opacity"
              />
              {/* Stage 1 -> Stage 2 Product Feedback (334) */}
              <motion.path
                d="M 200 165 C 310 165, 310 218, 410 218"
                fill="none"
                stroke="#18181b"
                strokeWidth="26"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
                opacity={
                  hoveredBranch && hoveredBranch !== 'pf' && hoveredBranch !== 'pf_ret' && hoveredBranch !== 'pf_none'
                    ? 0.25
                    : 1
                }
                onMouseEnter={() => setHoveredBranch('pf')}
                onMouseLeave={() => setHoveredBranch(null)}
                className="cursor-pointer transition-opacity"
              />

              {/* Stage 2 PR -> Stage 3 PR returning (4) */}
              <motion.path
                d="M 590 46 C 660 46, 660 32, 730 32"
                fill="none"
                stroke="#a1a1aa"
                strokeWidth="4"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
                opacity={hoveredBranch && hoveredBranch !== 'pr' ? 0.25 : 1}
              />
              {/* Stage 2 PR -> Stage 3 PR no follow-up (491) */}
              <motion.path
                d="M 590 68 C 660 68, 660 92, 730 92"
                fill="none"
                stroke="#e4e4e7"
                strokeWidth="28"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.35 }}
                opacity={hoveredBranch && hoveredBranch !== 'pr' ? 0.25 : 1}
              />

              {/* Stage 2 PF -> Stage 3 PF returning (19) */}
              <motion.path
                d="M 590 202 C 660 202, 660 176, 730 176"
                fill="none"
                stroke="#059669"
                strokeWidth="7"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4 }}
                opacity={hoveredBranch && hoveredBranch !== 'pf_ret' && hoveredBranch !== 'pf' ? 0.25 : 1}
                onMouseEnter={() => setHoveredBranch('pf_ret')}
                onMouseLeave={() => setHoveredBranch(null)}
                className="cursor-pointer"
              />
              {/* Stage 2 PF -> Stage 3 PF no follow-up (315) */}
              <motion.path
                d="M 590 226 C 660 226, 660 256, 730 256"
                fill="none"
                stroke="#d4d4d8"
                strokeWidth="22"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.45 }}
                opacity={hoveredBranch && hoveredBranch !== 'pf_none' && hoveredBranch !== 'pf' ? 0.25 : 1}
                onMouseEnter={() => setHoveredBranch('pf_none')}
                onMouseLeave={() => setHoveredBranch(null)}
                className="cursor-pointer"
              />

              {/* Node 1: 829 Frozen Pairs */}
              <g transform="translate(20, 82)">
                <rect width="180" height="114" rx="12" fill="#09090b" />
                <text x="16" y="28" fill="#a1a1aa" fontSize="11" fontFamily="JetBrains Mono, monospace">
                  FROZEN COHORT
                </text>
                <text x="16" y="64" fill="#ffffff" fontSize="30" fontWeight="600" fontFamily="Inter, sans-serif">
                  829
                </text>
                <text x="16" y="88" fill="#d4d4d8" fontSize="11" fontFamily="Inter, sans-serif">
                  issue–user pairs (100%)
                </text>
              </g>

              {/* Node 2A: PRs Excluded (495) */}
              <g
                transform="translate(410, 20)"
                onMouseEnter={() => setHoveredBranch('pr')}
                onMouseLeave={() => setHoveredBranch(null)}
                className="cursor-pointer"
              >
                <rect
                  width="180"
                  height="84"
                  rx="12"
                  fill="#fafafa"
                  stroke={hoveredBranch === 'pr' ? '#09090b' : '#e4e4e7'}
                  strokeWidth="1.5"
                />
                <text x="16" y="26" fill="#71717a" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
                  PULL REQUESTS (EXCL.)
                </text>
                <text x="16" y="54" fill="#09090b" fontSize="24" fontWeight="600">
                  495
                </text>
                <text x="72" y="54" fill="#71717a" fontSize="12" fontFamily="JetBrains Mono, monospace">
                  (59.7%)
                </text>
                <text x="16" y="72" fill="#71717a" fontSize="10.5">
                  4 returning · 491 silent
                </text>
              </g>

              {/* Node 2B: Product Feedback (334) */}
              <g
                transform="translate(410, 174)"
                onMouseEnter={() => setHoveredBranch('pf')}
                onMouseLeave={() => setHoveredBranch(null)}
                className="cursor-pointer"
              >
                <rect
                  width="180"
                  height="92"
                  rx="12"
                  fill="#ffffff"
                  stroke="#09090b"
                  strokeWidth="1.5"
                />
                <text x="16" y="26" fill="#52525b" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
                  PRODUCT FEEDBACK
                </text>
                <text x="16" y="56" fill="#09090b" fontSize="26" fontWeight="600">
                  334
                </text>
                <text x="72" y="56" fill="#52525b" fontSize="12" fontFamily="JetBrains Mono, monospace">
                  (40.3%)
                </text>
                <text x="16" y="76" fill="#52525b" fontSize="10.5">
                  Target verification cohort
                </text>
              </g>

              {/* Node 3A: PR Returning (4) */}
              <g transform="translate(730, 8)">
                <rect width="170" height="46" rx="10" fill="#fafafa" stroke="#e4e4e7" />
                <text x="14" y="28" fill="#52525b" fontSize="12" fontFamily="JetBrains Mono, monospace">
                  4 PR returning pairs
                </text>
              </g>

              {/* Node 3B: PR Silent (491) */}
              <g transform="translate(730, 66)">
                <rect width="170" height="52" rx="10" fill="#fafafa" stroke="#e4e4e7" />
                <text x="14" y="30" fill="#71717a" fontSize="12" fontFamily="JetBrains Mono, monospace">
                  491 PR no follow-up
                </text>
              </g>

              {/* Node 3C: PF Returning (19) */}
              <g
                transform="translate(730, 144)"
                onMouseEnter={() => setHoveredBranch('pf_ret')}
                onMouseLeave={() => setHoveredBranch(null)}
                className="cursor-pointer"
              >
                <rect
                  width="170"
                  height="64"
                  rx="10"
                  fill="#ecfdf5"
                  stroke="#059669"
                  strokeWidth="1.5"
                />
                <text x="14" y="28" fill="#065f46" fontSize="18" fontWeight="600">
                  19
                </text>
                <text x="44" y="28" fill="#059669" fontSize="11.5" fontFamily="JetBrains Mono, monospace">
                  (5.69%)
                </text>
                <text x="14" y="48" fill="#047857" fontSize="11">
                  Same-issue follow-up
                </text>
              </g>

              {/* Node 3D: PF No Follow-up (315) */}
              <g
                transform="translate(730, 222)"
                onMouseEnter={() => setHoveredBranch('pf_none')}
                onMouseLeave={() => setHoveredBranch(null)}
                className="cursor-pointer"
              >
                <rect
                  width="170"
                  height="68"
                  rx="10"
                  fill="#fafafa"
                  stroke="#d4d4d8"
                  strokeWidth="1.5"
                />
                <text x="14" y="30" fill="#09090b" fontSize="18" fontWeight="600">
                  315
                </text>
                <text x="54" y="30" fill="#71717a" fontSize="11.5" fontFamily="JetBrains Mono, monospace">
                  (94.31%)
                </text>
                <text x="14" y="50" fill="#71717a" fontSize="11">
                  No observable follow-up
                </text>
              </g>
            </svg>
          </div>

          {/* Mobile Stacked Flow */}
          <div className="space-y-3 md:hidden">
            <div className="rounded-xl bg-zinc-950 p-4 text-white">
              <div className="font-mono text-[10px] text-zinc-400">FROZEN COHORT</div>
              <div className="mt-1 text-2xl font-semibold">829 pairs</div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-4">
                <div className="font-mono text-[10px] text-zinc-400">PRs EXCLUDED</div>
                <div className="mt-1 text-xl font-semibold text-zinc-900">495</div>
                <div className="mt-1 text-xs text-zinc-500">4 returning · 491 silent</div>
              </div>
              <div className="rounded-xl border border-zinc-900 bg-white p-4">
                <div className="font-mono text-[10px] text-zinc-500">PRODUCT FEEDBACK</div>
                <div className="mt-1 text-xl font-semibold text-zinc-950">334</div>
                <div className="mt-1 text-xs text-zinc-600">19 returning · 315 silent</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Pair-Level vs User-Level Return Rate Comparator */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-8 rounded-2xl border border-zinc-200 bg-white p-6"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-zinc-100 pb-5 sm:flex-row sm:items-center">
            <div>
              <div className="font-mono text-[11px] font-medium uppercase tracking-wider text-zinc-400">
                Important Methodological Distinction
              </div>
              <h3 className="mt-1 text-lg font-semibold text-zinc-950">
                Pair-level follow-up vs. user-level return rates
              </h3>
            </div>

            <div className="inline-flex rounded-lg border border-zinc-200 bg-zinc-50 p-1">
              <button
                type="button"
                onClick={() => setViewMode('pair')}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-all ${
                  viewMode === 'pair'
                    ? 'bg-white text-zinc-950 shadow-xs'
                    : 'text-zinc-500 hover:text-zinc-900'
                }`}
              >
                Pair-level (829 / 334)
              </button>
              <button
                type="button"
                onClick={() => setViewMode('user')}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-all ${
                  viewMode === 'user'
                    ? 'bg-white text-zinc-950 shadow-xs'
                    : 'text-zinc-500 hover:text-zinc-900'
                }`}
              >
                User-level (216 users)
              </button>
            </div>
          </div>

          {viewMode === 'pair' ? (
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              <div className="rounded-xl border border-zinc-200 bg-zinc-50/60 p-5">
                <div className="text-xs text-zinc-500">All frozen pairs</div>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="text-3xl font-semibold text-zinc-950">
                    <AnimatedCounter value={COHORT_RETURN_STATS.sameIssueReturnRateAll} decimals={2} suffix="%" />
                  </span>
                  <span className="font-mono text-xs text-zinc-500">23 / 829</span>
                </div>
                <p className="mt-2 text-xs text-zinc-500">
                  Strict same-issue returning pairs across the entire frozen cohort.
                </p>
              </div>

              <div className="rounded-xl border border-zinc-200 bg-zinc-50/60 p-5">
                <div className="text-xs text-zinc-500">No same-issue follow-up</div>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="text-3xl font-semibold text-zinc-950">
                    <AnimatedCounter value={COHORT_RETURN_STATS.noFollowUpRateAll} decimals={2} suffix="%" />
                  </span>
                  <span className="font-mono text-xs text-zinc-500">806 / 829</span>
                </div>
                <p className="mt-2 text-xs text-zinc-500">
                  Frozen pairs that had zero observable follow-up on the original issue.
                </p>
              </div>

              <div className="rounded-xl border border-zinc-950 bg-zinc-950 p-5 text-white">
                <div className="text-xs text-zinc-400">Product-feedback follow-up</div>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="text-3xl font-semibold">
                    <AnimatedCounter value={COHORT_RETURN_STATS.productFeedbackReturnRate} decimals={2} suffix="%" />
                  </span>
                  <span className="font-mono text-xs text-zinc-400">19 / 334</span>
                </div>
                <p className="mt-2 text-xs text-zinc-300">
                  Follow-up rate after excluding the 495 pull request pairs.
                </p>
              </div>
            </div>
          ) : (
            <div className="mt-6 grid gap-5 md:grid-cols-2">
              <div className="rounded-xl border border-zinc-200 bg-zinc-50/60 p-5">
                <div className="text-xs text-zinc-500">
                  Unique users returning to the same issue
                </div>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="text-3xl font-semibold text-zinc-950">
                    <AnimatedCounter value={COHORT_RETURN_STATS.uniqueUsersReturningSameIssuePct} decimals={2} suffix="%" />
                  </span>
                  <span className="font-mono text-xs text-zinc-500">
                    13 of 216 before users
                  </span>
                </div>
                <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-zinc-200">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${COHORT_RETURN_STATS.uniqueUsersReturningSameIssuePct}%` }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full rounded-full bg-zinc-950"
                  />
                </div>
              </div>

              <div className="rounded-xl border border-zinc-200 bg-zinc-50/60 p-5">
                <div className="text-xs text-zinc-500">
                  Unique users returning anywhere in repo
                </div>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="text-3xl font-semibold text-zinc-950">
                    <AnimatedCounter value={COHORT_RETURN_STATS.uniqueUsersReturningAnywherePct} decimals={2} suffix="%" />
                  </span>
                  <span className="font-mono text-xs text-zinc-500">
                    39 of 216 before users
                  </span>
                </div>
                <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-zinc-200">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${COHORT_RETURN_STATS.uniqueUsersReturningAnywherePct}%` }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full rounded-full bg-zinc-950"
                  />
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
