import React, { useCallback, useEffect, useRef, useState } from 'react';
import { MANIFESTO_TOKENS } from '../../data/engineeringData';
import { AstrolabeCanvas, LIFECYCLE_STAGES } from './AstrolabeCanvas';

/**
 * SPREAD II — OPEN BOOK SPREAD: 4-STAGE REQUEST-LIFECYCLE CALIBRE + WORD-SCRUBBED MANIFESTO
 * Left 38% verso page holds the interactive 4-Stage Reliability Calibre (01 VALIDATE -> 02 INFER ->
 * 03 FALLBACK -> 04 VERIFY) synced 1:1 with scroll progress, live stage readout, and clickable metrics;
 * Right 62% recto page illuminates word-by-word with vertical settle on scroll.
 */
export const ScrollThesis: React.FC<{ theme: 'obsidian' | 'paper' }> = React.memo(
  ({ theme }) => {
    const trackRef = useRef<HTMLElement | null>(null);
    const wordRefs = useRef<Array<HTMLSpanElement | null>>([]);
    const progressBarRef = useRef<HTMLDivElement | null>(null);
    const progressRef = useRef<number>(0);

    const [activeStage, setActiveStage] = useState<number>(0);
    const lastManualAtRef = useRef<number>(0);
    const inViewRef = useRef<boolean>(false);

    const selectStageManually = useCallback((idx: number) => {
      lastManualAtRef.current = Date.now();
      setActiveStage(idx);
    }, []);

    useEffect(() => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) {
        wordRefs.current.forEach((el, idx) => {
          if (!el) return;
          el.style.color = MANIFESTO_TOKENS[idx]?.accent
            ? 'var(--color-accent)'
            : 'var(--color-ink)';
          el.style.transform = 'none';
        });
        return;
      }

      let raf = 0;
      const sync = () => {
        const track = trackRef.current;
        if (!track) return;
        const rect = track.getBoundingClientRect();
        const total = Math.max(1, rect.height - window.innerHeight * 0.72);
        const scrolled = -rect.top + window.innerHeight * 0.28;
        const p = Math.min(1, Math.max(0, scrolled / total));
        progressRef.current = p;

        if (progressBarRef.current) {
          progressBarRef.current.style.transform = `scaleX(${p.toFixed(3)})`;
        }

        // Sync active stage from scroll when user hasn't just clicked a pole manually
        if (p > 0.03 && p < 0.99 && Date.now() - lastManualAtRef.current > 900) {
          const nextStage = Math.min(3, Math.floor(p * 4));
          setActiveStage((prev) => (prev === nextStage ? prev : nextStage));
        }

        const n = MANIFESTO_TOKENS.length;
        for (let i = 0; i < n; i++) {
          const el = wordRefs.current[i];
          if (!el) continue;
          const start = (i / n) * 0.8;
          const end = start + 0.2;
          const local = Math.min(1, Math.max(0, (p - start) / (end - start)));
          const pct = Math.round(local * 100);
          const lift = ((1 - local) * 6).toFixed(2);
          const target = MANIFESTO_TOKENS[i]?.accent
            ? 'var(--color-accent)'
            : 'var(--color-ink)';

          el.style.transform =
            pct >= 100 ? 'translate3d(0, 0, 0)' : `translate3d(0, ${lift}px, 0)`;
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

    // Gentle auto-cycle across 01 -> 02 -> 03 -> 04 when user pauses inside Section II
    useEffect(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const track = trackRef.current;
      if (!track) return;

      const io = new IntersectionObserver(
        (entries) => {
          inViewRef.current = Boolean(entries[0]?.isIntersecting);
        },
        { threshold: 0.15 }
      );
      io.observe(track);

      const timer = window.setInterval(() => {
        if (!inViewRef.current || document.hidden) return;
        if (Date.now() - lastManualAtRef.current < 3200) return;
        setActiveStage((s) => (s + 1) % 4);
      }, 3400);

      return () => {
        io.disconnect();
        window.clearInterval(timer);
      };
    }, []);

    const stage = LIFECYCLE_STAGES[activeStage] || LIFECYCLE_STAGES[0];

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
              <span className="num text-[12px] text-accent">Section II / VII</span>
              <div className="flex items-center gap-3">
                <span className="text-[12.5px] text-muted">
                  Request lifecycle: 01 Validate &rarr; 04 Verify
                </span>
                <div className="h-[2px] w-24 bg-rule overflow-hidden">
                  <div
                    ref={progressBarRef}
                    className="h-full bg-accent origin-left transition-transform duration-150 ease-out"
                    style={{ transform: 'scaleX(0)' }}
                  />
                </div>
              </div>
            </div>

            {/* Open Book Spread: 38% Verso | Spine | 62% Recto */}
            <div className="book-spread-grid my-auto py-6">
              {/* VERSO PAGE: 4-Stage Reliability Calibre + Live Stage Readout + Interactive Metrics */}
              <div className="book-verso flex flex-col justify-between gap-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="num text-[11.5px] text-accent">
                      4-Stage Request-Lifecycle Calibre
                    </div>
                    <p className="text-[13px] text-ink-2 max-w-[34ch]">
                      Scroll or tap any gate (01&ndash;04) to inspect how every API &amp; ML service handles live traffic.
                    </p>
                  </div>
                  <span className="num text-[11.5px] text-muted shrink-0">
                    Gate {stage.code}/04
                  </span>
                </div>

                <AstrolabeCanvas
                  theme={theme}
                  activeStage={activeStage}
                  progressRef={progressRef}
                  onSelectStage={selectStageManually}
                />

                {/* Live Transitioning Stage Telemetry Readout */}
                <div
                  key={stage.code}
                  className="stage-readout-enter border border-rule-2 bg-paper px-3.5 py-2.5 space-y-1"
                >
                  <div className="flex items-center justify-between gap-2 text-[11.5px]">
                    <span className="num text-accent">
                      {stage.code} &middot; {stage.shortLabel}
                    </span>
                    <span className="text-ink font-medium">{stage.title}</span>
                  </div>
                  <p className="text-[12.5px] text-ink-2 leading-snug">
                    {stage.detail}
                  </p>
                </div>

                {/* 4 Interactive Proof Tiles Synced 1:1 With the Calibre Needle */}
                <div className="grid grid-cols-2 gap-2.5 border-t border-rule pt-4">
                  {LIFECYCLE_STAGES.map((item) => {
                    const selected = item.index === activeStage;
                    return (
                      <button
                        key={item.code}
                        type="button"
                        onClick={() => selectStageManually(item.index)}
                        onMouseEnter={() => selectStageManually(item.index)}
                        className={`calibre-metric-tile text-left ${
                          selected ? 'is-selected' : ''
                        }`}
                      >
                        <div className="flex items-center justify-between text-[11.5px] text-muted">
                          <span>{item.metricLabel}</span>
                          <span className="num text-[10.5px] text-accent">
                            {item.code}
                          </span>
                        </div>
                        <div
                          className={`num mt-0.5 text-[18px] sm:text-[19px] transition-colors ${
                            selected ? 'text-accent' : 'text-ink'
                          }`}
                        >
                          {item.metricValue}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* RECTO PAGE: Monumental Word-Scrubbed Manifesto */}
              <div className="book-recto flex flex-col justify-center gap-6">
                <h2 className="thesis-statement">
                  {MANIFESTO_TOKENS.map((token, idx) => (
                    <React.Fragment key={`${token.word}-${idx}`}>
                      <span
                        ref={(el) => {
                          wordRefs.current[idx] = el;
                        }}
                        className="inline-block will-change-transform transition-colors duration-150"
                        style={{ color: 'var(--color-muted)' }}
                      >
                        {token.word}
                      </span>
                      {idx < MANIFESTO_TOKENS.length - 1 ? ' ' : ''}
                    </React.Fragment>
                  ))}
                </h2>

                {/* Active Stage Pill Strip Under Manifesto */}
                <div className="flex flex-wrap items-center gap-2 pt-2">
                  {LIFECYCLE_STAGES.map((item) => (
                    <button
                      key={item.code}
                      type="button"
                      onClick={() => selectStageManually(item.index)}
                      className={`folio-tab ${
                        activeStage === item.index ? '!border-accent !text-ink' : ''
                      }`}
                      aria-pressed={activeStage === item.index}
                    >
                      <span className="num text-[11px] text-accent">{item.code}</span>
                      <span>{item.shortLabel}</span>
                    </button>
                  ))}
                </div>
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
