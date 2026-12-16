import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { CONTACT_EMAIL, VERIFIED_ENDPOINTS } from '../../data/engineeringData';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onCopyEmail: () => void;
  onJumpSection: (id: string) => void;
}

const CHAPTER_JUMPS = [
  { label: 'Chapter I: Cover & Portrait', note: 'Folio I', id: 'cover', keywords: 'cover hero portrait yashveer' },
  { label: 'Chapter II: Engineering Thesis', note: 'Folio II', id: 'thesis', keywords: 'thesis manifesto invariants metrics' },
  { label: 'Chapter III: Selected Works & Case Studies', note: 'Folio III', id: 'works', keywords: 'works case studies odin vision basel aeropulse krishimitra' },
  { label: 'Chapter IV: Interactive Proof Appendix', note: 'Folio IV', id: 'lab', keywords: 'lab proof mcp failover basel stress gpu cuda rocm' },
  { label: 'Chapter V: Career Record & Five Resumes', note: 'Folio V', id: 'record', keywords: 'record resumes cv pdf honors vit amd' },
  { label: 'Chapter VI: Colophon & Direct Inbox', note: 'Folio VI', id: 'colophon', keywords: 'colophon contact email studio llms' },
];

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  onClose,
  onCopyEmail,
  onJumpSection,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (open) {
      setQuery('');
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  const filteredChapters = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return CHAPTER_JUMPS;
    return CHAPTER_JUMPS.filter((item) =>
      `${item.label} ${item.note} ${item.keywords}`.toLowerCase().includes(q)
    );
  }, [query]);

  const filteredExternal = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return VERIFIED_ENDPOINTS;
    return VERIFIED_ENDPOINTS.filter((item) =>
      `${item.label} ${item.note} ${item.keywords}`.toLowerCase().includes(q)
    );
  }, [query]);

  if (!open) return null;

  return (
    <div
      className="cmd-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Monograph index and quick navigation"
      onClick={onClose}
    >
      <div className="cmd-panel" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-3 border-b border-rule px-4 py-3">
          <Search size={16} strokeWidth={1.6} className="text-muted shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Turn to chapter, live deployment, repository, or 1-page resume..."
            aria-label="Filter chapters, deployments, repositories, or resume PDFs"
            className="w-full bg-transparent text-[15px] text-ink placeholder:text-muted focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close monograph index"
            className="inline-flex h-8 w-8 items-center justify-center rounded-pill text-muted hover:text-ink"
          >
            <X size={16} strokeWidth={1.6} aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[380px] overflow-y-auto divide-y divide-rule">
          <button
            type="button"
            onClick={() => {
              onCopyEmail();
              onClose();
            }}
            className="flex w-full items-center justify-between gap-4 px-4 py-3 text-left text-[14px] hover:bg-paper-2"
          >
            <span className="text-ink">Copy direct email address</span>
            <span className="num text-[12.5px] text-muted">{CONTACT_EMAIL}</span>
          </button>

          {filteredChapters.map((ch) => (
            <button
              key={ch.id}
              type="button"
              onClick={() => {
                onClose();
                onJumpSection(ch.id);
              }}
              className="flex w-full items-center justify-between gap-4 px-4 py-3 text-left text-[14px] hover:bg-paper-2"
            >
              <span className="text-ink">{ch.label}</span>
              <span className="num text-[12.5px] text-accent">{ch.note}</span>
            </button>
          ))}

          {filteredExternal.map((item) => (
            <a
              key={`${item.label}-${item.href}`}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              onClick={onClose}
              className="flex items-center justify-between gap-4 px-4 py-3 text-[14px] no-underline hover:bg-paper-2"
            >
              <span className="text-ink">{item.label}</span>
              <span className="inline-flex items-center gap-1.5 text-[12.5px] text-muted shrink-0">
                <span>{item.note}</span>
                <ArrowUpRight size={13} strokeWidth={1.5} aria-hidden="true" />
              </span>
            </a>
          ))}

          {filteredChapters.length === 0 && filteredExternal.length === 0 && (
            <p className="px-4 py-6 text-[14px] text-muted">
              No matching chapters or systems for that query.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
