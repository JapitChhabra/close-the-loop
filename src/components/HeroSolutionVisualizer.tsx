import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Github,
  HelpCircle,
  Lock,
  MessageSquare,
  Pause,
  Play,
  RotateCcw,
  Star,
  Ticket,
  User,
  X,
} from 'lucide-react';
import { ENTERPRET_ARTICLE_URL } from '../data/studyStats';

const STAGES = [
  { step: 0, label: '1. Feedback' },
  { step: 1, label: '2. Freeze' },
  { step: 2, label: '3. New Release' },
  { step: 3, label: '4. Subset' },
] as const;

// Unified 600x280 SVG coordinate space for pixel-accurate arrows & positioning
const W = 600;
const H = 280;

const SOURCES = [
  { id: 'github', label: 'Issues', icon: Github, x: 472, y: 46 },
  { id: 'tickets', label: 'Tickets', icon: Ticket, x: 472, y: 112 },
  { id: 'reviews', label: 'Reviews', icon: Star, x: 472, y: 178 },
  { id: 'forum', label: 'Forum', icon: MessageSquare, x: 472, y: 242 },
] as const;

const BEFORE_USERS = [
  { id: 'u1', x: 64, y: 56, targetY: 46 },
  { id: 'u2', x: 146, y: 74, targetY: 112 },
  { id: 'u3', x: 68, y: 128, targetY: 112 },
  { id: 'u4', x: 156, y: 162, targetY: 178 },
  { id: 'u5', x: 66, y: 212, targetY: 242 },
  { id: 'u6', x: 148, y: 234, targetY: 178 },
] as const;

const AFTER_CROWD = [
  { id: 'a1', x: 318, y: 48, inCohort: true, outcome: 'fixed' as const, targetY: 46 },
  { id: 'a2', x: 396, y: 66, inCohort: false, outcome: 'noise' as const, targetY: 46 },
  { id: 'a3', x: 326, y: 114, inCohort: true, outcome: 'broken' as const, targetY: 112 },
  { id: 'a4', x: 404, y: 130, inCohort: false, outcome: 'noise' as const, targetY: 112 },
  { id: 'a5', x: 322, y: 176, inCohort: false, outcome: 'noise' as const, targetY: 178 },
  { id: 'a6', x: 398, y: 186, inCohort: true, outcome: 'unclear' as const, targetY: 178 },
  { id: 'a7', x: 318, y: 236, inCohort: false, outcome: 'noise' as const, targetY: 242 },
  { id: 'a8', x: 396, y: 240, inCohort: true, outcome: 'silent' as const, targetY: 242 },
] as const;

function UserMascot({
  frozen,
  muted,
  outcome,
}: {
  frozen?: boolean;
  muted?: boolean;
  outcome?: 'fixed' | 'broken' | 'unclear' | 'silent' | 'noise';
}) {
  const ringClass =
    outcome === 'fixed'
      ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
      : outcome === 'broken'
        ? 'border-rose-500 bg-rose-50 text-rose-700'
        : outcome === 'unclear'
          ? 'border-amber-500 bg-amber-50 text-amber-700'
          : outcome === 'silent'
            ? 'border-dashed border-zinc-400 bg-zinc-50 text-zinc-500'
            : frozen
              ? 'border-zinc-950 bg-zinc-950 text-white'
              : muted
                ? 'border-zinc-200 bg-zinc-50 text-zinc-300'
                : 'border-zinc-300 bg-white text-zinc-800';

  return (
    <div
      className={`relative flex h-8 w-8 items-center justify-center rounded-full border-2 shadow-2xs transition-colors duration-300 sm:h-9 sm:w-9 ${ringClass}`}
    >
      <User className="h-3.5 w-3.5 stroke-[2.2] sm:h-4 sm:w-4" />
      {outcome && outcome !== 'noise' && (
        <span
          className={`absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full border border-white text-white ${
            outcome === 'fixed'
              ? 'bg-emerald-600'
              : outcome === 'broken'
                ? 'bg-rose-600'
                : outcome === 'unclear'
                  ? 'bg-amber-500'
                  : 'bg-zinc-400'
          }`}
        >
          {outcome === 'fixed' ? (
            <Check className="h-2.5 w-2.5 stroke-[3]" />
          ) : outcome === 'broken' ? (
            <X className="h-2.5 w-2.5 stroke-[3]" />
          ) : (
            <HelpCircle className="h-2.5 w-2.5 stroke-[2.5]" />
          )}
        </span>
      )}
    </div>
  );
}

