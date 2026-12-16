import React, { useState } from 'react';
import { Cabinet } from '@lucasmarkes/hairline/react';
import { ArrowUpRight } from 'lucide-react';
import {
  BASEL_PORTFOLIO_ROWS,
  KERNEL_SPECS,
  KernelTargetSpec,
} from '../../data/engineeringData';
import {
  HairlineSculpture,
  McpFailoverBench,
  NumberTicker,
} from '../magic/MagicPrimitives';

type LabTab = 'failover' | 'basel' | 'kernels';

const LAB_CATALOG: {
  id: LabTab;
  code: string;
  title: string;
  metric: string;
  summary: string;
}[] = [
  {
    id: 'failover',
    code: 'Exp. A',
    title: 'ODIN MCP 504 failover',
    metric: '4 ms',
    summary:
      'Constant-time HMAC-SHA256 + Node.js MCP router failing over cleanly when upstream LLM inference times out.',
  },
  {
    id: 'basel',
    code: 'Exp. B',
    title: 'Basel III wholesale shock',
    metric: '$278.5M',
    summary:
      'Continuous macro stress multiplier recomputing EAD drawdowns and PD basis-point shifts across five asset classes.',
  },
  {
    id: 'kernels',
    code: 'Exp. C',
    title: 'GPU kernels & Redis bench',
    metric: '-45% p95',
    summary:
      'CUDA SM86+, AMD ROCm HIP wavefront-64, WebGPU WGSL, and Spring Boot Redis read-aside latency bench.',
  },
];

/**
 * SPREAD IV — OPEN-BOOK INTERACTIVE PROOF APPENDIX
 * Verso (Left 38%): Numbered Experiment Index & Live Invariant Summary
 * Recto (Right 62%): Interactive Apparatus Workbench
 */
