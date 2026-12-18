import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  BASEL_PORTFOLIO_ROWS,
  KERNEL_SPECS,
  KernelTargetSpec,
} from '../../data/engineeringData';
import {
  McpFailoverBench,
  NumberTicker,
} from '../magic/MagicPrimitives';
import { PlayableFogJunction } from './PlayableFogJunction';

type LabTab = 'kohra' | 'openelis' | 'failover' | 'basel' | 'kernels';

interface ValidatorCase {
  id: string;
  label: string;
  payload: string;
  before: string;
  after: string;
  statusAfter: string;
}

const VALIDATOR_CASES: ValidatorCase[] = [
  {
    id: 'partial',
    label: 'Omitted optional buckets',
    payload: '{"jsonWad": "{\\"replace\\":[]}"}',
    before: 'HTTP 500 — NullPointerException at changesNotStarted.size()',
    after: 'HTTP 200 OK — missing optional buckets treated as empty lists',
    statusAfter: '200 OK',
  },
  {
    id: 'non-array',
    label: 'Non-array bucket value',
    payload: '{"jsonWad": "{\\"replace\\":123}"}',
    before: 'HTTP 500 — uncaught ClassCastException in JSONUtils.getAsArray',
    after: 'HTTP 400 Bad Request — fieldErrors: [{ field: "jsonWad" }]',
    statusAfter: '400 Bad Request',
  },
  {
    id: 'top-array',
    label: 'Top-level JSON array',
    payload: '{"jsonWad": "[]"}',
    before: 'HTTP 500 — uncaught ClassCastException in JSONUtils.getAsObject',
    after: 'HTTP 400 Bad Request — error.field.json.format.invalid',
    statusAfter: '400 Bad Request',
  },
  {
    id: 'null-wad',
    label: 'Null jsonWad field',
    payload: 'form.setJsonWad(null)',
    before: 'NullPointerException inside JSONUtils.isEmpty(null)',
    after: 'Guarded cleanly (batchTest != null) with 0 runtime exceptions',
    statusAfter: 'Clean Guard',
  },
];

const LAB_CATALOG: {
  id: LabTab;
  code: string;
  title: string;
  metric: string;
  summary: string;
}[] = [
  {
    id: 'kohra',
    code: '01',
    title: 'Playable 2 AM Fog Dispatch (Kohra)',
    metric: 'Play live',
    summary:
      'Interactive micro-simulation of Kohra (AWS ap-south-1): drag winter fog visibility and sighting staleness, run the Kanpur Central 10-platform Foot-Overbridge walk, and red-team 8 fail-closed AWS Cedar policies.',
  },
  {
    id: 'openelis',
    code: '02',
    title: 'OpenELIS Spring Validator (#5553)',
    metric: '28 / 28 CI',
    summary:
      'Interactive walkthrough of the 4 edge cases fixed and tested with MockMvc in DIGI-UW/OpenELIS-Global-2 PR #5553 (approved by lead maintainer, 28/28 CI checks green).',
  },
  {
    id: 'failover',
    code: '03',
    title: 'Cached LLM & timeout fallback',
    metric: '30m TTL',
    summary:
      'How my ODIN Systems personal project handles upstream Gemini API timeouts using a 30-minute TTL cache and deterministic fallback.',
  },
  {
    id: 'basel',
    code: '04',
    title: 'Portfolio stress-test sandbox',
    metric: '5 assets',
    summary:
      'Scenario drawdown calculator from my S&P Global & CRISIL 2026 hackathon project across five sample asset classes.',
  },
  {
    id: 'kernels',
    code: '05',
    title: 'C++20 & GPU kernel self-study',
    metric: 'Study notes',
    summary:
      'Notes and snippets from my self-directed study of CUDA / AMD ROCm HIP / WebGPU compute shaders (not yet deployed as a standalone package).',
  },
];

/**
 * SECTION IV — PLAYABLE SYSTEMS LAB & INTERACTIVE TECHNICAL NOTES
 */
