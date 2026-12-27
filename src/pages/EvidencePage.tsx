import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowUpRight,
  ChevronDown,
  GitPullRequest,
  Search,
} from 'lucide-react';
import evidenceData from '../data/evidence.json';
import reviewQueueData from '../data/review_queue.json';
import outcomesData from '../data/outcomes.json';
import { OUTCOME_STATS, type OutcomeKey } from '../data/studyStats';
import { GitHubCommentCard, GitHubMarkdown } from '../components/GitHubCommentCard';

interface CommentItem {
  comment_id: number;
  user_login: string;
  user_id: string;
  body: string;
  created_at: string;
  url: string;
}

interface EvidencePair {
  issue_number: string;
  user_id: string;
  username: string;
  before_comments: CommentItem[];
  after_comments: CommentItem[];
}

interface ReviewMetadata {
  issue_number: string;
  issue_title: string;
  issue_body: string;
  issue_author: string;
  is_original_reporter: boolean;
  is_pull_request: boolean;
  participant: string;
  participant_role: string;
  issue_category: string;
  include_in_product_feedback: boolean;
}

interface OutcomeRecord {
  issue_number: string;
  participant: string;
  user_id: string;
  outcome: OutcomeKey | string;
  reason: string;
  issue_category: string;
  is_pull_request: boolean;
  include_in_product_feedback: boolean;
}

type FilterMode =
  | 'all'
  | 'product_feedback'
  | 'pull_request'
  | 'original_reporter'
  | 'clear_signals';

const evidenceList = evidenceData.evidence as EvidencePair[];
const reviewList = reviewQueueData as ReviewMetadata[];
const outcomeList = outcomesData as OutcomeRecord[];

const OUTCOME_PRIORITY: Record<string, number> = {
  confirmed_fixed: 0,
  still_affected: 1,
  unconfirmed: 2,
  unrelated: 3,
  no_follow_up: 4,
};

const outcomeMetaMap = Object.fromEntries(
  OUTCOME_STATS.map((o) => [o.key, o])
) as Record<string, (typeof OUTCOME_STATS)[number]>;

