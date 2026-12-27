import type { ReactNode } from 'react';
import { ArrowUpRight, MessageSquare } from 'lucide-react';

interface GitHubComment {
  comment_id: number;
  user_login: string;
  user_id: string;
  body: string;
  created_at: string;
  url: string;
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

function getInitials(username: string) {
  const clean = username.replace(/[^a-zA-Z0-9]/g, '');
  return (clean.slice(0, 2) || username.slice(0, 2)).toUpperCase();
}

/** Render inline GitHub markdown tokens safely as React nodes */
function renderInline(text: string, keyPrefix: string): ReactNode[] {
  // Matches: [label](url), `code`, **bold**, @mention
  const tokenRegex =
    /(\[[^\]]+\]\(https?:\/\/[^\s)]+\)|`[^`]+`|\*\*[^*]+\*\*|@[a-zA-Z0-9-]+(?:\[bot\])?)/g;
  const parts: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let idx = 0;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const token = match[0];
    const key = `${keyPrefix}-${idx++}`;

    if (token.startsWith('[')) {
      const m = token.match(/^\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)$/);
      if (m) {
        parts.push(
        <a
          key={key}
          href={m[2]}
          target="_blank"
          rel="noreferrer"
          className="break-all font-medium text-zinc-900 underline decoration-zinc-300 underline-offset-2 transition-colors hover:text-zinc-600 hover:decoration-zinc-900"
        >
          {m[1]}
        </a>
        );
      } else {
        parts.push(token);
      }
    } else if (token.startsWith('`')) {
      parts.push(
        <code
          key={key}
          className="[overflow-wrap:anywhere] rounded border border-zinc-200/80 bg-zinc-100 px-1.5 py-0.5 font-mono text-[11px] text-zinc-900"
        >
          {token.slice(1, -1)}
        </code>
      );
    } else if (token.startsWith('**')) {
      parts.push(
        <strong key={key} className="font-semibold text-zinc-950">
          {token.slice(2, -2)}
        </strong>
      );
    } else if (token.startsWith('@')) {
      parts.push(
        <span
          key={key}
          className="rounded bg-zinc-100 px-1 py-0.5 font-mono text-[11.5px] font-medium text-zinc-900"
        >
          {token}
        </span>
      );
    }

    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }
  return parts;
}

/** Render block-level GitHub markdown (fenced code blocks, blockquotes, paragraphs) */
export function GitHubMarkdown({ content }: { content: string }) {
  const normalized = content.replace(/\r\n/g, '\n').trim();
  const blocks: ReactNode[] = [];
  const lines = normalized.split('\n');

  let i = 0;
  let blockKey = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Fenced code block ```
    if (line.trimStart().startsWith('```')) {
      const lang = line.trimStart().slice(3).trim();
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trimStart().startsWith('```')) {
        codeLines.push(lines[i]);
        i++;
      }
      i++; // skip closing ```
      blocks.push(
        <div
          key={`code-${blockKey++}`}
          className="my-2 w-full max-w-full overflow-hidden rounded-lg border border-zinc-200 bg-zinc-50"
        >
          {lang && (
            <div className="border-b border-zinc-200/80 bg-zinc-100/70 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-zinc-500">
              {lang}
            </div>
          )}
          <pre className="w-full max-w-full overflow-x-auto p-3 font-mono text-[11.5px] leading-relaxed text-zinc-800">
            <code>{codeLines.join('\n')}</code>
          </pre>
        </div>
      );
      continue;
    }

    // Blockquote lines >
    if (line.trimStart().startsWith('>')) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trimStart().startsWith('>')) {
        quoteLines.push(lines[i].trimStart().replace(/^>\s?/, ''));
        i++;
      }
      blocks.push(
        <blockquote
          key={`quote-${blockKey++}`}
          className="my-2 border-l-[3px] border-zinc-300 pl-3 text-xs leading-relaxed text-zinc-500 [overflow-wrap:anywhere]"
        >
          {quoteLines.map((ql, qi) => (
            <p key={qi} className={qi > 0 ? 'mt-1' : ''}>
              {ql ? renderInline(ql, `q-${blockKey}-${qi}`) : '\u00A0'}
            </p>
          ))}
        </blockquote>
      );
      continue;
    }

    // Blank line
    if (line.trim() === '') {
      i++;
      continue;
    }

    // Headings ###
    const headingMatch = line.match(/^(#{1,4})\s+(.+)$/);
    if (headingMatch) {
      blocks.push(
        <div
          key={`h-${blockKey++}`}
          className="mt-2.5 mb-1 text-xs font-semibold text-zinc-950"
        >
          {renderInline(headingMatch[2], `h-${blockKey}`)}
        </div>
      );
      i++;
      continue;
    }

    // Bullet list items (- or *)
    if (/^\s*[-*]\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\s*[-*]\s+/, ''));
        i++;
      }
      blocks.push(
        <ul
          key={`ul-${blockKey++}`}
          className="my-1.5 list-disc space-y-1 pl-4 text-[13px] leading-relaxed text-zinc-700"
        >
          {items.map((item, li) => (
            <li key={li}>{renderInline(item, `li-${blockKey}-${li}`)}</li>
          ))}
        </ul>
      );
      continue;
    }

    // Normal paragraph (gather consecutive plain lines)
    const paraLines: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() !== '' &&
      !lines[i].trimStart().startsWith('```') &&
      !lines[i].trimStart().startsWith('>') &&
      !/^#{1,4}\s+/.test(lines[i]) &&
      !/^\s*[-*]\s+/.test(lines[i])
    ) {
      paraLines.push(lines[i]);
      i++;
    }

    blocks.push(
      <p
        key={`p-${blockKey++}`}
        className="text-[13px] leading-relaxed text-zinc-700 [overflow-wrap:anywhere]"
      >
        {paraLines.map((pl, pi) => (
          <span key={pi}>
            {pi > 0 && <br />}
            {renderInline(pl, `p-${blockKey}-${pi}`)}
          </span>
        ))}
      </p>
    );
  }

  return <div className="min-w-0 max-w-full space-y-2 break-words">{blocks}</div>;
}

