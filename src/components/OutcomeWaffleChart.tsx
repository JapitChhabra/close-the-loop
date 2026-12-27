import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { OUTCOME_STATS, type OutcomeKey } from '../data/studyStats';
import { AnimatedCounter } from './AnimatedCounter';

export function OutcomeWaffleChart() {
  const [selectedOutcome, setSelectedOutcome] = useState<OutcomeKey | null>(null);

  // Build exact 334 unit array ordered cleanly:
  // confirmed_fixed (1), still_affected (1), unconfirmed (13), unrelated (4), no_follow_up (315)
  const units = useMemo(() => {
    const list: { id: number; outcome: OutcomeKey }[] = [];
    let id = 0;
    for (const stat of OUTCOME_STATS) {
      for (let i = 0; i < stat.count; i++) {
        list.push({ id: id++, outcome: stat.key });
      }
    }
    return list;
  }, []);

  const outcomeColorMap = useMemo(() => {
    return Object.fromEntries(OUTCOME_STATS.map((o) => [o.key, o])) as Record<
      OutcomeKey,
      (typeof OUTCOME_STATS)[number]
    >;
  }, []);

  return (
    <section id="outcomes" className="border-b border-zinc-200 bg-zinc-50/40 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <div className="font-mono text-xs font-medium uppercase tracking-widest text-zinc-400">
            04 · Outcome Distribution (classify_outcomes.py)
          </div>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl">
            Every dot is one of the 334 product-feedback pairs
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base">
            Out of 334 pairs, only <strong className="font-medium text-emerald-700">1</strong>{' '}
            showed explicit resolution confirmation and{' '}
            <strong className="font-medium text-rose-700">1</strong> showed a
            persistent issue. Click or hover any outcome to isolate it in the
            334-pair matrix.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Left: 334-Unit Waffle Dot Matrix */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55 }}
            className="rounded-2xl border border-zinc-200 bg-white p-6"
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs font-medium text-zinc-500">
                334-UNIT COHORT MATRIX (1 DOT = 1 ISSUE–USER PAIR)
              </span>
              {selectedOutcome && (
                <button
                  type="button"
                  onClick={() => setSelectedOutcome(null)}
                  className="font-mono text-xs text-zinc-500 underline hover:text-zinc-950"
                >
                  Clear filter
                </button>
              )}
            </div>

            {/* Interactive Legend */}
            <div className="mb-5 flex flex-wrap gap-2">
              {OUTCOME_STATS.map((o) => {
                const active = selectedOutcome === o.key;
                return (
                  <button
                    key={o.key}
                    type="button"
                    onClick={() =>
                      setSelectedOutcome((prev) => (prev === o.key ? null : o.key))
                    }
                    onMouseEnter={() => setSelectedOutcome(o.key)}
                    onMouseLeave={() => setSelectedOutcome(null)}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium transition-all ${
                      active
                        ? 'border-zinc-950 bg-zinc-950 text-white'
                        : 'border-zinc-200 bg-zinc-50 text-zinc-700 hover:border-zinc-400'
                    }`}
                  >
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: o.dotColor }}
                    />
                    <span>{o.label}</span>
                    <span className="font-mono text-[11px] opacity-75">
                      {o.count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* 334 Dots Grid */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-[repeat(20,minmax(0,1fr))] gap-1.5 sm:grid-cols-[repeat(24,minmax(0,1fr))]"
            >
              {units.map((u) => {
                const meta = outcomeColorMap[u.outcome];
                const isDimmed =
                  selectedOutcome !== null && selectedOutcome !== u.outcome;
                const isHighlight =
                  selectedOutcome === u.outcome ||
                  (selectedOutcome === null && u.outcome !== 'no_follow_up');

                return (
                  <motion.div
                    key={u.id}
                    initial={{ scale: 0.4, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: isDimmed ? 0.16 : 1 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.3,
                      delay: Math.min(u.id * 0.0014, 0.42),
                    }}
                    title={`${meta.label} (${meta.percentage}%)`}
                    style={{ backgroundColor: meta.dotColor }}
                    className={`aspect-square rounded-[3px] transition-transform duration-150 ${
                      isHighlight ? 'ring-1 ring-black/10' : ''
                    } ${selectedOutcome === u.outcome ? 'scale-110' : ''}`}
                  />
                );
              })}
            </motion.div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-zinc-100 pt-4 text-xs text-zinc-500">
              <span>
                The <strong className="text-zinc-950">19</strong> returning
                follow-ups sit in the top row;{' '}
                <strong className="text-zinc-950">315</strong> pairs produced no
                observable follow-up.
              </span>
            </div>
          </motion.div>

          {/* Right: Outcome Distribution Breakdown */}
          <div className="flex flex-col justify-between gap-4">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="rounded-2xl border border-zinc-200 bg-white p-6"
            >
              <h3 className="text-base font-semibold text-zinc-950">
                Classification Breakdown
              </h3>
              <p className="mt-1 text-xs text-zinc-500">
                All 334 product-feedback pairs classified by observed follow-up.
              </p>

              <div className="mt-6 space-y-5">
                {OUTCOME_STATS.map((item) => {
                  const isFocused = selectedOutcome === item.key;
                  return (
                    <div
                      key={item.key}
                      onMouseEnter={() => setSelectedOutcome(item.key)}
                      onMouseLeave={() => setSelectedOutcome(null)}
                      className={`cursor-default rounded-lg p-1.5 transition-colors ${
                        isFocused ? 'bg-zinc-50' : ''
                      }`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-start gap-2.5">
                          <span
                            className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full"
                            style={{ backgroundColor: item.dotColor }}
                          />
                          <div>
                            <div className="text-sm font-medium text-zinc-900">
                              {item.label}
                            </div>
                            <div className="text-xs text-zinc-500">
                              {item.description}
                            </div>
                          </div>
                        </div>
                        <div className="shrink-0 text-right">
                          <div className="font-mono text-sm font-semibold text-zinc-950">
                            <AnimatedCounter value={item.count} />
                          </div>
                          <div className="font-mono text-[11px] text-zinc-400">
                            {item.percentage.toFixed(2)}%
                          </div>
                        </div>
                      </div>

                      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-zinc-100">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{
                            width: `${Math.max(item.percentage, 1.2)}%`,
                          }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                          style={{ backgroundColor: item.dotColor }}
                          className="h-full rounded-full"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>

            {/* 19 Follow-ups Summary */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.14 }}
              className="rounded-2xl border border-zinc-200 bg-white p-5"
            >
              <div className="font-mono text-[11px] font-medium uppercase tracking-wider text-zinc-400">
                Zooming into the 19 follow-ups
              </div>
              <div className="mt-3 grid grid-cols-2 gap-3 text-xs sm:grid-cols-4">
                <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-2.5">
                  <div className="font-mono text-base font-semibold text-emerald-700">1</div>
                  <div className="text-emerald-900">Resolution signal</div>
                </div>
                <div className="rounded-lg border border-rose-200 bg-rose-50/70 p-2.5">
                  <div className="font-mono text-base font-semibold text-rose-700">1</div>
                  <div className="text-rose-900">Persistent issue</div>
                </div>
                <div className="rounded-lg border border-amber-200 bg-amber-50/70 p-2.5">
                  <div className="font-mono text-base font-semibold text-amber-700">13</div>
                  <div className="text-amber-900">Unclear outcomes</div>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-2.5">
                  <div className="font-mono text-base font-semibold text-slate-700">4</div>
                  <div className="text-slate-800">Unrelated replies</div>
                </div>
              </div>
              <p className="mt-3 text-[11px] leading-relaxed text-zinc-500">
                Heuristic classifications supported by manual inspection, not
                independently verified product-fix outcomes.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
