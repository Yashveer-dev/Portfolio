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
type StressLevel = 0 | 0.55 | 1;

/**
 * CHAPTER IV — THE INTERACTIVE PROOF APPENDIX
 * Replaces repetitive SaaS sections with one unified, full-spread laboratory folio
 * featuring smooth curtain transitions across three live engineering simulators.
 */
export const InteractiveAppendix: React.FC = () => {
  const [activeLab, setActiveLab] = useState<LabTab>('failover');
  const [outageSimulated, setOutageSimulated] = useState<boolean>(false);
  const [stressFactor, setStressFactor] = useState<StressLevel>(1);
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

  return (
    <section id="lab" className="section-band-surface">
      <div className="container space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-rule pb-6">
          <div className="space-y-2">
            <div className="text-[13.5px] text-muted">
              Chapter IV, Interactive proof appendix
            </div>
            <h2>Test the failure modes and kernel invariants directly.</h2>
          </div>

          <div
            role="tablist"
            aria-label="Interactive engineering proofs"
            className="flex flex-wrap gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeLab === 'failover'}
              onClick={() => setActiveLab('failover')}
              className="tab-pill whitespace-nowrap"
            >
              A. MCP failover
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeLab === 'basel'}
              onClick={() => setActiveLab('basel')}
              className="tab-pill whitespace-nowrap"
            >
              B. Basel III shock
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeLab === 'kernels'}
              onClick={() => setActiveLab('kernels')}
              className="tab-pill whitespace-nowrap"
            >
              C. GPU kernels
            </button>
          </div>
        </div>

        {/* EXPERIMENT A: ODIN SYSTEMS MCP 504 FAILOVER */}
        {activeLab === 'failover' && (
          <div key="lab-failover" className="lab-panel-enter space-y-6">
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <div className="space-y-1">
                <h3>ODIN Systems deterministic webhook failover</h3>
                <p className="text-[14.5px] text-ink-2 max-w-[60ch]">
                  Toggle an upstream LLM 504 timeout below to verify how the Node.js MCP router preserves 100% webhook uptime.
                </p>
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
          <div key="lab-basel" className="lab-panel-enter space-y-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="space-y-1">
                <h3>S&amp;P Global &amp; CRISIL 2026 wholesale stress simulator</h3>
                <p className="text-[14.5px] text-ink-2 max-w-[58ch]">
                  Switch severity tiers to recompute mark-to-market EAD drawdowns and PD basis-point shifts across all five wholesale asset classes.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  aria-pressed={stressFactor === 0}
                  onClick={() => setStressFactor(0)}
                  className="tab-pill"
                >
                  Baseline (0.0x)
                </button>
                <button
                  type="button"
                  aria-pressed={stressFactor === 0.55}
                  onClick={() => setStressFactor(0.55)}
                  className="tab-pill"
                >
                  Adverse (0.55x)
                </button>
                <button
                  type="button"
                  aria-pressed={stressFactor === 1}
                  onClick={() => setStressFactor(1)}
                  className="tab-pill"
                >
                  Basel III severe (1.0x)
                </button>
                <a
                  href="https://github.com/Yashveer-dev/Financial-Risk-Engine"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-quiet !min-h-[36px] !px-3.5 !text-[13px]"
                >
                  <span>Source</span>
                  <ArrowUpRight size={13} strokeWidth={1.5} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 border-y border-rule py-6">
              <div>
                <div className="text-[13px] text-muted">Wholesale EAD valuation</div>
                <div className="mt-1 text-[34px] sm:text-[42px] leading-none text-ink">
                  <NumberTicker
                    value={currentPortfolioTotal}
                    decimals={2}
                    prefix="$"
                    suffix="M USD"
                  />
                </div>
              </div>

              <div>
                <div className="text-[13px] text-muted">Mark-to-market shock</div>
                <div
                  className={`mt-1 text-[34px] sm:text-[42px] leading-none ${
                    stressFactor > 0 ? 'text-accent' : 'text-ink-2'
                  }`}
                >
                  <NumberTicker value={currentMtmDelta} decimals={2} suffix="%" />
                </div>
              </div>

              <div>
                <div className="text-[13px] text-muted">Capital loss absorbed</div>
                <div className="mt-1 text-[34px] sm:text-[42px] leading-none text-ink-2">
                  <NumberTicker
                    value={baselineTotal - currentPortfolioTotal}
                    decimals={2}
                    prefix="$"
                    suffix="M"
                  />
                </div>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-[14px]">
                <thead>
                  <tr className="border-b border-rule text-muted">
                    <th className="py-3 font-normal">Wholesale asset class</th>
                    <th className="py-3 font-normal hidden sm:table-cell">Exposure retention</th>
                    <th className="py-3 text-right font-normal whitespace-nowrap">Valuation ($M)</th>
                    <th className="py-3 text-right font-normal whitespace-nowrap">PD shift</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-rule">
                  {BASEL_PORTFOLIO_ROWS.map((row) => {
                    const val =
                      row.baselineM - (row.baselineM - row.stressedM) * stressFactor;
                    const ratio = val / row.baselineM;
                    const bps = Math.round(row.pdShiftBps * stressFactor);
                    return (
                      <tr key={row.assetClass}>
                        <td className="py-3 text-ink">{row.assetClass}</td>
                        <td className="py-3 hidden sm:table-cell w-[220px] pr-6">
                          <div className="h-[3px] w-full bg-rule overflow-hidden">
                            <div
                              className="h-full bg-accent origin-left transition-transform duration-200"
                              style={{ transform: `scaleX(${ratio.toFixed(3)})` }}
                            />
                          </div>
                        </td>
                        <td className="py-3 text-right num text-ink">{val.toFixed(2)}</td>
                        <td className="py-3 text-right num text-muted">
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
          <div key="lab-kernels" className="lab-panel-enter space-y-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10">
              <div className="lg:col-span-7 min-w-0 space-y-5">
                <div
                  role="tablist"
                  aria-label="GPU compute backend targets"
                  className="flex flex-wrap gap-2"
                >
                  {KERNEL_SPECS.map((spec) => (
                    <button
                      key={spec.id}
                      type="button"
                      role="tab"
                      aria-selected={selectedKernel.id === spec.id}
                      onClick={() => setSelectedKernel(spec)}
                      className="tab-pill"
                    >
                      {spec.label}
                    </button>
                  ))}
                </div>

                <div className="space-y-1.5">
                  <h3>{selectedKernel.target}</h3>
                  <p className="text-[14.5px] text-ink-2">{selectedKernel.focus}</p>
                </div>

                <pre className="code-specimen !bg-paper">
                  <code>{selectedKernel.code}</code>
                </pre>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-rule pt-3 text-[13.5px] text-muted">
                  <span>Verification invariant</span>
                  <span className="num text-ink">{selectedKernel.invariant}</span>
                </div>
              </div>

              <div className="lg:col-span-5 min-w-0">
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

            <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-4 border-t border-rule pt-8">
              <div className="md:col-span-3 num text-[28px] text-ink">
                {redisCached ? '46 ms' : '84 ms'}{' '}
                <span className="text-[14px] text-muted whitespace-nowrap">p95 read</span>
              </div>
              <div className="md:col-span-6 space-y-2.5">
                <h3>Spring Boot ACID inventory &amp; Redis read-aside cache</h3>
                <div className="h-[3px] w-full max-w-[360px] bg-rule overflow-hidden">
                  <div
                    className="h-full bg-accent origin-left transition-transform duration-200"
                    style={{ transform: redisCached ? 'scaleX(0.55)' : 'scaleX(1)' }}
                  />
                </div>
              </div>
              <div className="md:col-span-3 flex flex-wrap md:justify-end gap-2">
                <button
                  type="button"
                  aria-pressed={!redisCached}
                  onClick={() => setRedisCached(false)}
                  className="tab-pill"
                >
                  SQL scan (84 ms)
                </button>
                <button
                  type="button"
                  aria-pressed={redisCached}
                  onClick={() => setRedisCached(true)}
                  className="tab-pill"
                >
                  Redis cache (46 ms)
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
