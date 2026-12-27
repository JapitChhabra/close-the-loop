import { useState } from 'react';
import { motion } from 'framer-motion';
import { CATEGORY_STATS } from '../data/studyStats';
import { AnimatedCounter } from './AnimatedCounter';

export function CategoryChart() {
  const [activeKey, setActiveKey] = useState<string | null>(null);

  return (
    <section className="border-b border-zinc-200 bg-white py-20 sm:py-24">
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
              03 · Product-Feedback Composition
            </div>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl">
              Issue categories across the 334 product-feedback pairs
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base">
              Three quarters of the product-feedback cohort were bug or
              regression reports, followed by documentation issues.
            </p>
          </div>
          <div className="rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 font-mono text-xs text-zinc-600">
            Total cohort: <strong className="text-zinc-950">334</strong> pairs
          </div>
        </motion.div>

        {/* Animated Segmented Proportional Bar */}
        <div className="mt-10 rounded-2xl border border-zinc-200 bg-white p-6">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-zinc-500">
            <span>Proportional Composition (100%)</span>
            <span>Hover segment to inspect</span>
          </div>

          <div className="flex h-10 w-full gap-0.5 overflow-hidden rounded-xl bg-zinc-100 p-1">
            {CATEGORY_STATS.map((cat, idx) => {
              const isDimmed = activeKey !== null && activeKey !== cat.key;
              return (
                <motion.div
                  key={cat.key}
                  initial={{ width: 0 }}
                  whileInView={{ width: `${Math.max(cat.percentage, 0.8)}%` }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.8,
                    delay: idx * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  onMouseEnter={() => setActiveKey(cat.key)}
                  onMouseLeave={() => setActiveKey(null)}
                  style={{ backgroundColor: cat.color }}
                  className={`h-full cursor-pointer rounded-md transition-opacity ${
                    isDimmed ? 'opacity-30' : 'opacity-100'
                  }`}
                  title={`${cat.label}: ${cat.count} (${cat.percentage.toFixed(1)}%)`}
                />
              );
            })}
          </div>

          {/* Detailed Category Cards */}
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {CATEGORY_STATS.map((cat, idx) => {
              const isActive = activeKey === cat.key;
              return (
                <motion.div
                  key={cat.key}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  onMouseEnter={() => setActiveKey(cat.key)}
                  onMouseLeave={() => setActiveKey(null)}
                  className={`cursor-default rounded-xl border p-4 transition-all ${
                    isActive
                      ? 'border-zinc-950 bg-zinc-50 shadow-xs'
                      : 'border-zinc-200 bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="h-2.5 w-2.5 rounded-sm border border-black/10"
                      style={{ backgroundColor: cat.color }}
                    />
                    <span className="font-mono text-xs text-zinc-400">
                      {cat.percentage.toFixed(1)}%
                    </span>
                  </div>
                  <div className="mt-4 text-2xl font-semibold text-zinc-950">
                    <AnimatedCounter value={cat.count} />
                  </div>
                  <div className="mt-1 text-xs font-medium text-zinc-600">
                    {cat.label}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
