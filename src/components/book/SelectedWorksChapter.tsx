import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  LayoutGrid,
  Layers,
  X,
} from 'lucide-react';
import {
  BASEL_PORTFOLIO_ROWS,
  CASE_STUDY_PLATES,
  CaseStudyPlate,
} from '../../data/engineeringData';
import { OpticalLoupeFigure } from '../magic/MagicPrimitives';

type WorksViewMode = 'spread' | 'contact';

const SystemArchitectureVisual: React.FC<{ plate: CaseStudyPlate }> = React.memo(
  ({ plate }) => {
    if (plate.image && plate.alt) {
      return (
        <OpticalLoupeFigure
          src={plate.image}
          alt={plate.alt}
          caption={plate.stack.join(' / ')}
        />
      );
    }

    if (plate.id === 'openmrs') {
      return (
        <div className="border border-rule-2 bg-paper p-6 space-y-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-rule pb-3">
            <span className="text-[13px] text-muted">
              openmrs/openmrs-esm-form-engine-lib (React Hook Form + ObsAdapter)
            </span>
            <span className="num text-[14px] text-accent">PR #892 · 8/8 Vitest</span>
          </div>
          <div className="grid grid-cols-3 gap-4 pt-1">
            <div className="border-l border-accent pl-3">
              <div className="text-[12px] text-muted">Vitest suite</div>
              <div className="num mt-1 text-[26px] text-ink">8 / 8</div>
            </div>
            <div className="border-l border-rule-2 pl-3">
              <div className="text-[12px] text-muted">Countries</div>
              <div className="num mt-1 text-[26px] text-ink">40+</div>
            </div>
            <div className="border-l border-rule-2 pl-3">
              <div className="text-[12px] text-muted">ESLint warnings</div>
              <div className="num mt-1 text-[26px] text-ink">0</div>
            </div>
          </div>
          <pre className="code-specimen !p-3.5">
            <code>{`renderWithFormContext(<FormFieldRenderer fieldId={field.id} valueAdapter={ObsAdapter} />, {
  fields: [field], initialValues: { [field.id]: ANSWER_HIV }, context: { sessionMode: 'edit' },
}); // verifies newValue record, editObs update, and NullSelectOption voidObs`}</code>
          </pre>
        </div>
      );
    }

    if (plate.id === 'openelis') {
      return (
        <div className="border border-rule-2 bg-paper p-6 space-y-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-rule pb-3">
            <span className="text-[13px] text-muted">
              DIGI-UW/OpenELIS-Global-2 (Spring MVC Validator &amp; MockMvc)
            </span>
            <span className="num text-[14px] text-accent">PR #5553, 8/8 Green</span>
          </div>
          <div className="grid grid-cols-3 gap-4 pt-1">
            <div className="border-l border-accent pl-3">
              <div className="text-[12px] text-muted">Java files</div>
              <div className="num mt-1 text-[26px] text-ink">4,447</div>
            </div>
            <div className="border-l border-rule-2 pl-3">
              <div className="text-[12px] text-muted">Countries</div>
              <div className="num mt-1 text-[26px] text-ink">25+</div>
            </div>
            <div className="border-l border-rule-2 pl-3">
              <div className="text-[12px] text-muted">Unit tests</div>
              <div className="num mt-1 text-[26px] text-ink">8 / 8</div>
            </div>
          </div>
          <pre className="code-specimen !p-3.5">
            <code>{`JSONObject batchTest = JSONUtils.getAsObject(form.getJsonWad());
if (batchTest != null && !JSONUtils.isEmpty(batchTest)) {
  for (String field : ARRAY_FIELDS) { /* null-safe bucket validation */ }
} // catches ParseException | ClassCastException -> 400 Bad Request`}</code>
          </pre>
        </div>
      );
    }

    if (plate.id === 'risk') {
      return (
        <div className="border border-rule-2 bg-paper p-6 space-y-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-rule pb-3">
            <span className="text-[13px] text-muted">
              S&amp;P Global &amp; CRISIL 2026 severe shock ($278.50M to $253.52M)
            </span>
            <span className="num text-[15px] text-accent">-8.97% MTM</span>
          </div>
          <div className="space-y-3.5">
            {BASEL_PORTFOLIO_ROWS.map((row) => {
              const ratio = row.stressedM / row.baselineM;
              return (
                <div key={row.assetClass} className="space-y-1.5">
                  <div className="flex items-baseline justify-between text-[13.5px]">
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
      <div className="border border-rule-2 bg-paper p-6 space-y-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-rule pb-3">
          <span className="text-[13px] text-muted">
            Pan-India ONNX EfficientNet-B0 (~21 ms CPU) + 12 Indian languages
          </span>
          <span className="num text-[14px] text-accent">28 States · 10/10 Pytest</span>
        </div>
        <div className="grid grid-cols-3 gap-4 pt-1">
          <div className="border-l border-accent pl-3">
            <div className="text-[12px] text-muted">CPU p50</div>
            <div className="num mt-1 text-[26px] text-ink">21 ms</div>
          </div>
          <div className="border-l border-rule-2 pl-3">
            <div className="text-[12px] text-muted">States</div>
            <div className="num mt-1 text-[26px] text-ink">28</div>
          </div>
          <div className="border-l border-rule-2 pl-3">
            <div className="text-[12px] text-muted">Languages</div>
            <div className="num mt-1 text-[26px] text-ink">12</div>
          </div>
        </div>
        <pre className="code-specimen !p-3.5">
          <code>{`outputs = onnx_session.run([out_name], {in_name: rgb_tensor}) # ~20.7 ms p50 CPU
lang = detect_indian_language(query) # hi | or | te | ta | bn | mr | gu | pa | kn | ml | as | en`}</code>
        </pre>
      </div>
    );
  }
);

/**
 * 3D Perspective Tilt Wrapper for the Recto Art Plate
 */
const PerspectivePlateStage: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const stageRef = useRef<HTMLDivElement | null>(null);

  return (
    <div
      ref={stageRef}
      className="plate-3d-stage"
      onPointerMove={(e) => {
        if (
          e.pointerType !== 'mouse' ||
          window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ) {
          return;
        }
        const el = stageRef.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = `perspective(1200px) rotateY(${(nx * 4.2).toFixed(2)}deg) rotateX(${(-ny * 3.6).toFixed(2)}deg)`;
      }}
      onPointerLeave={() => {
        if (stageRef.current) {
          stageRef.current.style.transform =
            'perspective(1200px) rotateY(0deg) rotateX(0deg)';
        }
      }}
    >
      {children}
    </div>
  );
};

/**
 * SPREAD III — OPEN BOOK EXHIBITION CATALOGUE (NOT A CARD LIST)
 * Verso (Left 38%): Monumental interactive Exhibition Index (01..05) with dotted book leaders.
 * Recto (Right 62%): Full-bleed 3D-tilting Architectural Plate Stage + 2.15x Optical Loupe + 4-Beat Dossier Drawer.
 */
export const SelectedWorksChapter: React.FC = () => {
  const [viewMode, setViewMode] = useState<WorksViewMode>('spread');
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const [openStudy, setOpenStudy] = useState<CaseStudyPlate | null>(null);

  useEffect(() => {
    if (!openStudy) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenStudy(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [openStudy]);

  const activePlate = CASE_STUDY_PLATES[activeIdx] || CASE_STUDY_PLATES[0];

  return (
    <section id="works" className="chapter-works book-sheet">
      <div className="container space-y-10">
        {/* Running Section Header */}
        <div className="folio-running-head">
          <span className="num text-[12px] text-accent">Section III / VII</span>
          <div className="flex items-center gap-2" role="group" aria-label="Project layout view">
            <button
              type="button"
              aria-pressed={viewMode === 'spread'}
              onClick={() => setViewMode('spread')}
              className="folio-tab"
            >
              <Layers size={13} strokeWidth={1.6} aria-hidden="true" />
              <span>Split view</span>
            </button>
            <button
              type="button"
              aria-pressed={viewMode === 'contact'}
              onClick={() => setViewMode('contact')}
              className="folio-tab"
            >
              <LayoutGrid size={13} strokeWidth={1.6} aria-hidden="true" />
              <span>Grid view</span>
            </button>
          </div>
        </div>

        <div data-reveal="true">
        {viewMode === 'spread' ? (
          /* OPEN BOOK SPREAD: VERSO INDEX | SPINE | RECTO ART PLATE */
          <div className="book-spread-grid items-start">
            {/* VERSO PAGE: Monumental Numbered Book Index */}
            <div className="book-verso space-y-8">
              <div className="space-y-2">
                <div className="num text-[12px] text-muted">Projects 01 to 07</div>
                <h2>Open source &amp; systems projects.</h2>
              </div>

              <div className="divide-y divide-rule border-y border-rule">
                {CASE_STUDY_PLATES.map((plate, idx) => {
                  const selected = idx === activeIdx;
                  return (
                    <button
                      key={plate.id}
                      type="button"
                      onMouseEnter={() => setActiveIdx(idx)}
                      onClick={() => setActiveIdx(idx)}
                      className={`exhibition-index-row group ${
                        selected ? 'is-selected' : ''
                      }`}
                    >
                      <span className="num text-[13px] text-accent shrink-0">
                        {plate.code}
                      </span>
                      <span className="exhibition-title">{plate.title}</span>
                      <span aria-hidden="true" className="toc-leader" />
                      <span className="num text-[13px] text-muted shrink-0">
                        {plate.headlineMetric}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active Plate Verso Colophon Note + Real Statistics Strip (brittanychiang.com) */}
              <div key={activePlate.id} className="archive-grid-enter space-y-4">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-display text-[38px] leading-none text-ink">
                    {activePlate.headlineMetric}
                  </span>
                  <span className="text-[13px] text-muted">
                    {activePlate.metricContext}
                  </span>
                </div>

                {activePlate.statsPills?.length > 0 && (
                  <div className="flex flex-wrap gap-1.5" aria-label="Verified project metrics">
                    {activePlate.statsPills.map((stat) => (
                      <span
                        key={stat}
                        className="num border border-rule-2 bg-paper-2 px-2 py-0.5 text-[11.5px] text-ink"
                      >
                        {stat}
                      </span>
                    ))}
                  </div>
                )}

                <p className="text-[14.5px] text-ink-2">{activePlate.thesis}</p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => setOpenStudy(activePlate)}
                    className="btn-primary"
                  >
                    <BookOpen size={14} strokeWidth={1.6} aria-hidden="true" />
                    <span>Read project notes</span>
                  </button>

                  {activePlate.href && (
                    <a
                      href={activePlate.href}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-quiet"
                    >
                      <span>
                        {activePlate.id === 'openelis'
                          ? 'View PR #5553'
                          : activePlate.id === 'openmrs'
                            ? 'View PR #892'
                            : activePlate.id === 'kohra'
                              ? 'GitHub repo'
                              : 'Live deployment'}
                      </span>
                      <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
                    </a>
                  )}

                  {activePlate.repoHref && (
                    <a
                      href={activePlate.repoHref}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-quiet"
                    >
                      <span>
                        {activePlate.id === 'openelis'
                          ? 'Issue #5552'
                          : activePlate.id === 'openmrs'
                            ? 'Ticket O3-3931'
                            : 'Repository'}
                      </span>
                      <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
                    </a>
                  )}

                  {activePlate.id === 'openelis' && (
                    <a
                      href="https://github.com/DIGI-UW/OpenELIS-Global-2"
                      target="_blank"
                      rel="noreferrer"
                      className="btn-quiet"
                    >
                      <span>Repository</span>
                      <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* RECTO PAGE: Full-Bleed Architectural Plate with 3D Tilt & Crop Marks */}
            <div className="book-recto">
              <div key={activePlate.id} className="archive-grid-enter space-y-4">
                <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-rule pb-3">
                  <div className="flex items-baseline gap-3">
                    <span className="font-display text-[26px] text-accent leading-none">
                      {activePlate.plateRoman}
                    </span>
                    <span className="text-[14px] text-ink-2">{activePlate.role}</span>
                  </div>
                  <span className="num text-[12.5px] text-muted">
                    {activePlate.domain || 'Open-source architecture'}
                  </span>
                </div>

                <PerspectivePlateStage>
                  <div className="passe-partout-mat">
                    <span aria-hidden="true" className="crop-mark crop-tl" />
                    <span aria-hidden="true" className="crop-mark crop-tr" />
                    <span aria-hidden="true" className="crop-mark crop-bl" />
                    <span aria-hidden="true" className="crop-mark crop-br" />
                    <SystemArchitectureVisual plate={activePlate} />
                  </div>
                </PerspectivePlateStage>

                {/* Next / Prev Project Strip for Mobile & Keyboard Readers */}
                <div className="flex items-center justify-between border-t border-rule pt-3 text-[13px] text-muted">
                  <span className="num">
                    Project {activeIdx + 1} of {CASE_STUDY_PLATES.length}
                  </span>
                  <div className="flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIdx(
                          (i) =>
                            (i - 1 + CASE_STUDY_PLATES.length) %
                            CASE_STUDY_PLATES.length
                        )
                      }
                      className="inline-flex items-center gap-1 border-0 bg-transparent p-0 text-ink-2 cursor-pointer hover:text-accent"
                    >
                      <ArrowLeft size={13} strokeWidth={1.6} aria-hidden="true" />
                      <span>Previous</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIdx((i) => (i + 1) % CASE_STUDY_PLATES.length)
                      }
                      className="inline-flex items-center gap-1 border-0 bg-transparent p-0 text-ink cursor-pointer hover:text-accent"
                    >
                      <span>Next project</span>
                      <ArrowRight size={13} strokeWidth={1.6} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* CONTACT SHEET VIEW */
          <div className="archive-grid-enter grid grid-cols-1 md:grid-cols-2 gap-10">
            {CASE_STUDY_PLATES.map((plate) => (
              <article key={plate.id} className="passe-partout-mat flex flex-col justify-between space-y-5">
                <span aria-hidden="true" className="crop-mark crop-tl" />
                <span aria-hidden="true" className="crop-mark crop-tr" />
                <span aria-hidden="true" className="crop-mark crop-bl" />
                <span aria-hidden="true" className="crop-mark crop-br" />

                <div className="space-y-4">
                  <div className="flex items-baseline justify-between gap-3 border-b border-rule pb-3">
                    <div>
                      <span className="num text-[12px] text-accent">{plate.plateRoman}</span>
                      <h3 className="mt-0.5">{plate.title}</h3>
                    </div>
                    <span className="font-display text-[26px] text-ink">{plate.headlineMetric}</span>
                  </div>
                  <SystemArchitectureVisual plate={plate} />
                  {plate.statsPills?.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {plate.statsPills.map((stat) => (
                        <span
                          key={stat}
                          className="num border border-rule-2 bg-paper px-2 py-0.5 text-[11px] text-ink"
                        >
                          {stat}
                        </span>
                      ))}
                    </div>
                  )}
                  <p className="text-[14.5px] text-ink-2">{plate.thesis}</p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-rule pt-4">
                  <button
                    type="button"
                    onClick={() => setOpenStudy(plate)}
                    className="btn-quiet"
                  >
                    <BookOpen size={13} strokeWidth={1.6} aria-hidden="true" />
                    <span>Read project notes</span>
                  </button>
                  <div className="flex flex-wrap items-center gap-4">
                    {plate.href && (
                      <a
                        href={plate.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-[36px] items-center gap-1 text-[13.5px] text-ink no-underline hover:text-accent"
                      >
                        <span>
                          {plate.id === 'openelis'
                            ? 'View PR #5553'
                            : plate.id === 'openmrs'
                              ? 'View PR #892'
                              : plate.id === 'kohra'
                                ? 'GitHub repo'
                                : 'Live deployment'}
                        </span>
                        <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
                      </a>
                    )}
                    {plate.repoHref && (
                      <a
                        href={plate.repoHref}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-[36px] items-center gap-1 text-[13.5px] text-ink-2 no-underline hover:text-accent"
                      >
                        <span>
                          {plate.id === 'openelis'
                            ? 'Issue #5552'
                            : plate.id === 'openmrs'
                              ? 'Ticket O3-3931'
                              : 'Repository'}
                        </span>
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
      </div>

      {/* SLIDE-OVER 4-BEAT DOSSIER */}
      {openStudy && (
        <div
          className="case-drawer-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`${openStudy.title} engineering dossier`}
          onClick={() => setOpenStudy(null)}
        >
          <div className="case-drawer-sheet" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between gap-4 border-b border-rule pb-4">
              <div className="flex items-center gap-3">
                <span className="num text-[13px] text-accent">{openStudy.plateRoman}</span>
                <span className="text-[13.5px] text-muted">{openStudy.role}</span>
              </div>
              <button
                type="button"
                onClick={() => setOpenStudy(null)}
                aria-label="Close project notes"
                className="folio-tab"
              >
                <X size={14} strokeWidth={1.6} aria-hidden="true" />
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
                  <div className="font-display mt-0.5 text-[34px] text-accent leading-none">
                    {openStudy.headlineMetric}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  {openStudy.href && (
                    <a
                      href={openStudy.href}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-primary"
                    >
                      <span>
                        {openStudy.id === 'openelis'
                          ? 'View PR #5553'
                          : 'Live deployment'}
                      </span>
                      <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
                    </a>
                  )}
                  {openStudy.repoHref && (
                    <a
                      href={openStudy.repoHref}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-quiet"
                    >
                      <span>
                        {openStudy.id === 'openelis'
                          ? 'Issue #5552'
                          : 'Repository'}
                      </span>
                      <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
                    </a>
                  )}
                  {openStudy.id === 'openelis' && (
                    <a
                      href="https://github.com/DIGI-UW/OpenELIS-Global-2"
                      target="_blank"
                      rel="noreferrer"
                      className="btn-quiet"
                    >
                      <span>Repository</span>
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
                    className="border border-rule px-2.5 py-1 text-[12.5px] text-muted"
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
