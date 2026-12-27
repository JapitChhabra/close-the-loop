import { Link, useLocation } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, FileSearch } from 'lucide-react';
import { ENTERPRET_ARTICLE_URL } from '../data/studyStats';

export function Navbar() {
  const location = useLocation();
  const isEvidence = location.pathname === '/evidence';
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 260, damping: 30, restDelta: 0.001 });

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200/90 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-6">
          <Link
            to="/"
            className="flex items-center gap-2.5 text-sm font-semibold tracking-tight text-zinc-950"
          >
            <span className="inline-block h-2 w-2 rounded-full bg-zinc-950" />
            <span>Close the Loop</span>
            <span className="hidden rounded border border-zinc-200 bg-zinc-50 px-1.5 py-0.5 font-mono text-[10px] font-medium text-zinc-500 sm:inline-block">
              supabase/supabase · v1.25.12
            </span>
          </Link>

          {!isEvidence && (
            <nav className="hidden items-center gap-5 text-xs font-medium text-zinc-500 md:flex">
              {[
                { id: 'setup', label: 'Setup' },
                { id: 'funnel', label: 'Cohort Funnel' },
                { id: 'outcomes', label: 'Outcomes' },
                { id: 'review', label: '23 Pairs' },
                { id: 'findings', label: 'Findings' },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() =>
                    document
                      .getElementById(item.id)
                      ?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="cursor-pointer transition-colors hover:text-zinc-950"
                >
                  {item.label}
                </button>
              ))}
            </nav>
          )}
        </div>

        <div className="flex items-center gap-2">
          <a
            href={ENTERPRET_ARTICLE_URL}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-1 rounded-md px-2.5 py-1.5 text-xs font-medium text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 sm:inline-flex"
          >
            Enterpret Guide
            <ArrowUpRight className="h-3 w-3" />
          </a>

          <div className="flex items-center rounded-lg border border-zinc-200 bg-zinc-50 p-0.5">
            <Link
              to="/"
              className={`rounded-md px-3 py-1 text-xs font-medium transition-all ${
                !isEvidence
                  ? 'bg-white text-zinc-950 shadow-xs'
                  : 'text-zinc-500 hover:text-zinc-900'
              }`}
            >
              Study
            </Link>
            <Link
              to="/evidence"
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1 text-xs font-medium transition-all ${
                isEvidence
                  ? 'bg-white text-zinc-950 shadow-xs'
                  : 'text-zinc-500 hover:text-zinc-900'
              }`}
            >
              <FileSearch className="h-3 w-3" />
              Evidence
              <span className="font-mono text-[10px] text-zinc-400">23</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll progress indicator */}
      <motion.div
        style={{ scaleX }}
        className="h-[1.5px] w-full origin-left bg-zinc-950"
      />
    </header>
  );
}
