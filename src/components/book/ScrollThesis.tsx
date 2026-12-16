import React, { useEffect, useRef } from 'react';
import { MANIFESTO_TOKENS } from '../../data/engineeringData';

/**
 * CHAPTER II — PINNED SCROLL-SCRUBBED THESIS SPREAD
 * Zero React re-renders during scroll: updates each word's opacity directly
 * on the GPU compositor from 0.16 -> 1.0 as the reader turns through the 185vh spread.
 */
export const ScrollThesis: React.FC = React.memo(() => {
  const trackRef = useRef<HTMLElement | null>(null);
  const wordRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      wordRefs.current.forEach((el) => {
        if (el) el.style.opacity = '1';
      });
      return;
    }

    let raf = 0;
    const sync = () => {
      const track = trackRef.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      const total = Math.max(1, rect.height - window.innerHeight * 0.88);
      const scrolled = -rect.top + window.innerHeight * 0.18;
      const p = Math.min(1, Math.max(0, scrolled / total));

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${p.toFixed(3)})`;
      }

      const n = MANIFESTO_TOKENS.length;
      for (let i = 0; i < n; i++) {
        const el = wordRefs.current[i];
        if (!el) continue;
        const start = (i / n) * 0.84;
        const end = start + 0.16;
        const local = Math.min(1, Math.max(0, (p - start) / (end - start)));
        el.style.opacity = (0.16 + local * 0.84).toFixed(3);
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
      className="thesis-track"
    >
      <div className="thesis-sticky">
        <div className="container flex h-full flex-col justify-between py-12 sm:py-16">
          <div className="flex items-baseline justify-between gap-4 border-b border-rule pb-4 text-[13.5px] text-muted">
            <span>Chapter II, Engineering thesis</span>
            <div className="flex items-center gap-3">
              <span className="hidden sm:inline">Scroll to illuminate</span>
              <div className="h-[2px] w-20 bg-rule overflow-hidden">
                <div
                  ref={progressBarRef}
                  className="h-full bg-accent origin-left"
                  style={{ transform: 'scaleX(0)' }}
                />
              </div>
            </div>
          </div>

          <div className="my-auto py-8">
            <h2 className="thesis-statement">
              {MANIFESTO_TOKENS.map((token, idx) => (
                <React.Fragment key={`${token.word}-${idx}`}>
                  <span
                    ref={(el) => {
                      wordRefs.current[idx] = el;
                    }}
                    className={token.accent ? 'text-accent' : 'text-ink'}
                    style={{ opacity: 0.16 }}
                  >
                    {token.word}
                  </span>
                  {idx < MANIFESTO_TOKENS.length - 1 ? ' ' : ''}
                </React.Fragment>
              ))}
            </h2>
          </div>

          <dl className="grid grid-cols-2 lg:grid-cols-4 gap-6 border-t border-rule pt-6">
            <div>
              <dt className="text-[13px] text-muted">S&amp;P Global &amp; CRISIL 2026</dt>
              <dd className="num mt-1 text-[22px] sm:text-[26px] text-ink">$278.5M EAD</dd>
            </div>
            <div>
              <dt className="text-[13px] text-muted">AMD AI Developer Program</dt>
              <dd className="num mt-1 text-[22px] sm:text-[26px] text-accent">Top 0.4% global</dd>
            </div>
            <div>
              <dt className="text-[13px] text-muted">Offline rural ONNX vision</dt>
              <dd className="num mt-1 text-[22px] sm:text-[26px] text-ink">&lt;2.0 sec</dd>
            </div>
            <div>
              <dt className="text-[13px] text-muted">Transactional Redis read-aside</dt>
              <dd className="num mt-1 text-[22px] sm:text-[26px] text-ink">-45% p95</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
});