export const InteractiveAppendix: React.FC = () => {
  const [activeLab, setActiveLab] = useState<LabTab>('kohra');
  const [selectedCase, setSelectedCase] = useState<ValidatorCase>(
    VALIDATOR_CASES[0]
  );
  const [outageSimulated, setOutageSimulated] = useState<boolean>(false);
  const [stressFactor, setStressFactor] = useState<number>(1);
  const [selectedKernel, setSelectedKernel] = useState<KernelTargetSpec>(
    KERNEL_SPECS[0]
  );

  const baselineTotal = 278.5;
  const severeTotal = 253.52;
  const currentPortfolioTotal =
    baselineTotal - (baselineTotal - severeTotal) * stressFactor;
  const currentMtmDelta =
    ((currentPortfolioTotal - baselineTotal) / baselineTotal) * 100;

  const activeMeta =
    LAB_CATALOG.find((item) => item.id === activeLab) || LAB_CATALOG[0];

  return (
    <section id="lab" className="book-sheet section-band-surface">
      <div className="container space-y-10">
        <div className="folio-running-head">
          <span className="num text-[12px] text-accent">Section IV / VII</span>
          <span className="text-[12.5px] text-muted">
            Playable systems lab &amp; interactive edge-case sandboxes
          </span>
        </div>

        <div className="book-spread-grid items-start">
          {/* LEFT COLUMN: Topic Selector */}
          <div data-reveal="true" className="book-verso space-y-8">
            <div className="space-y-2">
              <div className="num text-[12px] text-muted">
                Hands-on walkthroughs
              </div>
              <h2>How the code behaves on edge cases.</h2>
              <p className="text-[14.5px] text-ink-2">
                Pick a module below to inspect the inputs, failure modes, and tests I wrote while building or contributing to these projects.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Interactive technical notes"
              className="divide-y divide-rule border-y border-rule"
            >
              {LAB_CATALOG.map((item) => {
                const selected = activeLab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveLab(item.id)}
                    className={`exhibition-index-row ${
                      selected ? 'is-selected' : ''
                    }`}
                  >
                    <span className="num text-[12.5px] text-accent shrink-0">
                      {item.code}
                    </span>
                    <span className="exhibition-title">{item.title}</span>
                    <span aria-hidden="true" className="toc-leader" />
                    <span className="num text-[12.5px] text-muted shrink-0">
                      {item.metric}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="passe-partout-mat space-y-2">
              <span aria-hidden="true" className="crop-mark crop-tl" />
              <span aria-hidden="true" className="crop-mark crop-tr" />
              <span aria-hidden="true" className="crop-mark crop-bl" />
              <span aria-hidden="true" className="crop-mark crop-br" />
              <div className="flex items-baseline justify-between">
                <span className="num text-[12px] text-accent">
                  Note {activeMeta.code}
                </span>
                <span className="num text-[12px] text-muted">
                  Interactive sandbox
                </span>
              </div>
              <p className="text-[13.5px] text-ink-2">{activeMeta.summary}</p>
            </div>
          </div>

          {/* RIGHT COLUMN: Active Sandbox */}
          <div data-reveal="delay-1" className="book-recto">
            {/* 01: PLAYABLE KOHRA 2 AM FOG & CEDAR MINI-SIMULATOR */}
            {activeLab === 'kohra' && (
              <div key="lab-kohra" className="lab-panel-enter">
                <PlayableFogJunction />
              </div>
            )}

            {/* 02: OPENELIS GLOBAL PR #5553 VALIDATOR EDGE-CASE SANDBOX */}
            {activeLab === 'openelis' && (
              <div key="lab-openelis" className="lab-panel-enter space-y-6">
                <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-rule pb-3">
                  <div>
                    <div className="num text-[12px] text-accent">
                      OpenELIS Global: Issue #5552 &amp; PR #5553 (Approved, 8/8 MockMvc green)
                    </div>
                    <h3 className="mt-0.5">
                      BatchTestReassignmentFormValidator edge cases
                    </h3>
                  </div>
                  <a
                    href="https://github.com/DIGI-UW/OpenELIS-Global-2/pull/5553"
                    target="_blank"
                    rel="noreferrer"
                    className="folio-tab no-underline"
                  >
                    <span>View PR #5553</span>
                    <ArrowUpRight size={13} strokeWidth={1.5} aria-hidden="true" />
                  </a>
                </div>

                <div className="flex flex-wrap gap-1.5" role="tablist">
                  {VALIDATOR_CASES.map((vc) => (
                    <button
                      key={vc.id}
                      type="button"
                      role="tab"
                      aria-selected={selectedCase.id === vc.id}
                      onClick={() => setSelectedCase(vc)}
                      className="folio-tab"
                    >
                      {vc.label}
                    </button>
                  ))}
                </div>

                <div className="border border-rule-2 bg-paper p-5 space-y-4">
                  <div>
                    <div className="text-[12px] text-muted">
                      POST /rest/BatchTestReassignment input
                    </div>
                    <pre className="code-specimen mt-1.5 !p-3">
                      <code>{selectedCase.payload}</code>
                    </pre>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-rule pt-4">
                    <div className="space-y-1">
                      <div className="num text-[11.5px] text-muted">
                        Before fix (develop)
                      </div>
                      <p className="text-[13.5px] text-ink-2">
                        {selectedCase.before}
                      </p>
                    </div>
                    <div className="space-y-1 border-l border-accent pl-3">
                      <div className="num text-[11.5px] text-accent">
                        After PR #5553 ({selectedCase.statusAfter})
                      </div>
                      <p className="text-[13.5px] text-ink">
                        {selectedCase.after}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 02: ODIN SYSTEMS CACHED FALLBACK */}
            {activeLab === 'failover' && (
              <div key="lab-failover" className="lab-panel-enter space-y-6">
                <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-rule pb-3">
                  <div>
                    <div className="num text-[12px] text-accent">
                      Personal Project: ODIN Systems
                    </div>
                    <h3 className="mt-0.5">
                      30-minute TTL cache &amp; timeout fallback
                    </h3>
                  </div>
                  <a
                    href="https://odinsystems.in"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[36px] items-center gap-1 text-[13.5px] text-ink no-underline hover:text-accent"
                  >
                    <span>odinsystems.in</span>
                    <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
                  </a>
                </div>

                <McpFailoverBench
                  outageSimulated={outageSimulated}
                  onToggleOutage={() => setOutageSimulated((v) => !v)}
                />
              </div>
            )}

            {/* 03: PORTFOLIO STRESS SIMULATOR */}
            {activeLab === 'basel' && (
              <div key="lab-basel" className="lab-panel-enter space-y-6">
                <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-rule pb-3">
                  <div>
                    <div className="num text-[12px] text-accent">
                      Hackathon Project: S&amp;P Global &amp; CRISIL 2026 (Phase II)
                    </div>
                    <h3 className="mt-0.5">
                      5-asset scenario stress-test calculator
                    </h3>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href="https://yashveer-dev.github.io/Financial-Risk-Engine/"
                      target="_blank"
                      rel="noreferrer"
                      className="folio-tab no-underline"
                    >
                      <span>Live 3D Globe</span>
                      <ArrowUpRight size={13} strokeWidth={1.5} aria-hidden="true" />
                    </a>
                    <a
                      href="https://github.com/Yashveer-dev/Financial-Risk-Engine"
                      target="_blank"
                      rel="noreferrer"
                      className="folio-tab no-underline"
                    >
                      <span>Repository</span>
                      <ArrowUpRight size={13} strokeWidth={1.5} aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="border border-rule-2 bg-paper p-5 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <label
                      htmlFor="basel-stress-slider"
                      className="text-[13.5px] text-ink-2"
                    >
                      Shock severity multiplier:{' '}
                      <span className="num text-accent">
                        {stressFactor.toFixed(2)}x
                      </span>
                    </label>

                    <div className="flex flex-wrap items-center gap-1.5">
                      {[
                        { v: 0, label: '0.0x Baseline' },
                        { v: 0.55, label: '0.55x Moderate' },
                        { v: 1, label: '1.0x Severe' },
                      ].map((p) => (
                        <button
                          key={p.v}
                          type="button"
                          aria-pressed={stressFactor === p.v}
                          onClick={() => setStressFactor(p.v)}
                          className="folio-tab"
                        >
                          {p.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <input
                    id="basel-stress-slider"
                    type="range"
                    min={0}
                    max={1.25}
                    step={0.01}
                    value={stressFactor}
                    onChange={(e) => setStressFactor(parseFloat(e.target.value))}
                    className="stress-range-input w-full"
                  />
                </div>

                <div className="grid grid-cols-3 gap-4 border-y border-rule py-5">
                  <div>
                    <div className="text-[12px] text-muted">Sample portfolio</div>
                    <div className="num tabular-nums mt-1 text-[24px] sm:text-[34px] leading-none text-ink">
                      <NumberTicker
                        value={currentPortfolioTotal}
                        decimals={2}
                        prefix="$"
                        suffix="M"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="text-[12px] text-muted">Simulated drawdown</div>
                    <div
                      className={`num tabular-nums mt-1 text-[24px] sm:text-[34px] leading-none ${
                        stressFactor > 0 ? 'text-accent' : 'text-ink-2'
                      }`}
                    >
                      <NumberTicker
                        value={currentMtmDelta}
                        decimals={2}
                        suffix="%"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="text-[12px] text-muted">Simulated loss</div>
                    <div className="num tabular-nums mt-1 text-[24px] sm:text-[34px] leading-none text-ink-2">
                      <NumberTicker
                        value={Math.max(0, baselineTotal - currentPortfolioTotal)}
                        decimals={2}
                        prefix="$"
                        suffix="M"
                      />
                    </div>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-left text-[13.5px]">
                    <thead>
                      <tr className="border-b border-rule text-muted">
                        <th className="py-2.5 font-normal">Sample asset bucket</th>
                        <th className="py-2.5 font-normal hidden sm:table-cell">
                          Relative value
                        </th>
                        <th className="py-2.5 text-right font-normal whitespace-nowrap">
                          Value ($M)
                        </th>
                        <th className="py-2.5 text-right font-normal whitespace-nowrap">
                          PD shift
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-rule">
                      {BASEL_PORTFOLIO_ROWS.map((row) => {
                        const val =
                          row.baselineM -
                          (row.baselineM - row.stressedM) * stressFactor;
                        const ratio = Math.max(0, Math.min(1, val / row.baselineM));
                        const bps = Math.round(row.pdShiftBps * stressFactor);
                        return (
                          <tr key={row.assetClass}>
                            <td className="py-2.5 text-ink">{row.assetClass}</td>
                            <td className="py-2.5 hidden sm:table-cell w-[180px] pr-5">
                              <div className="h-[3px] w-full bg-rule overflow-hidden">
                                <div
                                  className="h-full bg-accent origin-left"
                                  style={{ transform: `scaleX(${ratio.toFixed(3)})` }}
                                />
                              </div>
                            </td>
                            <td className="py-2.5 text-right num text-ink">
                              {val.toFixed(2)}
                            </td>
                            <td className="py-2.5 text-right num text-muted">
                              {bps > 0 ? `+${bps} bps` : '0 bps'}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* 04: SELF-DIRECTED GPU KERNEL STUDY NOTES */}
            {activeLab === 'kernels' && (
              <div key="lab-kernels" className="lab-panel-enter space-y-6">
                <div className="flex flex-wrap gap-1.5" role="tablist">
                  {KERNEL_SPECS.map((spec) => (
                    <button
                      key={spec.id}
                      type="button"
                      role="tab"
                      aria-selected={selectedKernel.id === spec.id}
                      onClick={() => setSelectedKernel(spec)}
                      className="folio-tab"
                    >
                      {spec.label}
                    </button>
                  ))}
                </div>

                <div className="space-y-1">
                  <h3>{selectedKernel.target}</h3>
                  <p className="text-[14px] text-ink-2">
                    {selectedKernel.focus}
                  </p>
                </div>

                <pre className="code-specimen !bg-paper">
                  <code>{selectedKernel.code}</code>
                </pre>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-rule pt-3 text-[13px] text-muted">
                  <span>Verification note</span>
                  <span className="num text-ink">
                    {selectedKernel.invariant}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
