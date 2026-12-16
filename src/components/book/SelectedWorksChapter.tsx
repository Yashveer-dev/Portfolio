import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, BookOpen, LayoutGrid, Layers, X } from 'lucide-react';
import {
  BASEL_PORTFOLIO_ROWS,
  CASE_STUDY_PLATES,
  CaseStudyPlate,
} from '../../data/engineeringData';
import { OpticalLoupeFigure } from '../magic/MagicPrimitives';

type WorksViewMode = 'stack' | 'grid';

/**
 * Bespoke live architectural figure for plates that are backend/ML systems
 * (Basel III Risk Engine & KrishimitraAI/AgriMonitor) so every book plate carries visual mass.
 */
const SystemArchitectureVisual: React.FC<{ plate: CaseStudyPlate }> = React.memo(
  ({ plate }) => {
    if (plate.image && plate.alt) {
      return (
        <OpticalLoupeFigure
          src={plate.image}
          alt={plate.alt}
          caption={plate.stack.join(', ')}
        />
      );
    }

    if (plate.id === 'risk') {
      return (
        <div className="border border-rule rounded-card bg-paper p-5 space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-rule pb-3">
            <span className="text-[13px] text-muted">
              Basel III severe shock ledger ($278.50M to $253.52M)
            </span>
            <span className="num text-[14px] text-accent">-8.97% MTM</span>
          </div>
          <div className="space-y-3">
            {BASEL_PORTFOLIO_ROWS.map((row) => {
              const ratio = row.stressedM / row.baselineM;
              return (
                <div key={row.assetClass} className="space-y-1">
                  <div className="flex items-baseline justify-between text-[13px]">
                    <span className="text-ink">{row.assetClass}</span>
                    <span className="num text-ink-2">
                      ${row.stressedM.toFixed(2)}M (+{row.pdShiftBps} bps)
                    </span>
                  </div>
                  <div className="h-[3px] w-full bg-rule overflow-hidden">
                    <div
                      className="h-full bg-accent origin-left"
                      style={{ transform: `scaleX(${ratio.toFixed(3)})` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    return (
      <div className="border border-rule rounded-card bg-paper p-5 space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-rule pb-3">
          <span className="text-[13px] text-muted">
            Offline ONNX EfficientNet-B0 + 5-channel MATLAB hazard telemetry
          </span>
          <span className="num text-[14px] text-accent">1st Place V-TAPP 2026</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-1">
          <div className="border-l border-rule-2 pl-3">
            <div className="text-[12px] text-muted">Pathology classes</div>
            <div className="num mt-1 text-[22px] text-ink">38</div>
          </div>
          <div className="border-l border-rule-2 pl-3">
            <div className="text-[12px] text-muted">Odisha coverage</div>
            <div className="num mt-1 text-[22px] text-ink">4.2M</div>
          </div>
          <div className="border-l border-rule-2 pl-3">
            <div className="text-[12px] text-muted">Yield ensemble</div>
            <div className="num mt-1 text-[22px] text-ink">65/35</div>
          </div>
        </div>
        <pre className="code-specimen !p-3">
          <code>{`onnx_session.run(['disease_logits'], {'rgb_tensor': crop_frame}) # < 1.85s CPU
yield_pred = 0.65 * xgb_district.predict(x) + 0.35 * rf_soil.predict(x)`}</code>
        </pre>
      </div>
    );
  }
);

export const SelectedWorksChapter: React.FC = () => {
  const [viewMode, setViewMode] = useState<WorksViewMode>('stack');
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const [openStudy, setOpenStudy] = useState<CaseStudyPlate | null>(null);
  const stackContainerRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);
  const plateHolderRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    if (viewMode !== 'stack') return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let raf = 0;
    const updateStack = () => {
      const n = CASE_STUDY_PLATES.length;
      let currentActive = 0;

      for (let i = 0; i < n; i++) {
        const holder = plateHolderRefs.current[i];
        const card = cardRefs.current[i];
        if (!holder || !card) continue;

        const rect = holder.getBoundingClientRect();
        const stickyTop = 88 + i * 16;
        if (rect.top <= stickyTop + 140) {
          currentActive = i;
        }

        if (reduced || window.innerWidth < 1024) {
          card.style.transform = '';
          continue;
        }

        const nextHolder = plateHolderRefs.current[i + 1];
        if (nextHolder) {
          const nextRect = nextHolder.getBoundingClientRect();
          const overlapRange = Math.max(1, window.innerHeight * 0.65);
          const overlap = Math.min(
            1,
            Math.max(0, (window.innerHeight * 0.85 - nextRect.top) / overlapRange)
          );
          const scale = 1 - overlap * 0.045;
          card.style.transform = `scale3d(${scale.toFixed(4)}, ${scale.toFixed(4)}, 1)`;
        } else {
          card.style.transform = 'scale3d(1, 1, 1)';
        }
      }

      setActiveIdx((prev) => (prev === currentActive ? prev : currentActive));
    };

    const onScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(() => {
        raf = 0;
        updateStack();
      });
    };

    updateStack();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [viewMode]);

  useEffect(() => {
    if (!openStudy) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenStudy(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [openStudy]);

  const scrollToPlate = (index: number) => {
    const holder = plateHolderRefs.current[index];
    if (!holder) return;
    const y = holder.getBoundingClientRect().top + window.scrollY - 84;
    window.scrollTo({ top: y, behavior: 'smooth' });
  };

  const activePlate = CASE_STUDY_PLATES[activeIdx] || CASE_STUDY_PLATES[0];

  return (
    <section id="works" className="chapter-works">
      <div className="container space-y-12">
        {/* Chapter Folio Header + View Transition Switch */}
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-rule pb-6">
          <div className="space-y-2">
            <div className="text-[13.5px] text-muted">Chapter III, Selected works</div>
            <h2>Five systems built for production and national competition.</h2>
          </div>

          <div className="flex items-center gap-2" role="group" aria-label="Works layout mode">
            <button
              type="button"
              aria-pressed={viewMode === 'stack'}
              onClick={() => setViewMode('stack')}
              className="tab-pill"
            >
              <Layers size={14} strokeWidth={1.6} aria-hidden="true" />
              <span>Book plates</span>
            </button>
            <button
              type="button"
              aria-pressed={viewMode === 'grid'}
              onClick={() => setViewMode('grid')}
              className="tab-pill"
            >
              <LayoutGrid size={14} strokeWidth={1.6} aria-hidden="true" />
              <span>Archive grid</span>
            </button>
          </div>
        </div>

        {/* MODE A: SPLIT-STICKY Z-DEPTH BOOK PLATES */}
        {viewMode === 'stack' ? (
          <div
            ref={stackContainerRef}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
          >
            {/* Left Pinned Book Spine & Active Plate Commentary */}
            <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
              <div className="space-y-2">
                <div className="num text-[13px] text-accent">
                  {activePlate.plateRoman} ({activePlate.year})
                </div>
                <div className="text-[24px] font-display font-medium tracking-tight text-ink leading-tight">
                  {activePlate.title}
                </div>
                <p className="text-[14.5px] text-ink-2">{activePlate.thesis}</p>
              </div>

              <div className="border-t border-rule pt-4">
                <div className="num text-[32px] text-ink leading-none">
                  {activePlate.headlineMetric}
                </div>
                <div className="mt-1 text-[13px] text-muted">
                  {activePlate.metricContext}
                </div>
              </div>

              <nav aria-label="Jump to plate" className="hidden lg:block border-t border-rule pt-4">
                <ul className="space-y-1.5 list-none m-0 p-0">
                  {CASE_STUDY_PLATES.map((p, idx) => {
                    const isCurrent = idx === activeIdx;
                    return (
                      <li key={p.id}>
                        <button
                          type="button"
                          onClick={() => scrollToPlate(idx)}
                          className={`flex w-full items-baseline justify-between py-1.5 text-left text-[14px] transition-colors duration-150 ${
                            isCurrent ? 'text-ink font-medium' : 'text-muted hover:text-ink-2'
                          }`}
                        >
                          <span>{p.title}</span>
                          <span className="num text-[12px]">
                            {isCurrent ? p.plateRoman : p.code}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            </div>

            {/* Right Physical Stacking Folio Plates */}
            <div className="lg:col-span-8 space-y-10 lg:space-y-0">
              {CASE_STUDY_PLATES.map((plate, i) => (
                <div
                  key={plate.id}
                  ref={(el) => {
                    plateHolderRefs.current[i] = el;
                  }}
                  className="plate-stack-slot"
                  style={{ top: `${88 + i * 16}px` }}
                >
                  <article
                    ref={(el) => {
                      cardRefs.current[i] = el;
                    }}
                    className="plate-folio-card"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-rule pb-4">
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-3">
                          <span className="num text-[12.5px] text-accent">
                            {plate.plateRoman}
                          </span>
                          <span className="text-[13px] text-muted">{plate.role}</span>
                        </div>
                        <h3>{plate.title}</h3>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setOpenStudy(plate)}
                          className="btn-quiet !min-h-[36px] !px-3.5 !text-[13px]"
                        >
                          <BookOpen size={13} strokeWidth={1.6} aria-hidden="true" />
                          <span>Read case study</span>
                        </button>

                        {plate.href && (
                          <a
                            href={plate.href}
                            target="_blank"
                            rel="noreferrer"
                            className="btn-primary !min-h-[36px] !px-3.5 !text-[13px]"
                          >
                            <span>Live</span>
                            <ArrowUpRight size={13} strokeWidth={1.6} aria-hidden="true" />
                          </a>
                        )}

                        {!plate.href && plate.repoHref && (
                          <a
                            href={plate.repoHref}
                            target="_blank"
                            rel="noreferrer"
                            className="btn-primary !min-h-[36px] !px-3.5 !text-[13px]"
                          >
                            <span>Source</span>
                            <ArrowUpRight size={13} strokeWidth={1.6} aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>

                    <div className="mt-5">
                      <SystemArchitectureVisual plate={plate} />
                    </div>

                    <p className="mt-4 text-[14.5px] text-ink-2">{plate.thesis}</p>
                  </article>
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* MODE B: ARCHIVE CONTACT-SHEET GRID (FLIP VIEW TRANSITION) */
          <div className="archive-grid-enter grid grid-cols-1 md:grid-cols-2 gap-8">
            {CASE_STUDY_PLATES.map((plate) => (
              <article
                key={plate.id}
                className="plate-folio-card flex flex-col justify-between space-y-5"
              >
                <div className="space-y-4">
                  <div className="flex items-baseline justify-between gap-3 border-b border-rule pb-3">
                    <div>
                      <span className="num text-[12px] text-accent">{plate.plateRoman}</span>
                      <h3 className="mt-0.5">{plate.title}</h3>
                    </div>
                    <span className="num text-[20px] text-ink">{plate.headlineMetric}</span>
                  </div>

                  <SystemArchitectureVisual plate={plate} />

                  <p className="text-[14.5px] text-ink-2">{plate.thesis}</p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-rule pt-4">
                  <button
                    type="button"
                    onClick={() => setOpenStudy(plate)}
                    className="btn-quiet !min-h-[36px] !px-3.5 !text-[13px]"
                  >
                    <BookOpen size={13} strokeWidth={1.6} aria-hidden="true" />
                    <span>Read case study</span>
                  </button>

                  <div className="flex items-center gap-3 text-[13.5px]">
                    {plate.href && (
                      <a
                        href={plate.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-[36px] items-center gap-1 text-ink no-underline hover:text-accent"
                      >
                        <span>Visit live</span>
                        <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
                      </a>
                    )}
                    {plate.repoHref && (
                      <a
                        href={plate.repoHref}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-[36px] items-center gap-1 text-muted no-underline hover:text-ink"
                      >
                        <span>GitHub</span>
                        <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* SLIDE-OVER 4-BEAT GOOGLE/META CASE STUDY FOLIO READER */}
      {openStudy && (
        <div
          className="case-drawer-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`${openStudy.title} engineering case study`}
          onClick={() => setOpenStudy(null)}
        >
          <div
            className="case-drawer-sheet"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-rule pb-4">
              <div className="flex items-center gap-3">
                <span className="num text-[13px] text-accent">{openStudy.plateRoman}</span>
                <span className="text-[13.5px] text-muted">{openStudy.role}</span>
              </div>
              <button
                type="button"
                onClick={() => setOpenStudy(null)}
                aria-label="Close case study"
                className="tab-pill !min-h-[34px] !px-3"
              >
                <X size={15} strokeWidth={1.6} aria-hidden="true" />
                <span>Close</span>
              </button>
            </div>

            <div className="mt-6 space-y-6">
              <div className="space-y-2">
                <h2>{openStudy.title}</h2>
                <p className="lead">{openStudy.thesis}</p>
              </div>

              <div className="flex flex-wrap items-baseline justify-between gap-4 border-y border-rule py-4">
                <div>
                  <div className="text-[12.5px] text-muted">{openStudy.metricContext}</div>
                  <div className="num mt-0.5 text-[30px] text-accent leading-none">
                    {openStudy.headlineMetric}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  {openStudy.href && (
                    <a
                      href={openStudy.href}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-primary !min-h-[38px] !px-4"
                    >
                      <span>Open live system</span>
                      <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
                    </a>
                  )}
                  {openStudy.repoHref && (
                    <a
                      href={openStudy.repoHref}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-quiet !min-h-[38px] !px-4"
                    >
                      <span>Inspect repository</span>
                      <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>

              <div className="space-y-5">
                <div className="space-y-1.5">
                  <h3>1. The bottleneck</h3>
                  <p className="text-[15px] text-ink-2">{openStudy.problem}</p>
                </div>

                <div className="space-y-1.5">
                  <h3>2. System architecture</h3>
                  <p className="text-[15px] text-ink-2">{openStudy.architecture}</p>
                </div>

                <div className="space-y-2">
                  <h3>3. Verified invariants</h3>
                  <ul className="space-y-1.5 pl-5 text-[14.5px] text-ink-2">
                    {openStudy.invariants.map((inv) => (
                      <li key={inv}>{inv}</li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-1.5">
                  <h3>4. Outcome</h3>
                  <p className="text-[15px] text-ink-2">{openStudy.outcome}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 border-t border-rule pt-5">
                {openStudy.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-pill border border-rule px-3 py-1 text-[12.5px] text-muted"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
