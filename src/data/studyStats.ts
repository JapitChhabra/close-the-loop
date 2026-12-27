export const ENTERPRET_ARTICLE_URL =
  'https://www.enterpret.com/guides/how-to-verify-a-fix-and-close-the-loop-with-customers';

export const RESEARCH_SETUP = [
  { parameter: 'Testbed chosen', value: 'supabase/supabase', mono: true },
  { parameter: 'Release tested', value: 'v1.25.12 (Dec 10, 2025)', mono: true },
  { parameter: 'Before v1.25.12', value: 'Nov 10 – Dec 9, 2025 (30d)', mono: false },
  { parameter: 'After v1.25.12', value: 'Dec 10, 2025 – Jan 8, 2026 (30d)', mono: false },
  { parameter: 'Matching method', value: 'GitHub user ID + issue number', mono: true },
] as const;

export const COLLECTION_STATS = {
  beforeCommentsTotal: 2892,
  beforeCommentsHuman: 1030,
  beforeCommentsBot: 2892 - 1030,
  afterCommentsTotal: 2373,
  afterCommentsHuman: 520,
  afterCommentsBot: 2373 - 520,
  beforeUniqueUsers: 216,
  afterUniqueUsers: 166,
  totalIssuesInCohort: 569,
} as const;

export const COHORT_RETURN_STATS = {
  frozenPairs: 829,
  prPairsExcluded: 495,
  productFeedbackPairs: 334,
  sameIssueReturningPairs: 23,
  noSameIssueFollowUp: 806,
  sameIssueReturnRateAll: 2.77,
  noFollowUpRateAll: 97.23,
  uniqueUsersReturningSameIssue: 13,
  uniqueUsersReturningSameIssuePct: 6.02,
  uniqueUsersReturningAnywhere: 39,
  uniqueUsersReturningAnywherePct: 18.06,
  productFeedbackReturningPairs: 19,
  productFeedbackNoFollowUpPairs: 315,
  productFeedbackReturnRate: 5.69,
} as const;

export interface CategoryStat {
  key: string;
  label: string;
  count: number;
  percentage: number;
  color: string;
}

export const CATEGORY_STATS: CategoryStat[] = [
  { key: 'bug_regression', label: 'Bug / regression', count: 255, percentage: 76.35, color: '#09090b' },
  { key: 'documentation_issue', label: 'Documentation', count: 53, percentage: 15.87, color: '#52525b' },
  { key: 'other', label: 'Other', count: 22, percentage: 6.59, color: '#a1a1aa' },
  { key: 'feature_request', label: 'Feature request', count: 3, percentage: 0.90, color: '#d4d4d8' },
  { key: 'unknown', label: 'Unknown', count: 1, percentage: 0.30, color: '#e4e4e7' },
];

export type OutcomeKey =
  | 'confirmed_fixed'
  | 'still_affected'
  | 'unconfirmed'
  | 'unrelated'
  | 'no_follow_up';

export interface OutcomeStat {
  key: OutcomeKey;
  label: string;
  shortLabel: string;
  count: number;
  percentage: number;
  dotColor: string;
  badgeBg: string;
  badgeText: string;
  borderColor: string;
  description: string;
}

