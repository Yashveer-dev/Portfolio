import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { CONTACT_EMAIL, VERIFIED_ENDPOINTS } from '../../data/engineeringData';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onCopyEmail: () => void;
}

const SECTION_JUMPS = [
  { label: 'Jump to Hero & Live Deployments', note: '#top', href: '#top', keywords: 'hero top deployments vision odin' },
  { label: 'Jump to Venture Infrastructure & MCP Bench', note: '#ventures', href: '#ventures', keywords: 'odin vision preneurx mcp failover' },
  { label: 'Jump to Basel III Wholesale Risk Simulator', note: '#risk', href: '#risk', keywords: 'basel risk crisil s&p finbert' },
  { label: 'Jump to Shipped Systems & Hackathon Winners', note: '#systems', href: '#systems', keywords: 'krishimitra agrimonitor spring boot redis' },
  { label: 'Jump to Heterogeneous GPU Kernel Workbench', note: '#compute', href: '#compute', keywords: 'cuda rocm hip webgpu c++20' },
  { label: 'Jump to 5-Track Engineering Resumes & Honors', note: '#resumes', href: '#resumes', keywords: 'resumes cv pdf download honors credentials' },
];

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  onClose,
  onCopyEmail,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (open) onClose();
      } else if (e.key === 'Escape' && open) {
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

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const all = [
      ...SECTION_JUMPS.map((s) => ({ ...s, external: false })),
      ...VERIFIED_ENDPOINTS.map((e) => ({ ...e, external: true })),
    ];
    if (!q) return all;
    return all.filter((item) =>
      `${item.label} ${item.note} ${item.keywords}`.toLowerCase().includes(q)
    );
  }, [query]);

  if (!open) return null;

  return (
    <div
      className="cmd-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Quick navigation and engineering index"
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
            placeholder="Filter ventures, repositories, or 1-page resume PDFs..."
            aria-label="Filter ventures, repositories, or resume PDFs"
            className="w-full bg-transparent text-[15px] text-ink placeholder:text-muted focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command index"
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

          {results.map((item) => (
            <a
              key={`${item.label}-${item.href}`}
              href={item.href}
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'noreferrer' : undefined}
              onClick={onClose}
              className="flex items-center justify-between gap-4 px-4 py-3 text-[14px] no-underline hover:bg-paper-2"
            >
              <span className="text-ink">{item.label}</span>
              <span className="inline-flex items-center gap-1.5 text-[12.5px] text-muted shrink-0">
                <span>{item.note}</span>
                {item.external && <ArrowUpRight size={13} strokeWidth={1.5} aria-hidden="true" />}
              </span>
            </a>
          ))}

          {results.length === 0 && (
            <p className="px-4 py-6 text-[14px] text-muted">
              No matching systems or resume tracks for that query.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