export function GitHubCommentCard({
  comment,
  isIssueAuthor,
  accentTone = 'default',
  badgeText,
}: {
  comment: GitHubComment;
  isIssueAuthor?: boolean;
  accentTone?: 'default' | 'after' | 'confirmed_fixed' | 'still_affected';
  badgeText?: string;
}) {
  const borderClass =
    accentTone === 'confirmed_fixed'
      ? 'border-emerald-300'
      : accentTone === 'still_affected'
        ? 'border-rose-300'
        : accentTone === 'after'
          ? 'border-zinc-300'
          : 'border-zinc-200';

  const headerBg =
    accentTone === 'confirmed_fixed'
      ? 'bg-emerald-50/70 border-emerald-200'
      : accentTone === 'still_affected'
        ? 'bg-rose-50/70 border-rose-200'
        : 'bg-zinc-50 border-zinc-200';

  return (
    <div className="relative min-w-0 pl-5 sm:pl-6">
      {/* Timeline Node */}
      <div
        className={`absolute top-3.5 left-0 flex h-5 w-5 -translate-x-1/2 items-center justify-center rounded-full border bg-white ${
          accentTone === 'confirmed_fixed'
            ? 'border-emerald-400 text-emerald-700'
            : accentTone === 'still_affected'
              ? 'border-rose-400 text-rose-700'
              : 'border-zinc-300 text-zinc-500'
        }`}
      >
        <MessageSquare className="h-2.5 w-2.5" />
      </div>

      {/* GitHub-style Comment Box */}
      <article
        className={`relative min-w-0 max-w-full overflow-hidden rounded-xl border bg-white shadow-2xs ${borderClass}`}
      >
        {/* Header Bar */}
        <header
          className={`flex items-center justify-between gap-2 border-b px-3 py-2.5 ${headerBg}`}
        >
          <div className="flex min-w-0 items-center gap-2">
            {/* Avatar Monogram */}
            <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-zinc-200 bg-white font-mono text-[10px] font-semibold text-zinc-700">
              {getInitials(comment.user_login)}
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-1.5 truncate text-xs">
                <span className="truncate font-semibold text-zinc-950">
                  @{comment.user_login}
                </span>
                {isIssueAuthor && (
                  <span className="shrink-0 rounded-full border border-zinc-300 bg-white px-1.5 py-0.2 font-mono text-[9.5px] font-medium text-zinc-600">
                    Author
                  </span>
                )}
              </div>
              <div className="whitespace-nowrap font-mono text-[10px] text-zinc-500">
                {formatDate(comment.created_at)}
              </div>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            {badgeText && (
              <span
                className={`rounded-full border px-2 py-0.5 font-mono text-[10px] font-medium ${
                  accentTone === 'confirmed_fixed'
                    ? 'border-emerald-200 bg-emerald-100/80 text-emerald-800'
                    : accentTone === 'still_affected'
                      ? 'border-rose-200 bg-rose-100/80 text-rose-800'
                      : 'border-zinc-200 bg-white text-zinc-600'
                }`}
              >
                {badgeText}
              </span>
            )}
            <a
              href={comment.url}
              target="_blank"
              rel="noreferrer"
              title="Open comment on GitHub"
              className="inline-flex items-center gap-0.5 rounded-md border border-zinc-200/80 bg-white px-2 py-1 font-mono text-[10.5px] text-zinc-600 transition-colors hover:border-zinc-950 hover:text-zinc-950"
            >
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>
        </header>

        {/* Body */}
        <div className="p-4">
          <GitHubMarkdown content={comment.body} />
        </div>
      </article>
    </div>
  );
}
