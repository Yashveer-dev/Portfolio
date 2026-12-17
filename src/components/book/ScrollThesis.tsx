import React, { useEffect, useRef } from 'react';
import { MANIFESTO_TOKENS } from '../../data/engineeringData';
import { AstrolabeCanvas } from './AstrolabeCanvas';

/**
 * SPREAD II — OPEN BOOK SPREAD: VERSO ASTROLABE CALIBRE + RECTO WORD-SCRUBBED MANIFESTO
 * Left 38% verso page holds the live scroll-driven Horological Tensor Calibre + 4 invariants;
 * Right 62% recto page across the central binding spine illuminates word-by-word on scroll.
 */
export const ScrollThesis: React.FC<{ theme: 'obsidian' | 'paper' }> = React.memo(
  ({ theme }) => {
    const trackRef = useRef<HTMLElement | null>(null);
    const wordRefs = useRef<Array<HTMLSpanElement | null>>([]);
    const progressBarRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) {
        wordRefs.current.forEach((el, idx) => {
          if (!el) return;
          el.style.color = MANIFESTO_TOKENS[idx]?.accent
            ? 'var(--color-accent)'
            : 'var(--color-ink)';
        });
        return;
      }

      let raf = 0;
      const sync = () => {
        const track = trackRef.current;
        if (!track) return;
        const rect = track.getBoundingClientRect();
        const total = Math.max(1, rect.height - window.innerHeight * 0.62);
        const scrolled = -rect.top + window.innerHeight * 0.35;
        const p = Math.min(1, Math.max(0, scrolled / total));

        if (progressBarRef.current) {
          progressBarRef.current.style.transform = `scaleX(${p.toFixed(3)})`;
        }

        const n = MANIFESTO_TOKENS.length;
        for (let i = 0; i < n; i++) {
          const el = wordRefs.current[i];
          if (!el) continue;
          const start = (i / n) * 0.82;
          const end = start + 0.18;
          const local = Math.min(1, Math.max(0, (p - start) / (end - start)));
          const pct = Math.round(local * 100);
          const target = MANIFESTO_TOKENS[i]?.accent
            ? 'var(--color-accent)'
            : 'var(--color-ink)';
          el.style.color =
            pct <= 0
              ? 'var(--color-muted)'
              : pct >= 100
                ? target
                : `color-mix(in oklab, ${target} ${pct}%, var(--color-muted))`;
        }
      };

      const onScroll = () => {
        if (raf) return;
        raf = window.requestAnimationFrame(() => {
          raf = 0;
          sync();
        });
      };

      sync();
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll, { passive: true });
      return () => {
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onScroll);
        if (raf) window.cancelAnimationFrame(raf);
      };
    }, []);

    return (
      <section
        id="thesis"
        ref={(el) => {
          trackRef.current = el;
        }}
        className="thesis-track book-sheet"
      >
        <div className="thesis-sticky">
          <div className="container flex h-full flex-col justify-between py-10">
            {/* Running Section Header */}
            <div className="folio-running-head">
              <span className="num text-[12px] text-accent">Section II / VI</span>
              <div className="flex items-center gap-3">
                <span className="text-[12.5px] text-muted">Engineering approach</span>
                <div className="h-[2px] w-20 bg-rule overflow-hidden">
                  <div
                    ref={progressBarRef}
                    className="h-full bg-accent origin-left"
                    style={{ transform: 'scaleX(0)' }}
                  />
                </div>
              </div>
            </div>

            {/* Open Book Spread: 38% Verso | Spine | 62% Recto */}
            <div className="book-spread-grid my-auto py-6">
              {/* VERSO PAGE: Engineering Focus + Key Metrics */}
              <div className="book-verso flex flex-col justify-between gap-6">
                <div className="space-y-1">
                  <div className="num text-[12px] text-muted">Engineering focus</div>
                  <p className="text-[13.5px] text-ink-2 max-w-[32ch]">
                    Input validation, timeout fallbacks, and automated regression tests.
                  </p>
                </div>

                <AstrolabeCanvas theme={theme} />

                <dl className="grid grid-cols-2 gap-4 border-t border-rule pt-4">
                  <div>
                    <dt className="text-[12px] text-muted">OpenELIS Java</dt>
                    <dd className="num mt-0.5 text-[20px] text-ink">4,447 files</dd>
                  </div>
                  <div>
                    <dt className="text-[12px] text-muted">MockMvc tests</dt>
                    <dd className="num mt-0.5 text-[20px] text-accent">8 / 8 green</dd>
                  </div>
                  <div>
                    <dt className="text-[12px] text-muted">Local ONNX CPU</dt>
                    <dd className="num mt-0.5 text-[20px] text-ink">~21 ms</dd>
                  </div>
                  <div>
                    <dt className="text-[12px] text-muted">Indic languages</dt>
                    <dd className="num mt-0.5 text-[20px] text-ink">12 + Voice</dd>
                  </div>
                </dl>
              </div>

              {/* RECTO PAGE: Monumental Word-Scrubbed Manifesto */}
              <div className="book-recto flex flex-col justify-center">
                <h2 className="thesis-statement">
                  {MANIFESTO_TOKENS.map((token, idx) => (
                    <React.Fragment key={`${token.word}-${idx}`}>
                      <span
                        ref={(el) => {
                          wordRefs.current[idx] = el;
                        }}
                        style={{ color: 'var(--color-muted)' }}
                      >
                        {token.word}
                      </span>
                      {idx < MANIFESTO_TOKENS.length - 1 ? ' ' : ''}
                    </React.Fragment>
                  ))}
                </h2>
              </div>
            </div>

            <div className="flex items-baseline justify-between border-t border-rule pt-3 text-[12px] text-muted">
              <span>Java 21, Python, and TypeScript</span>
              <span className="num">02 / 06</span>
            </div>
          </div>
        </div>
      </section>
    );
  }
);