export const OUTCOME_STATS: OutcomeStat[] = [
  {
    key: 'confirmed_fixed',
    label: 'Confirmed fixed',
    shortLabel: 'Confirmed fixed',
    count: 1,
    percentage: 0.3,
    dotColor: '#059669',
    badgeBg: 'bg-emerald-50',
    badgeText: 'text-emerald-700',
    borderColor: 'border-emerald-200',
    description: 'Explicit resolution signal from the returning participant.',
  },
  {
    key: 'still_affected',
    label: 'Still affected',
    shortLabel: 'Still affected',
    count: 1,
    percentage: 0.3,
    dotColor: '#e11d48',
    badgeBg: 'bg-rose-50',
    badgeText: 'text-rose-700',
    borderColor: 'border-rose-200',
    description: 'Participant explicitly reported that the problem persisted.',
  },
  {
    key: 'unconfirmed',
    label: 'Unconfirmed',
    shortLabel: 'Unconfirmed',
    count: 13,
    percentage: 3.89,
    dotColor: '#d97706',
    badgeBg: 'bg-amber-50',
    badgeText: 'text-amber-700',
    borderColor: 'border-amber-200',
    description: 'Follow-up occurred in the after window, but outcome remained unclear.',
  },
  {
    key: 'unrelated',
    label: 'Unrelated',
    shortLabel: 'Unrelated',
    count: 4,
    percentage: 1.2,
    dotColor: '#64748b',
    badgeBg: 'bg-slate-100',
    badgeText: 'text-slate-700',
    borderColor: 'border-slate-200',
    description: 'Same-issue follow-up comment did not address issue resolution.',
  },
  {
    key: 'no_follow_up',
    label: 'No follow-up',
    shortLabel: 'No follow-up',
    count: 315,
    percentage: 94.31,
    dotColor: '#e4e4e7',
    badgeBg: 'bg-zinc-100',
    badgeText: 'text-zinc-600',
    borderColor: 'border-zinc-200',
    description: 'No same-issue comment observed in the 30-day post-release window.',
  },
];

export const MANUAL_REVIEW_METRICS = {
  totalReturningPairs: 23,
  originalReporterPairs: 7,
  otherParticipantPairs: 16,
  distinctIssues: 17,
  distinctReturningUsers: 13,
  prPairs: ['40613', '40037', '41121', '39492'],
  productFeedbackReturningPairs: 19,
} as const;

export interface StrongestExample {
  issueNumber: string;
  participant: string;
  result: string;
  outcome: OutcomeKey;
  summary: string;
  role: 'Original reporter' | 'Other participant';
}

export const STRONGEST_EXAMPLES: StrongestExample[] = [
  {
    issueNumber: '40686',
    participant: 'Marchccc',
    result: 'Confirmed proposed configuration worked',
    outcome: 'confirmed_fixed',
    summary: 'Returned after v1.25.12 confirming the proposed Docker configuration resolved the upload port behavior.',
    role: 'Other participant',
  },
  {
    issueNumber: '41125',
    participant: 'dylanatexe',
    result: 'Issue persisted',
    outcome: 'still_affected',
    summary: 'Tested combinations after v1.25.12 and confirmed the anonymous-to-email OTP bypass still persisted.',
    role: 'Original reporter',
  },
  {
    issueNumber: '40625',
    participant: 'IPJT',
    result: 'Unconfirmed',
    outcome: 'unconfirmed',
    summary: 'Received follow-up prompt after v1.25.12 on PG dump version mismatch without explicit resolution confirmation.',
    role: 'Original reporter',
  },
  {
    issueNumber: '40985',
    participant: 'jdgamble555',
    result: 'Unconfirmed',
    outcome: 'unconfirmed',
    summary: 'Continued technical discussion on getClaims vs getUser helpers without closing out the documentation request.',
    role: 'Original reporter',
  },
  {
    issueNumber: '38005',
    participant: 'nicitaacom',
    result: 'No clear resolution',
    outcome: 'unrelated',
    summary: 'Issue received an automated inactivity closure notice without confirming whether the auth email bug was fixed.',
    role: 'Original reporter',
  },
];

export const KEY_FINDINGS = [
  {
    index: '01',
    title: 'Low observable follow-up',
    stat: '2.77% / 5.69%',
    body: 'Only 2.77% of all 829 frozen issue–participant pairs had a same-issue follow-up in the 30-day after window. Within the 334 product-feedback pairs (excluding PRs), the rate was 5.69%.',
  },
  {
    index: '02',
    title: 'Very little explicit resolution evidence',
    stat: '1 of 334',
    body: 'Only one of 334 product-feedback pairs contained a clear resolution confirmation (#40686), while one showed continued failure (#41125). The remaining 17 follow-ups were unclear or unrelated.',
  },
  {
    index: '03',
    title: 'A large verification gap',
    stat: '315 pairs',
    body: '315 product-feedback pairs (94.31%) produced zero observable same-issue follow-up after v1.25.12. Without active outreach, silence makes it impossible to tell fixed issues apart from abandoned ones.',
  },
] as const;