export function HeroSolutionVisualizer() {
  const [stage, setStage] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setStage((prev) => (prev + 1) % STAGES.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [playing]);

  return (
    <section className="relative flex min-h-[calc(100vh-56px)] flex-col justify-between border-b border-zinc-200 bg-white">
      <div className="mx-auto grid w-full max-w-6xl flex-1 items-center gap-12 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_1.22fr] lg:gap-12 lg:py-16">
        {/* Left: The Problem & Article Reference */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-600">
            <span className="h-1.5 w-1.5 rounded-full bg-zinc-900" />
            <span>The Post-Release Verification Problem</span>
          </div>

          <h1 className="mt-6 text-4xl font-semibold tracking-tight text-zinc-950 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]">
            Shipping a fix isn&apos;t{' '}
            <span className="underline decoration-zinc-300 decoration-2 underline-offset-6">
              closing the loop
            </span>
            .
          </h1>

          {/* Highlighted Enterpret Article Link right below main title */}
          <a
            href={ENTERPRET_ARTICLE_URL}
            target="_blank"
            rel="noreferrer"
            className="group mt-5 flex items-center justify-between gap-4 rounded-xl border border-zinc-900/20 border-l-[3px] border-l-zinc-950 bg-zinc-50/90 px-4 py-3.5 shadow-xs transition-all hover:border-zinc-950 hover:bg-white hover:shadow-sm"
          >
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded bg-zinc-950 px-1.5 py-0.5 font-mono text-[10px] font-medium tracking-wider text-white">
                  INSPIRED BY ENTERPRET GUIDE
                </span>
                <span className="text-xs text-zinc-500">
                  by{' '}
                  <strong className="rounded bg-zinc-200/75 px-1.5 py-0.5 font-semibold text-zinc-950">
                    Arnav Sharma
                  </strong>
                </span>
              </div>
              <div className="mt-2 text-sm font-medium text-blue-700 underline decoration-blue-300 underline-offset-4 transition-colors group-hover:text-blue-900 group-hover:decoration-blue-700">
                How to Verify a Fix Worked and Close the Loop With the Customers
                Who Reported It
              </div>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1 rounded-md border border-zinc-200 bg-white px-2.5 py-1.5 font-mono text-[11px] font-medium text-zinc-800 transition-colors group-hover:border-zinc-950 group-hover:bg-zinc-950 group-hover:text-white">
              Read
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </a>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-600 sm:text-[17px]">
            Most teams declare victory when aggregate issue volume drops or a
            pull request merges. But falling totals don&apos;t prove a fix worked
            for the specific people who hit the bug—and{' '}
            <strong className="font-medium text-zinc-950">
              when a customer stops replying, silence is not confirmation.
            </strong>
          </p>

          {/* Two failure modes */}
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-zinc-200 bg-zinc-50/70 p-4">
              <div className="font-mono text-[11px] font-medium uppercase tracking-wider text-zinc-400">
                Failure Mode A
              </div>
              <div className="mt-1.5 text-sm font-medium text-zinc-900">
                Aggregate volume illusions
              </div>
              <p className="mt-1 text-xs leading-relaxed text-zinc-500">
                Complaints may dip because users churned or stopped trying, not
                because the release fixed their flow.
              </p>
            </div>

            <div className="rounded-xl border border-zinc-200 bg-zinc-50/70 p-4">
              <div className="font-mono text-[11px] font-medium uppercase tracking-wider text-zinc-400">
                Failure Mode B
              </div>
              <div className="mt-1.5 text-sm font-medium text-zinc-900">
                Assuming silence = fixed
              </div>
              <p className="mt-1 text-xs leading-relaxed text-zinc-500">
                Closing a ticket without checking back leaves you blind to
                persistent regressions and unverified fixes.
              </p>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() =>
                document
                  .getElementById('setup')
                  ?.scrollIntoView({ behavior: 'smooth' })
              }
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-zinc-950 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-800"
            >
              See Test Results
              <ArrowDown className="h-4 w-4" />
            </button>
          </div>
        </motion.div>

        {/* Right: Simple Visual Mascot & Sources Animation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-2xl border border-zinc-200 bg-zinc-50/50 p-4 sm:p-6"
        >
          {/* Header & Single-Row Controls */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              {STAGES.map((s) => {
                const active = stage === s.step;
                return (
                  <button
                    key={s.step}
                    type="button"
                    onClick={() => {
                      setStage(s.step);
                      setPlaying(false);
                    }}
                    className={`rounded-full border px-2.5 py-1 font-mono text-[10.5px] font-medium transition-all ${
                      active
                        ? 'border-zinc-950 bg-zinc-950 text-white'
                        : 'border-zinc-200 bg-white text-zinc-500 hover:border-zinc-400 hover:text-zinc-900'
                    }`}
                  >
                    {s.label}
                  </button>
                );
              })}
            </div>

            <div className="flex shrink-0 items-center gap-1">
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                aria-label={playing ? 'Pause animation' : 'Play animation'}
                className="inline-flex items-center justify-center rounded-md border border-zinc-200 bg-white p-1.5 text-zinc-600 transition-colors hover:border-zinc-400 hover:text-zinc-950"
              >
                {playing ? (
                  <Pause className="h-3.5 w-3.5" />
                ) : (
                  <Play className="h-3.5 w-3.5" />
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  setStage(0);
                  setPlaying(true);
                }}
                aria-label="Restart animation"
                className="inline-flex items-center justify-center rounded-md border border-zinc-200 bg-white p-1.5 text-zinc-500 transition-colors hover:border-zinc-400 hover:text-zinc-950"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Pure Visual Canvas */}
          <div className="relative mt-4 overflow-hidden rounded-xl border border-zinc-200 bg-white">
            {/* Top Scene Caption */}
            <div className="relative z-10 flex items-center justify-between border-b border-zinc-100 bg-white/90 px-4 py-2.5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={stage}
                  initial={{ opacity: 0, y: 3 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -3 }}
                  transition={{ duration: 0.2 }}
                  className="text-xs font-medium text-zinc-900"
                >
                  {stage === 0 && 'Users leave feedback across multiple sites'}
                  {stage === 1 && 'Freeze that exact user cohort before release'}
                  {stage === 2 && 'New version ships — fresh crowd posts across sites'}
                  {stage === 3 && 'Isolate & verify only the frozen cohort subset'}
                </motion.div>
              </AnimatePresence>
              <span className="font-mono text-[10px] text-zinc-400">
                {stage < 2 ? 'PRE-RELEASE' : 'POST-RELEASE'}
              </span>
            </div>

            {/* Unified Aspect-Locked Visual Stage (600 x 280) */}
            <div
              className="relative aspect-[600/280] w-full"
              style={{
                backgroundImage: 'radial-gradient(#e4e4e7 1px, transparent 1px)',
                backgroundSize: '18px 18px',
              }}
            >
              {/* Freeze Cohort Frame (left side: x 20..204, y 22..262) */}
              <motion.div
                animate={{
                  opacity: stage >= 1 ? 1 : 0,
                  scale: stage >= 1 ? 1 : 0.97,
                }}
                transition={{ duration: 0.35 }}
                style={{
                  left: `${(22 / W) * 100}%`,
                  top: `${(24 / H) * 100}%`,
                  width: `${(174 / W) * 100}%`,
                  height: `${(236 / H) * 100}%`,
                }}
                className="pointer-events-none absolute rounded-xl border-2 border-dashed border-zinc-900/75 bg-zinc-50/70"
              >
                <div className="absolute -top-2.5 left-2.5 inline-flex items-center gap-1 rounded bg-zinc-950 px-1.5 py-0.5 font-mono text-[9px] font-medium text-white">
                  <Lock className="h-2.5 w-2.5" />
                  FROZEN COHORT
                </div>
              </motion.div>

              {/* Central Release Gate (x = 248 / 600 = 41.3%) */}
              <motion.div
                animate={{
                  opacity: stage >= 1 ? 1 : 0.18,
                  scaleY: stage >= 1 ? 1 : 0.85,
                }}
                transition={{ duration: 0.4 }}
                style={{ left: `${(248 / W) * 100}%` }}
                className="pointer-events-none absolute top-3 bottom-3 z-10 flex -translate-x-1/2 flex-col items-center"
              >
                <div className="whitespace-nowrap rounded-full border border-zinc-950 bg-zinc-950 px-2.5 py-0.5 font-mono text-[9px] font-medium text-white shadow-xs">
                  {stage >= 2 ? 'NEW RELEASE' : 'FREEZE T₀'}
                </div>
                <div className="w-[1.5px] flex-1 bg-gradient-to-b from-zinc-950 via-zinc-400 to-zinc-200" />
              </motion.div>

              {/* Unified SVG Arrow Layer */}
              <svg
                viewBox={`0 0 ${W} ${H}`}
                className="pointer-events-none absolute inset-0 h-full w-full"
              >
                <defs>
                  <marker
                    id="arrow-muted"
                    viewBox="0 0 10 10"
                    refX="7"
                    refY="5"
                    markerWidth="5"
                    markerHeight="5"
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#a1a1aa" />
                  </marker>
                  <marker
                    id="arrow-dark"
                    viewBox="0 0 10 10"
                    refX="7"
                    refY="5"
                    markerWidth="5"
                    markerHeight="5"
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#09090b" />
                  </marker>
                </defs>

                {/* Stages 0 & 1: Before-users arrows straight to the 4 feedback sites */}
                {BEFORE_USERS.map((u, idx) => (
                  <motion.path
                    key={u.id}
                    d={`M ${u.x + 18} ${u.y} C ${u.x + 130} ${u.y}, 330 ${u.targetY}, 456 ${u.targetY}`}
                    fill="none"
                    stroke={stage === 1 ? '#09090b' : '#a1a1aa'}
                    strokeWidth="1.4"
                    strokeDasharray={stage === 0 ? '4 4' : 'none'}
                    markerEnd={
                      stage === 1 ? 'url(#arrow-dark)' : 'url(#arrow-muted)'
                    }
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{
                      pathLength: stage <= 1 ? 1 : 0,
                      opacity: stage <= 1 ? 0.85 : 0,
                    }}
                    transition={{ duration: 0.55, delay: idx * 0.04 }}
                  />
                ))}

                {/* Stages 2 & 3: Post-release crowd arrows to the 4 feedback sites */}
                {AFTER_CROWD.map((u, idx) => {
                  const active = stage >= 2;
                  const dimmed = stage === 3 && !u.inCohort;
                  const highlight = stage === 3 && u.inCohort;
                  return (
                    <motion.path
                      key={u.id}
                      d={`M ${u.x + 16} ${u.y} Q ${(u.x + 456) / 2} ${u.y}, 456 ${u.targetY}`}
                      fill="none"
                      stroke={highlight ? '#09090b' : '#a1a1aa'}
                      strokeWidth={highlight ? '1.8' : '1.2'}
                      strokeDasharray={u.outcome === 'silent' ? '3 3' : 'none'}
                      markerEnd={
                        highlight ? 'url(#arrow-dark)' : 'url(#arrow-muted)'
                      }
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{
                        pathLength: active ? 1 : 0,
                        opacity: !active ? 0 : dimmed ? 0.14 : 0.85,
                      }}
                      transition={{ duration: 0.45, delay: idx * 0.03 }}
                    />
                  );
                })}
              </svg>

              {/* Pre-release User Mascots */}
              {BEFORE_USERS.map((u, idx) => (
                <motion.div
                  key={u.id}
                  initial={{ scale: 0.7, opacity: 0 }}
                  animate={{
                    scale: stage >= 1 ? 0.94 : 1,
                    opacity: stage >= 2 ? 0.42 : 1,
                  }}
                  transition={{
                    duration: 0.4,
                    delay: idx * 0.04,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  style={{
                    left: `${(u.x / W) * 100}%`,
                    top: `${(u.y / H) * 100}%`,
                  }}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                >
                  <UserMascot frozen={stage >= 1} />
                </motion.div>
              ))}

              {/* Post-release Crowd Mascots (Stages 2 & 3) */}
              {stage >= 2 &&
                AFTER_CROWD.map((u, idx) => {
                  const dimmed = stage === 3 && !u.inCohort;
                  const showOutcome = stage === 3 && u.inCohort;
                  return (
                    <motion.div
                      key={u.id}
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{
                        scale: dimmed ? 0.82 : showOutcome ? 1.06 : 1,
                        opacity: dimmed ? 0.2 : 1,
                      }}
                      transition={{
                        duration: 0.38,
                        delay: idx * 0.04,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      style={{
                        left: `${(u.x / W) * 100}%`,
                        top: `${(u.y / H) * 100}%`,
                      }}
                      className="absolute -translate-x-1/2 -translate-y-1/2"
                    >
                      <UserMascot
                        frozen={u.inCohort && stage === 2}
                        muted={!u.inCohort}
                        outcome={showOutcome ? u.outcome : undefined}
                      />
                    </motion.div>
                  );
                })}

              {/* Feedback Sites Column (far right) */}
              {SOURCES.map((src, idx) => {
                const Icon = src.icon;
                return (
                  <motion.div
                    key={src.id}
                    initial={{ opacity: 0, x: 6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    style={{
                      left: `${(466 / W) * 100}%`,
                      top: `${(src.y / H) * 100}%`,
                    }}
                    className="absolute -translate-y-1/2 flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-2 py-1.5 shadow-2xs"
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0 text-zinc-800" />
                    <span className="hidden font-mono text-[10px] font-medium text-zinc-700 sm:inline">
                      {src.label}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Minimal Visual Legend */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 font-mono text-[10px] text-zinc-500">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-950" />
                Frozen cohort
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-full border border-zinc-300 bg-zinc-50" />
                Unrelated crowd
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="text-emerald-700">✓ Fixed</span>
              <span className="text-rose-700">✕ Broken</span>
              <span className="text-amber-700">? Unclear</span>
              <span className="text-zinc-500">◌ Silent</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <div className="border-t border-zinc-100 bg-zinc-50/40 py-3">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 text-xs text-zinc-500 sm:px-6">
          <span>
            Tested on <code className="text-zinc-900">supabase/supabase v1.25.12</code> (works on any repo or release)
          </span>
          <button
            type="button"
            onClick={() =>
              document
                .getElementById('setup')
                ?.scrollIntoView({ behavior: 'smooth' })
            }
            className="inline-flex cursor-pointer items-center gap-1.5 font-medium text-zinc-900 transition-colors hover:text-zinc-600"
          >
            Scroll for setup &amp; findings
            <motion.span
              animate={{ y: [0, 3, 0] }}
              transition={{ repeat: Infinity, duration: 1.8 }}
            >
              ↓
            </motion.span>
          </button>
        </div>
      </div>
    </section>
  );
}