function formatCategory(cat?: string) {
  if (!cat) return 'Other';
  return cat
    .split('_')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

export function EvidencePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<FilterMode>('all');

  const getMetadata = (item: EvidencePair) =>
    reviewList.find(
      (r) =>
        r.issue_number === item.issue_number &&
        r.participant === item.username
    );

  const getOutcome = (item: EvidencePair) =>
    outcomeList.find(
      (o) =>
        o.issue_number === item.issue_number &&
        o.user_id === item.user_id
    );

  const initialSelected = useMemo(() => {
    const issueParam = searchParams.get('issue');
    const userParam = searchParams.get('user');
    if (issueParam) {
      const match = evidenceList.find(
        (item) =>
          item.issue_number === issueParam &&
          (!userParam || item.username.toLowerCase() === userParam.toLowerCase())
      );
      if (match) return match;
    }
    return (
      evidenceList.find(
        (item) => item.issue_number === '40686' && item.username === 'Marchccc'
      ) ?? evidenceList[0] ?? null
    );
  }, [searchParams]);

  const [selected, setSelected] = useState<EvidencePair | null>(initialSelected);

  useEffect(() => {
    const issueParam = searchParams.get('issue');
    const userParam = searchParams.get('user');
    if (issueParam) {
      const match = evidenceList.find(
        (item) =>
          item.issue_number === issueParam &&
          (!userParam || item.username.toLowerCase() === userParam.toLowerCase())
      );
      if (match) setSelected(match);
    }
  }, [searchParams]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();

    return evidenceList
      .filter((item) => {
        const meta = getMetadata(item);
        const outcome = getOutcome(item);

        if (filter === 'product_feedback' && meta?.is_pull_request) return false;
        if (filter === 'pull_request' && !meta?.is_pull_request) return false;
        if (filter === 'original_reporter' && !meta?.is_original_reporter) return false;
        if (
          filter === 'clear_signals' &&
          outcome?.outcome !== 'confirmed_fixed' &&
          outcome?.outcome !== 'still_affected'
        ) {
          return false;
        }

        if (!q) return true;
        return (
          item.username.toLowerCase().includes(q) ||
          item.issue_number.includes(q) ||
          (meta?.issue_title?.toLowerCase().includes(q) ?? false)
        );
      })
      .sort((a, b) => {
        const outA = getOutcome(a)?.outcome ?? 'unconfirmed';
        const outB = getOutcome(b)?.outcome ?? 'unconfirmed';
        const prioA = OUTCOME_PRIORITY[outA] ?? 99;
        const prioB = OUTCOME_PRIORITY[outB] ?? 99;
        if (prioA !== prioB) return prioA - prioB;
        const prA = getMetadata(a)?.is_pull_request ? 1 : 0;
        const prB = getMetadata(b)?.is_pull_request ? 1 : 0;
        return prA - prB;
      });
  }, [search, filter]);

  const handleSelect = (item: EvidencePair) => {
    setSelected(item);
    setSearchParams(
      { issue: item.issue_number, user: item.username },
      { replace: true }
    );
  };

  const selectedMeta = selected ? getMetadata(selected) : null;
  const selectedOutcome = selected ? getOutcome(selected) : null;
  const selectedOutcomeStyle =
    outcomeMetaMap[selectedOutcome?.outcome ?? 'unconfirmed'] ??
    outcomeMetaMap.unconfirmed;

  const githubIssueUrl = selected
    ? `https://github.com/supabase/supabase/${selectedMeta?.is_pull_request ? 'pull' : 'issues'}/${selected.issue_number}`
    : '#';

  return (
    <main className="min-h-[calc(100vh-56px)] bg-white text-zinc-950">
      <div className="mx-auto max-w-[1440px] px-4 py-5 sm:px-6">
        {/* Compact Top Bar: Back + Search + Filters */}
        <div className="flex flex-col gap-3 border-b border-zinc-200 pb-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-xs font-medium text-zinc-600 transition-colors hover:border-zinc-950 hover:text-zinc-950"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Study
            </Link>
            <div>
              <h1 className="text-sm font-semibold tracking-tight text-zinc-950 sm:text-base">
                Evidence Explorer
              </h1>
              <p className="font-mono text-[11px] text-zinc-400">
                Showing {filtered.length} of {evidenceList.length} returning pairs
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <div className="relative w-full sm:w-64">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search @user, #issue, title…"
                className="w-full rounded-lg border border-zinc-200 bg-zinc-50/70 py-1.5 pr-3 pl-8 text-xs text-zinc-950 outline-none transition-colors placeholder:text-zinc-400 focus:border-zinc-950 focus:bg-white"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1">
              {(
                [
                  { id: 'all', label: 'All (23)' },
                  { id: 'product_feedback', label: 'Product (19)' },
                  { id: 'pull_request', label: 'PRs (4)' },
                  { id: 'original_reporter', label: 'Author (7)' },
                  { id: 'clear_signals', label: 'Fixed / Persists (2)' },
                ] as const
              ).map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilter(tab.id)}
                    className={`rounded-md border px-2.5 py-1 text-[11px] font-medium transition-all ${
                      active
                        ? 'border-zinc-950 bg-zinc-950 text-white'
                        : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-400 hover:text-zinc-950'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Far-Left Compact Rail + Centered Main Before/After Workspace */}
        <div className="mt-5 flex flex-col gap-6 lg:flex-row lg:items-start">
          {/* Left Side: Compact Scrollable List */}
          <aside className="w-full shrink-0 lg:sticky lg:top-20 lg:w-[264px]">
            <div className="max-h-56 space-y-1.5 overflow-y-auto pr-1 lg:max-h-[calc(100vh-155px)]">
              {filtered.map((item) => {
                const meta = getMetadata(item);
                const outcome = getOutcome(item);
                const badge =
                  outcomeMetaMap[outcome?.outcome ?? 'unconfirmed'] ??
                  outcomeMetaMap.unconfirmed;

                const isActive =
                  selected?.issue_number === item.issue_number &&
                  selected?.user_id === item.user_id;

                return (
                  <button
                    key={`${item.issue_number}-${item.user_id}`}
                    type="button"
                    onClick={() => handleSelect(item)}
                    className={`w-full rounded-lg border px-3 py-2.5 text-left transition-all ${
                      isActive
                        ? 'border-zinc-950 bg-zinc-50 shadow-2xs'
                        : 'border-zinc-200/90 bg-white hover:border-zinc-400'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-semibold text-zinc-900">
                        #{item.issue_number}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full border px-1.5 py-0.5 text-[9.5px] font-medium ${badge.badgeBg} ${badge.badgeText} ${badge.borderColor}`}
                      >
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: badge.dotColor }}
                        />
                        {badge.shortLabel}
                      </span>
                    </div>

                    <div className="mt-1 truncate text-xs font-medium text-zinc-800">
                      {meta?.issue_title ?? 'Issue title unavailable'}
                    </div>

                    <div className="mt-1 flex items-center justify-between font-mono text-[10.5px] text-zinc-400">
                      <span className="truncate text-zinc-600">
                        @{item.username}
                      </span>
                      <span className="shrink-0">
                        {item.before_comments.length}→{item.after_comments.length}
                        {meta?.is_pull_request ? ' · PR' : ''}
                      </span>
                    </div>
                  </button>
                );
              })}

              {filtered.length === 0 && (
                <div className="rounded-lg border border-zinc-200 p-4 text-center text-xs text-zinc-500">
                  No matching pairs found.
                </div>
              )}
            </div>
          </aside>

          {/* Center Main Stage: Before & After First */}
          <section className="min-w-0 flex-1">
            <div className="mx-auto max-w-4xl">
              <AnimatePresence mode="wait">
                {!selected ? (
                  <div className="flex min-h-72 items-center justify-center rounded-2xl border border-zinc-200 text-center">
                    <div>
                      <h2 className="text-base font-medium text-zinc-900">
                        Select an evidence pair
                      </h2>
                      <p className="mt-1 text-xs text-zinc-500">
                        Choose a pair from the left list to inspect before and after comments.
                      </p>
                    </div>
                  </div>
                ) : (
                  <motion.div
                    key={`${selected.issue_number}-${selected.user_id}`}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    transition={{ duration: 0.2 }}
                  >
                    {/* Slim Inline Issue Header (no bulky participant card) */}
                    <div className="border-b border-zinc-200 pb-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-xs font-semibold text-zinc-900">
                            {selectedMeta?.is_pull_request ? 'PR' : 'ISSUE'} #
                            {selected.issue_number}
                          </span>
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${selectedOutcomeStyle.badgeBg} ${selectedOutcomeStyle.badgeText} ${selectedOutcomeStyle.borderColor}`}
                          >
                            <span
                              className="h-1.5 w-1.5 rounded-full"
                              style={{ backgroundColor: selectedOutcomeStyle.dotColor }}
                            />
                            {selectedOutcomeStyle.label}
                          </span>
                          {selectedMeta?.is_pull_request && (
                            <span className="inline-flex items-center gap-1 rounded-full border border-zinc-200 bg-zinc-100 px-2 py-0.5 text-[10.5px] font-medium text-zinc-700">
                              <GitPullRequest className="h-3 w-3" />
                              PR
                            </span>
                          )}
                          {(selectedOutcome?.issue_category || selectedMeta?.issue_category) && (
                            <span className="rounded-full border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[10.5px] text-zinc-600">
                              {formatCategory(
                                selectedOutcome?.issue_category ?? selectedMeta?.issue_category
                              )}
                            </span>
                          )}
                        </div>

                        <a
                          href={githubIssueUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 rounded-md border border-zinc-200 bg-white px-2.5 py-1 font-mono text-[11px] font-medium text-zinc-700 transition-colors hover:border-zinc-950 hover:text-zinc-950"
                        >
                          Open #{selected.issue_number} on GitHub
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      </div>

                      <h2 className="mt-2 text-lg font-semibold leading-snug text-zinc-950 sm:text-xl">
                        {selectedMeta?.issue_title ?? 'Issue title unavailable'}
                      </h2>

                      <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-zinc-500">
                        <span>
                          Participant:{' '}
                          <strong className="font-mono font-semibold text-zinc-900">
                            @{selected.username}
                          </strong>{' '}
                          ({selectedMeta?.is_original_reporter ? 'Original author' : 'Other participant'})
                        </span>
                        {selectedOutcome?.reason && (
                          <span className="text-zinc-400">
                            · {selectedOutcome.reason}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Side-by-Side Before & After GitHub Threads — FIRST THING TO NOTICE */}
                    <div className="mt-5 grid grid-cols-1 gap-6 xl:grid-cols-2">
                      {/* Before */}
                      <div className="min-w-0">
                        <div className="mb-3.5 flex items-center justify-between border-b border-zinc-100 pb-2">
                          <h3 className="text-sm font-semibold text-zinc-950">
                            Before v1.25.12
                          </h3>
                          <span className="font-mono text-[11px] text-zinc-400">
                            Nov 10 – Dec 9 ({selected.before_comments.length})
                          </span>
                        </div>

                        <div className="relative ml-2.5 space-y-3.5 before:absolute before:top-4 before:bottom-4 before:left-0 before:w-[1.5px] before:bg-zinc-200">
                          {selected.before_comments.map((c) => (
                            <GitHubCommentCard
                              key={c.comment_id}
                              comment={c}
                              isIssueAuthor={selectedMeta?.is_original_reporter}
                              accentTone="default"
                            />
                          ))}
                        </div>
                      </div>

                      {/* After */}
                      <div className="min-w-0">
                        <div className="mb-3.5 flex items-center justify-between border-b border-zinc-100 pb-2">
                          <h3 className="text-sm font-semibold text-zinc-950">
                            After v1.25.12
                          </h3>
                          <span className="font-mono text-[11px] text-zinc-400">
                            Dec 10 – Jan 8 ({selected.after_comments.length})
                          </span>
                        </div>

                        <div className="relative ml-2.5 space-y-3.5 before:absolute before:top-4 before:bottom-4 before:left-0 before:w-[1.5px] before:bg-zinc-200">
                          {selected.after_comments.map((c) => {
                            const tone =
                              selectedOutcome?.outcome === 'confirmed_fixed'
                                ? 'confirmed_fixed'
                                : selectedOutcome?.outcome === 'still_affected'
                                  ? 'still_affected'
                                  : 'after';
                            const badgeText =
                              tone === 'confirmed_fixed'
                                ? 'Confirmed fixed'
                                : tone === 'still_affected'
                                  ? 'Issue persists'
                                  : undefined;

                            return (
                              <GitHubCommentCard
                                key={c.comment_id}
                                comment={c}
                                isIssueAuthor={selectedMeta?.is_original_reporter}
                                accentTone={tone}
                                badgeText={badgeText}
                              />
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    {/* Collapsible Original Issue Description tucked neatly below */}
                    {selectedMeta?.issue_body && (
                      <details className="group mt-6 rounded-xl border border-zinc-200 bg-zinc-50/50 p-4">
                        <summary className="flex cursor-pointer list-none items-center justify-between text-xs font-medium text-zinc-700">
                          <span>
                            View original issue description (@{selectedMeta.issue_author})
                          </span>
                          <ChevronDown className="h-4 w-4 text-zinc-400 transition-transform group-open:rotate-180" />
                        </summary>
                        <div className="mt-3 max-h-72 overflow-y-auto border-t border-zinc-200/80 pt-3">
                          <GitHubMarkdown content={selectedMeta.issue_body} />
                        </div>
                      </details>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Methodological Footer */}
              <footer className="mt-10 border-t border-zinc-200 pt-5 text-xs leading-relaxed text-zinc-500">
                Participant roles are based on GitHub issue authorship. Other
                participants may include contributors, maintainers, or support
                responders; they should not automatically be interpreted as
                customers. Outcome labels are heuristic signals supported by
                manual review, not proof that v1.25.12 caused an issue to be
                fixed.
              </footer>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
