import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Search,
  X,
} from 'lucide-react';
import {
  CHAMBERS,
  CONTACT_EMAIL,
  VERIFIED_ENDPOINTS,
} from '../../data/engineeringData';
import {
  ViewMode,
  spatialState,
  subscribeSpatialFrame,
} from '../../engine/spatialStore';

interface SpatialHudProps {
  viewMode: ViewMode;
  isCompact: boolean;
  onSelectChamber: (index: number) => void;
  onToggleViewMode: (next: ViewMode) => void;
  copiedEmail: boolean;
  onCopyEmail: () => void;
  commandOpen: boolean;
  onSetCommandOpen: (open: boolean) => void;
}

export const SpatialHud: React.FC<SpatialHudProps> = React.memo(({
  viewMode,
  isCompact,
  onSelectChamber,
  onToggleViewMode,
  copiedEmail,
  onCopyEmail,
  commandOpen,
  onSetCommandOpen,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);
  const zReadoutRef = useRef<HTMLDivElement | null>(null);
  const tickBarRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const lastActiveRef = useRef<number>(-1);

  const isMac =
    typeof navigator !== 'undefined' &&
    /Mac|iPhone|iPad|iPod/i.test(navigator.userAgent);

  // Update BOTH Z coordinate and active Vernier tick directly via DOM refs -> 0 React renders ever!
  useEffect(() => {
    const syncTicks = () => {
      if (zReadoutRef.current) {
        zReadoutRef.current.textContent = `Z ${Math.round(-spatialState.cameraZ)}`;
      }
      const active = spatialState.activeChamber;
      if (active !== lastActiveRef.current) {
        lastActiveRef.current = active;
        for (let i = 0; i < CHAMBERS.length; i++) {
          const bar = tickBarRefs.current[i];
          if (!bar) continue;
          bar.style.width = i === active ? '22px' : '10px';
          bar.style.background = i === active ? 'var(--color-ink)' : 'var(--color-rule-2)';
        }
      }
    };
    syncTicks();
    return subscribeSpatialFrame(syncTicks);
  }, []);

  useEffect(() => {
    if (commandOpen) {
      setQuery('');
      window.setTimeout(() => inputRef.current?.focus(), 10);
    }
  }, [commandOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onSetCommandOpen(!commandOpen);
        return;
      }
      if (e.key === 'Escape' && commandOpen) {
        e.preventDefault();
        onSetCommandOpen(false);
        return;
      }
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || commandOpen) return;

      if (e.key >= '1' && e.key <= '6') {
        onSelectChamber(Number(e.key) - 1);
      } else if (e.key.toLowerCase() === 'c' && !e.metaKey && !e.ctrlKey) {
        onCopyEmail();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [commandOpen, onCopyEmail, onSelectChamber, onSetCommandOpen]);

  const filteredChambers = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return CHAMBERS;
    return CHAMBERS.filter(
      (c) =>
        c.shortTitle.toLowerCase().includes(q) ||
        c.code.includes(q) ||
        c.keywords.includes(q)
    );
  }, [query]);

  const filteredEndpoints = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return VERIFIED_ENDPOINTS;
    return VERIFIED_ENDPOINTS.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.note.toLowerCase().includes(q) ||
        item.keywords.includes(q)
    );
  }, [query]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 ${
          viewMode === 'flat'
            ? 'border-b border-rule bg-paper'
            : 'pointer-events-none'
        }`}
        style={{ height: 'var(--banner-height)', zIndex: 'var(--z-sticky-nav)' }}
      >
        <div className="container flex h-full items-center justify-between gap-4">
          <a
            href="#identity"
            onClick={(e) => {
              e.preventDefault();
              onSelectChamber(0);
            }}
            className="pointer-events-auto inline-flex min-h-[36px] items-center gap-2.5 text-[14.5px] font-normal text-ink no-underline"
          >
            <span
              aria-hidden="true"
              className="inline-block h-1.5 w-1.5 rounded-pill bg-accent"
            />
            <span>Yashveer Shukla</span>
          </a>

          <div className="pointer-events-auto flex items-center gap-2 sm:gap-3">
            {!isCompact && (
              <button
                type="button"
                onClick={() =>
                  onToggleViewMode(viewMode === 'spatial' ? 'flat' : 'spatial')
                }
                className="hidden lg:inline-flex min-h-[36px] items-center px-2 text-[13px] text-muted transition-colors hover:text-ink whitespace-nowrap"
              >
                {viewMode === 'spatial' ? 'Flat index' : 'Spatial Z'}
              </button>
            )}

            <button
              type="button"
              onClick={() => onSetCommandOpen(true)}
              aria-label="Open command index"
              className="btn-quiet !min-h-[36px] !px-3 text-[13px]"
            >
              <span>Index</span>
              <span className="hidden sm:inline text-muted text-[12px]">{isMac ? '⌘K' : 'Ctrl K'}</span>
            </button>

            <button
              type="button"
              onClick={onCopyEmail}
              className="btn-quiet !min-h-[36px] !px-3.5 text-[13px]"
            >
              {copiedEmail ? (
                <>
                  <Check size={13} strokeWidth={1.75} className="text-accent" aria-hidden="true" />
                  <span className="text-ink">Copied</span>
                </>
              ) : (
                <>
                  <Copy size={13} strokeWidth={1.5} aria-hidden="true" />
                  <span>Email</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      <nav
        aria-label="Spatial depth chambers"
        className="fixed right-5 top-1/2 hidden xl:flex -translate-y-1/2 flex-col items-end gap-2.5"
        style={{ zIndex: 'var(--z-sticky)' }}
      >
        <div
          ref={zReadoutRef}
          aria-hidden="true"
          className="mb-1 text-[11px] text-muted num whitespace-nowrap"
        >
          Z 0
        </div>
        {CHAMBERS.map((ch, idx) => (
          <button
            key={ch.code}
            type="button"
            onClick={() => onSelectChamber(ch.index)}
            aria-label={`Chamber ${ch.code}: ${ch.shortTitle}`}
            className="group relative flex min-h-[24px] items-center justify-end gap-2 py-1"
          >
            <span className="pointer-events-none mr-1 whitespace-nowrap text-[12px] text-ink opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
              {ch.shortTitle}
            </span>
            <span
              ref={(el) => {
                tickBarRefs.current[idx] = el;
              }}
              aria-hidden="true"
              className="block h-[1px] transition-colors"
              style={{
                width: idx === 0 ? '22px' : '10px',
                background: idx === 0 ? 'var(--color-ink)' : 'var(--color-rule-2)',
              }}
            />
          </button>
        ))}
      </nav>

      {commandOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Command index"
          className="fixed inset-0 flex items-start justify-center px-4 pt-20"
          style={{
            background: 'var(--color-overlay)',
            zIndex: 'var(--z-modal)',
          }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onSetCommandOpen(false);
          }}
        >
          <div className="w-full max-w-[540px] rounded-card border border-rule-2 bg-paper-2 p-3">
            <div className="flex items-center gap-2.5 border-b border-rule px-2 pb-3">
              <Search size={15} strokeWidth={1.5} className="text-muted" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to chamber, venture, or stack (CUDA, Basel, MCP)"
                className="w-full border-0 bg-transparent text-[14.5px] text-ink placeholder:text-muted focus:outline-none"
              />
              <button
                type="button"
                onClick={() => onSetCommandOpen(false)}
                aria-label="Close command index"
                className="p-1 text-muted hover:text-ink"
              >
                <X size={15} strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>

            <div className="max-h-[58dvh] overflow-y-auto py-2">
              <div className="px-2 py-1 text-[12px] text-muted">Chambers (keys 1 to 6)</div>
              <div className="divide-y divide-rule px-2 pb-3">
                {filteredChambers.map((c) => (
                  <button
                    key={c.code}
                    type="button"
                    onClick={() => {
                      onSelectChamber(c.index);
                      onSetCommandOpen(false);
                    }}
                    className="flex w-full items-center justify-between py-2 text-left text-[13.5px] text-ink hover:text-accent"
                  >
                    <span>{c.shortTitle}</span>
                    <span className="num text-[12px] text-muted">{c.code}</span>
                  </button>
                ))}
              </div>

              <div className="px-2 py-1 text-[12px] text-muted">Deployments &amp; repositories</div>
              <div className="divide-y divide-rule px-2">
                {filteredEndpoints.map((ep) => (
                  <a
                    key={ep.href}
                    href={ep.href}
                    target={ep.href.startsWith('http') ? '_blank' : undefined}
                    rel={ep.href.startsWith('http') ? 'noreferrer' : undefined}
                    onClick={() => onSetCommandOpen(false)}
                    className="flex items-center justify-between gap-3 py-2 text-[13.5px] text-ink no-underline hover:text-accent"
                  >
                    <span>{ep.label}</span>
                    <span className="flex items-center gap-1.5 text-[12px] text-muted">
                      <span>{ep.note}</span>
                      <ArrowUpRight size={13} strokeWidth={1.5} aria-hidden="true" />
                    </span>
                  </a>
                ))}
              </div>

              <div className="mt-2 border-t border-rule px-2 pt-2.5 flex items-center justify-between text-[12.5px] text-muted">
                <span>Direct email</span>
                <button
                  type="button"
                  onClick={() => {
                    onCopyEmail();
                    onSetCommandOpen(false);
                  }}
                  className="text-ink hover:text-accent"
                >
                  Copy {CONTACT_EMAIL}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
});
