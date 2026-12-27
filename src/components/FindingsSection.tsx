import { motion } from 'framer-motion';
import { AlertCircle, ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ENTERPRET_ARTICLE_URL, KEY_FINDINGS } from '../data/studyStats';

export function FindingsSection() {
  return (
    <section id="findings" className="bg-zinc-50/40 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <div className="font-mono text-xs font-medium uppercase tracking-widest text-zinc-400">
            06 · Findings &amp; Caveats
          </div>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl">
            What these numbers actually tell me
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base">
            Testing the close-the-loop workflow passively on public GitHub
            issues exposes why automated cohort freezing alone is only half the
            loop—active follow-up is what turns silence into verification.
          </p>
        </motion.div>

        {/* Three Key Findings */}
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {KEY_FINDINGS.map((finding, idx) => (
            <motion.article
              key={finding.index}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-6"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-zinc-400">
                    FINDING {finding.index}
                  </span>
                  <span className="rounded-md border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-xs font-semibold text-zinc-900">
                    {finding.stat}
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-semibold text-zinc-950">
                  {finding.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-600">
                  {finding.body}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Methodological Caveat */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mt-8 rounded-2xl border border-zinc-200 bg-white p-6 sm:p-7"
        >
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-zinc-500" />
            <div>
              <h3 className="text-sm font-semibold text-zinc-950">
                Methodological Caveat &amp; Baseline Recommendation
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                These statistics describe my collected GitHub sample and
                observation windows around <code className="font-mono text-zinc-900">v1.25.12</code>,
                not all Supabase users or all issues. I also did not establish
                complete GitHub pagination coverage or causal attribution to
                the <code className="font-mono text-zinc-900">v1.25.12</code> release.
              </p>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                These figures are preserved as the original research baseline.
                Any additional signals discovered via linked pull requests or
                cross-issue discussions should be reported separately rather than
                silently altering the baseline same-issue statistics.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Bottom Footer CTA */}
        <footer className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-zinc-200 pt-8 sm:flex-row sm:items-center">
          <div className="text-xs text-zinc-500">
            Tested on{' '}
            <code className="text-zinc-900">supabase/supabase v1.25.12</code> · Based on{' '}
            <a
              href={ENTERPRET_ARTICLE_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-0.5 font-medium text-zinc-900 underline decoration-zinc-300 underline-offset-4 hover:decoration-zinc-900"
            >
              Enterpret&apos;s Close-the-Loop Guide
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>

          <Link
            to="/evidence"
            className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 bg-white px-4 py-2 text-xs font-medium text-zinc-900 transition-colors hover:border-zinc-950"
          >
            Inspect all 23 returning pairs
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </footer>
      </div>
    </section>
  );
}