export const InteractiveAppendix: React.FC = () => {
  const [activeLab, setActiveLab] = useState<LabTab>('basel');
  const [outageSimulated, setOutageSimulated] = useState<boolean>(false);
  const [stressFactor, setStressFactor] = useState<number>(1);
  const [selectedKernel, setSelectedKernel] = useState<KernelTargetSpec>(
    KERNEL_SPECS[0]
  );
  const [redisCached, setRedisCached] = useState<boolean>(true);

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
        {/* Running Folio Header */}
        <div className="folio-running-head">
          <span className="num text-[12px] text-accent">Folio IV / VI</span>
          <span className="text-[12.5px] text-muted">
            Interactive proof appendix
          </span>
        </div>

        <div className="book-spread-grid items-start">
          {/* VERSO PAGE: Experiment Selector Index & Live Apparatus Notes */}
          <div className="book-verso space-y-8">
            <div className="space-y-2">
              <div className="num text-[12px] text-muted">
                Apparatus A, B, and C
              </div>
              <h2>Test the failure modes directly.</h2>
              <p className="text-[14.5px] text-ink-2">
                Every claim in this monograph is backed by an interactive state machine. Select an experiment below to stress the architecture in real time.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Interactive engineering proofs"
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
                  {activeMeta.code}
                </span>
                <span className="num text-[12px] text-muted">
                  Live browser execution
                </span>
              </div>
              <p className="text-[13.5px] text-ink-2">{activeMeta.summary}</p>
            </div>
          </div>

          {/* RECTO PAGE: Active Engineering Workbench */}
          <div className="book-recto">
            {/* EXPERIMENT A: ODIN SYSTEMS MCP 504 FAILOVER */}
            {activeLab === 'failover' && (
              <div key="lab-failover" className="lab-panel-enter space-y-6">
                <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-rule pb-3">
                  <div>
                    <div className="num text-[12px] text-accent">
                      Experiment A: Webhook Circuit Breaker
                    </div>
                    <h3 className="mt-0.5">
                      ODIN Systems deterministic MCP failover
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

            {/* EXPERIMENT B: BASEL III WHOLESALE RISK SIMULATOR */}
            {activeLab === 'basel' && (
              <div key="lab-basel" className="lab-panel-enter space-y-6">
                <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-rule pb-3">
                  <div>
                    <div className="num text-[12px] text-accent">
                      Experiment B: S&amp;P Global &amp; CRISIL 2026 Finalist
                    </div>
                    <h3 className="mt-0.5">
                      Continuous Basel III wholesale shock bench
                    </h3>
                  </div>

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

                {/* Continuous Macro Stress Scrubber + Presets */}
                <div className="border border-rule-2 bg-paper p-5 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <label
                      htmlFor="basel-stress-slider"
                      className="text-[13.5px] text-ink-2"
                    >
                      Macro contagion multiplier:{' '}
                      <span className="num text-accent">
                        {stressFactor.toFixed(2)}x
                      </span>
                    </label>

                    <div className="flex flex-wrap items-center gap-1.5">
                      <button
                        type="button"
                        aria-pressed={stressFactor === 0}
                        onClick={() => setStressFactor(0)}
                        className="folio-tab"
                      >
                        0.0x Calm
                      </button>
                      <button
                        type="button"
                        aria-pressed={stressFactor === 0.55}
                        onClick={() => setStressFactor(0.55)}
                        className="folio-tab"
                      >
                        0.55x Adverse
                      </button>
                      <button
                        type="button"
                        aria-pressed={stressFactor === 1}
                        onClick={() => setStressFactor(1)}
                        className="folio-tab"
                      >
                        1.0x Basel III
                      </button>
                      <button
                        type="button"
                        aria-pressed={stressFactor === 1.25}
                        onClick={() => setStressFactor(1.25)}
                        className="folio-tab"
                      >
                        1.25x Tail
                      </button>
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
                    <div className="text-[12px] text-muted">EAD valuation</div>
                    <div className="mt-1 text-[24px] sm:text-[34px] leading-none text-ink">
                      <NumberTicker
                        value={currentPortfolioTotal}
                        decimals={2}
                        prefix="$"
                        suffix="M"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="text-[12px] text-muted">MTM drawdown</div>
                    <div
                      className={`mt-1 text-[24px] sm:text-[34px] leading-none ${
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
                    <div className="text-[12px] text-muted">Capital absorbed</div>
                    <div className="mt-1 text-[24px] sm:text-[34px] leading-none text-ink-2">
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
                        <th className="py-2.5 font-normal">Wholesale asset class</th>
                        <th className="py-2.5 font-normal hidden sm:table-cell">
                          Retention bar
                        </th>
                        <th className="py-2.5 text-right font-normal whitespace-nowrap">
                          EAD ($M)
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

            {/* EXPERIMENT C: GPU KERNELS & REDIS P95 LATENCY BENCH */}
            {activeLab === 'kernels' && (
              <div key="lab-kernels" className="lab-panel-enter space-y-8">
                <div className="grid grid-cols-1 xl:grid-cols-12 items-center gap-8">
                  <div className="xl:col-span-7 min-w-0 space-y-4">
                    <div
                      role="tablist"
                      aria-label="GPU compute backend targets"
                      className="flex flex-wrap gap-1.5"
                    >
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
                      <span>Invariant</span>
                      <span className="num text-ink">
                        {selectedKernel.invariant}
                      </span>
                    </div>
                  </div>

                  <div className="xl:col-span-5 min-w-0">
                    <HairlineSculpture
                      captionPrefix="Compute blade"
                      renderFigure={(onRead) => (
                        <Cabinet
                          intensity={0.68}
                          label="Isometric rack of twelve GPU compute server blades responding to pointer elevation"
                          onRead={onRead}
                        />
                      )}
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-rule pt-6">
                  <div className="space-y-1">
                    <div className="text-[12.5px] text-muted">
                      Spring Boot ACID inventory &amp; Redis read-aside cache
                    </div>
                    <div className="num text-[26px] leading-none text-ink">
                      {redisCached ? '46 ms' : '84 ms'}{' '}
                      <span className="text-[13px] text-accent">
                        {redisCached ? '(-45% p95)' : '(uncached SQL)'}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      aria-pressed={!redisCached}
                      onClick={() => setRedisCached(false)}
                      className="folio-tab"
                    >
                      SQL scan (84 ms)
                    </button>
                    <button
                      type="button"
                      aria-pressed={redisCached}
                      onClick={() => setRedisCached(true)}
                      className="folio-tab"
                    >
                      Redis cache (46 ms)
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
