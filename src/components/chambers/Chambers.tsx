import React, { useState } from 'react';
import { Cabinet, Terrain } from '@lucasmarkes/hairline/react';
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Copy,
} from 'lucide-react';
import {
  BASEL_PORTFOLIO_ROWS,
  CONTACT_EMAIL,
  CONTACT_PHONE,
  KERNEL_SPECS,
  KernelTargetSpec,
} from '../../data/engineeringData';
import {
  HairlineSculpture,
  McpSignalTrace,
  NumberTicker,
} from '../magic/MagicPrimitives';

/* =========================================================================
 * CHAMBER 01 — THE QUIET MONOLITH (Z: 0)
 * ========================================================================= */
export const Chamber01Identity: React.FC<{
  onJumpNext: () => void;
}> = React.memo(({ onJumpNext }) => {
  return (
    <div className="container">
      <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10">
        <div className="lg:col-span-7 min-w-0 space-y-7">
          <h1>Deterministic systems for inference, risk, and compute.</h1>

          <p className="lead">
            Founder at ODIN Systems and VISION Studios, building zero-downtime AI backends, wholesale risk engines, and bare-metal GPU kernels.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button type="button" onClick={onJumpNext} className="btn-primary">
              <span>Enter index</span>
              <ArrowDown size={14} strokeWidth={1.6} aria-hidden="true" />
            </button>
            <a
              href="https://github.com/Yashveer-dev"
              target="_blank"
              rel="noreferrer"
              className="btn-quiet"
            >
              <span>GitHub</span>
              <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
            </a>
            <a
              href="https://www.linkedin.com/in/yashveer-dev/"
              target="_blank"
              rel="noreferrer"
              className="btn-quiet"
            >
              <span>LinkedIn</span>
              <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
            </a>
          </div>

          <dl className="grid grid-cols-2 sm:grid-cols-4 gap-6 border-t border-rule pt-6">
            <div>
              <dt className="text-[12.5px] text-muted">Wholesale EAD</dt>
              <dd className="num mt-1 text-[21px] text-ink">
                $278.5<span className="text-muted text-[13px]"> M</span>
              </dd>
            </div>
            <div>
              <dt className="text-[12.5px] text-muted">Offline ONNX</dt>
              <dd className="num mt-1 text-[21px] text-ink">
                &lt;2.0<span className="text-muted text-[13px]"> s</span>
              </dd>
            </div>
            <div>
              <dt className="text-[12.5px] text-muted">Query p95 cut</dt>
              <dd className="num mt-1 text-[21px] text-ink">
                45<span className="text-muted text-[13px]"> %</span>
              </dd>
            </div>
            <div>
              <dt className="text-[12.5px] text-muted">FP64 drift</dt>
              <dd className="num mt-1 text-[21px] text-ink">
                1e-5<span className="text-muted text-[13px]"> rel</span>
              </dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-5 min-w-0">
          <HairlineSculpture
            captionPrefix="Field"
            renderFigure={(onRead) => (
              <Terrain
                intensity={0.62}
                label="Isometric architectural elevation field responding to pointer position"
                onRead={onRead}
              />
            )}
          />
        </div>
      </div>
    </div>
  );
});

/* =========================================================================
 * CHAMBER 02 — HORIZONTAL SIGNAL TRACE (Z: -1200)
 * ========================================================================= */
export const Chamber02Ventures: React.FC = React.memo(() => {
  const [outageSimulated, setOutageSimulated] = useState(false);

  return (
    <div className="container space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <h2>ODIN Systems runs without LLM downtime.</h2>
          <p className="text-[15px] text-ink-2 max-w-[54ch]">
            Founder &amp; Lead Systems Engineer. Production B2B WhatsApp and MCP tool automation hardened against upstream provider timeouts.
          </p>
        </div>

        <a
          href="https://odinsystems.in"
          target="_blank"
          rel="noreferrer"
          className="btn-quiet self-start md:self-auto"
        >
          <span>odinsystems.in</span>
          <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
        </a>
      </div>

      <McpSignalTrace
        outageSimulated={outageSimulated}
        onToggleOutage={() => setOutageSimulated((v) => !v)}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-1">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <h3>VISION Studios</h3>
            <p className="text-[14px] text-muted max-w-[42ch]">
              Bespoke spatial web interfaces, ROI estimators, and AI triage flows for clinics and design practices.
            </p>
          </div>
          <a
            href="https://studio.odinsystems.in"
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-[36px] shrink-0 items-center gap-1 text-[13.5px] text-ink-2 no-underline hover:text-ink"
          >
            <span>Visit</span>
            <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
          </a>
        </div>

        <div className="flex items-start justify-between gap-4 border-t border-rule pt-6 md:border-t-0 md:border-l md:pl-8 md:pt-0">
          <div className="space-y-1">
            <h3>PreneurX</h3>
            <p className="text-[14px] text-muted max-w-[42ch]">
              Co-Founder &amp; Backend Engineer. State-isolated REST services, React integration, and cloud CI/CD.
            </p>
          </div>
          <a
            href="https://preneurx.in"
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-[36px] shrink-0 items-center gap-1 text-[13.5px] text-ink-2 no-underline hover:text-ink"
          >
            <span>Visit</span>
            <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
});

/* =========================================================================
 * CHAMBER 03 — MONUMENTAL RISK LEDGER (Z: -2400)
 * ========================================================================= */
export const Chamber03Flagships: React.FC = React.memo(() => {
  const [stressActive, setStressActive] = useState(true);

  const totalPortfolio = stressActive ? 253.52 : 278.5;
  const mtmDelta = stressActive ? -8.97 : 0.0;

  return (
    <div className="container space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="space-y-2">
          <h2>Wholesale risk under Basel III shock.</h2>
          <p className="text-[14.5px] text-muted max-w-[54ch]">
            Phase II Finalist (2,000+ teams) at S&amp;P Global &amp; CRISIL Code to Connect 2026. ProsusAI/FinBERT across 4 live market wires into a 3D WebGL RiskGlobe.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            aria-pressed={!stressActive}
            onClick={() => setStressActive(false)}
            className="tab-toggle"
          >
            Baseline
          </button>
          <button
            type="button"
            aria-pressed={stressActive}
            onClick={() => setStressActive(true)}
            className="tab-toggle"
          >
            Basel III shock
          </button>
          <a
            href="https://github.com/Yashveer-dev/Financial-Risk-Engine"
            target="_blank"
            rel="noreferrer"
            className="btn-quiet !min-h-[34px] !px-3 text-[13px] ml-2"
          >
            <span>Source</span>
            <ArrowUpRight size={13} strokeWidth={1.5} aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="flex flex-wrap items-baseline gap-10 border-t border-rule pt-5">
        <div>
          <div className="text-[12.5px] text-muted">Portfolio EAD valuation</div>
          <div className="text-[36px] sm:text-[46px] font-light tracking-tight text-ink leading-none mt-1">
            <NumberTicker value={totalPortfolio} decimals={2} prefix="$" suffix="M USD" />
          </div>
        </div>
        <div>
          <div className="text-[12.5px] text-muted">Mark-to-market delta</div>
          <div
            className={`text-[28px] sm:text-[36px] font-light tracking-tight leading-none mt-1 ${
              stressActive ? 'text-accent' : 'text-ink-2'
            }`}
          >
            <NumberTicker value={mtmDelta} decimals={2} suffix="%" />
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-[13.5px]">
          <thead>
            <tr className="border-b border-rule text-muted">
              <th className="py-2 font-normal whitespace-nowrap">Asset class</th>
              <th className="py-2 text-right font-normal whitespace-nowrap">Valuation ($M)</th>
              <th className="py-2 text-right font-normal whitespace-nowrap">PD shift</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-rule">
            {BASEL_PORTFOLIO_ROWS.map((row) => {
              const val = stressActive ? row.stressedM : row.baselineM;
              return (
                <tr key={row.assetClass}>
                  <td className="py-2 text-ink">{row.assetClass}</td>
                  <td className="py-2 text-right num text-ink-2">{val.toFixed(2)}</td>
                  <td className="py-2 text-right num text-muted">
                    {stressActive ? `+${row.pdShiftBps} bps` : '0 bps'}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-rule pt-4">
        <div className="space-y-0.5">
          <div className="text-[15px] font-normal text-ink">AeroPulse spatial telemetry</div>
          <p className="text-[13.5px] text-muted">
            5-act Three.js WebGL Z-scroll globe streaming Open-Meteo PM2.5, NO2, and O3 feeds with Gemini 2.5 synthesis.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <a
            href="https://aero-pulse-one.vercel.app"
            target="_blank"
            rel="noreferrer"
            className="btn-quiet !min-h-[34px] !px-3.5 text-[13px]"
          >
            <span>Live canvas</span>
            <ArrowUpRight size={13} strokeWidth={1.5} aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
});

/* =========================================================================
 * CHAMBER 04 — THREE-ROW ARCHITECTURAL INDEX (Z: -3600)
 * ========================================================================= */
export const Chamber04Systems: React.FC = React.memo(() => {
  const [redisCached, setRedisCached] = useState(true);

  return (
    <div className="container space-y-6">
      <h2>Offline edge models and ACID ledgers.</h2>

      <div className="divide-y divide-rule border-y border-rule">
        <div className="grid grid-cols-1 md:grid-cols-12 items-baseline gap-4 py-6">
          <div className="md:col-span-3 num text-[28px] font-light text-ink">
            &lt;2.0<span className="text-[15px] text-muted"> s</span>
          </div>
          <div className="md:col-span-7 space-y-1">
            <h3>KrishimitraAI (SIH25076)</h3>
            <p className="text-[14px] text-ink-2">
              Offline ONNX Runtime EfficientNet-B0 scanning 38 crop pathologies locally, paired with a 65/35 XGBoost-RF yield ensemble across 30 Odisha districts (4.2M households).
            </p>
          </div>
          <div className="md:col-span-2 md:text-right">
            <a
              href="https://github.com/Yashveer-dev/Krishimitra"
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[36px] items-center gap-1 text-[13.5px] text-muted no-underline hover:text-ink"
            >
              <span>Repository</span>
              <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 items-baseline gap-4 py-6">
          <div className="md:col-span-3 num text-[28px] font-light text-ink">
            1st<span className="text-[15px] text-muted"> place</span>
          </div>
          <div className="md:col-span-7 space-y-1">
            <h3>Smart India AgriMonitor</h3>
            <p className="text-[14px] text-ink-2">
              Won 1st Place at V-TAPP 2026 (VIT). Synchronizes 5 real-time environmental sensor channels into a deterministic 4-tier agronomic hazard triage engine.
            </p>
          </div>
          <div className="md:col-span-2 md:text-right">
            <a
              href="https://github.com/Yashveer-dev/agrimonitor"
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[36px] items-center gap-1 text-[13.5px] text-muted no-underline hover:text-ink"
            >
              <span>Repository</span>
              <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 items-baseline gap-4 py-6">
          <div className="md:col-span-3 num text-[28px] font-light text-ink">
            -45<span className="text-[15px] text-muted"> % p95</span>
          </div>
          <div className="md:col-span-6 space-y-3">
            <div className="space-y-1">
              <h3>Spring Boot transactional e-commerce ledger</h3>
              <p className="text-[14px] text-ink-2">
                ACID PostgreSQL row-locked inventory reservation with Redis read-aside caching, composite indexing, and stateless JWT RBAC.
              </p>
            </div>
            <div className="h-[2px] w-full max-w-[320px] bg-rule overflow-hidden">
              <div
                className="h-full bg-accent origin-left transition-transform duration-200"
                style={{ transform: redisCached ? 'scaleX(0.55)' : 'scaleX(1)' }}
              />
            </div>
          </div>
          <div className="md:col-span-3 flex md:justify-end gap-2">
            <button
              type="button"
              aria-pressed={!redisCached}
              onClick={() => setRedisCached(false)}
              className="tab-toggle !px-2 text-[13px]"
            >
              SQL scan
            </button>
            <button
              type="button"
              aria-pressed={redisCached}
              onClick={() => setRedisCached(true)}
              className="tab-toggle !px-2 text-[13px]"
            >
              Redis cache
            </button>
          </div>
        </div>
      </div>
    </div>
  );
});

/* =========================================================================
 * CHAMBER 05 — BARE-METAL COMPUTE STAGE (Z: -4800)
 * ========================================================================= */
export const Chamber05Compute: React.FC = React.memo(() => {
  const [selectedKernel, setSelectedKernel] = useState<KernelTargetSpec>(
    KERNEL_SPECS[0]
  );

  return (
    <div className="container space-y-6">
      <div className="space-y-2">
        <h2>Heterogeneous GPU compute kernels.</h2>
        <p className="text-[15px] text-ink-2 max-w-[54ch]">
          Cross-vendor C++20 implementations across NVIDIA CUDA, AMD ROCm HIP, and portable WebGPU WGSL shaders.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10">
        <div className="lg:col-span-7 min-w-0 space-y-4">
          <div
            role="tablist"
            aria-label="GPU compute backend targets"
            className="flex flex-wrap gap-1 border-b border-rule"
          >
            {KERNEL_SPECS.map((spec) => (
              <button
                key={spec.id}
                type="button"
                role="tab"
                aria-selected={selectedKernel.id === spec.id}
                onClick={() => setSelectedKernel(spec)}
                className="tab-toggle"
              >
                {spec.label}
              </button>
            ))}
          </div>

          <div className="space-y-1.5 pt-1">
            <h3>{selectedKernel.target}</h3>
            <p className="text-[14px] text-muted">{selectedKernel.focus}</p>
          </div>

          <pre className="code-specimen">
            <code>{selectedKernel.code}</code>
          </pre>

          <div className="flex flex-wrap items-center justify-between gap-2 text-[13px] text-muted pt-1">
            <span>Verification harness</span>
            <span className="num text-ink-2">{selectedKernel.invariant}</span>
          </div>
        </div>

        <div className="lg:col-span-5 min-w-0">
          <HairlineSculpture
            captionPrefix="Blade"
            renderFigure={(onRead) => (
              <Cabinet
                intensity={0.68}
                label="Isometric rack of twelve server compute blades responding to pointer height"
                onRead={onRead}
              />
            )}
          />
        </div>
      </div>
    </div>
  );
});

/* =========================================================================
 * CHAMBER 06 — THE QUIET COLOPHON (Z: -6000)
 * ========================================================================= */
export const Chamber06Dispatch: React.FC<{
  copiedEmail: boolean;
  onCopyEmail: () => void;
}> = React.memo(({ copiedEmail, onCopyEmail }) => {
  return (
    <div className="container">
      <div className="max-w-[760px] space-y-10">
        <div className="space-y-4">
          <h2>Open to AI systems roles and VISION Studios builds.</h2>
          <p className="lead">
            Direct inbox, no middleman forms. Select the address below to copy, or inspect the plain-text agent spec.
          </p>
        </div>

        <div className="space-y-3">
          <button
            type="button"
            onClick={onCopyEmail}
            className="group inline-flex min-h-[44px] max-w-full items-center gap-3 text-left text-[20px] sm:text-[28px] font-light tracking-tight text-ink transition-colors hover:text-accent"
          >
            <span className="truncate">
              {copiedEmail ? 'Copied to clipboard' : CONTACT_EMAIL}
            </span>
            {copiedEmail ? (
              <Check size={20} strokeWidth={1.6} className="shrink-0 text-accent" aria-hidden="true" />
            ) : (
              <Copy size={18} strokeWidth={1.4} className="shrink-0 text-muted group-hover:text-accent" aria-hidden="true" />
            )}
          </button>

          <div className="flex flex-wrap items-center gap-5 pt-2 text-[14px] text-ink-2">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-flex min-h-[36px] items-center gap-1 no-underline hover:text-ink"
            >
              <span>Open mail app</span>
              <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
            </a>
            <a
              href="/Yashveer_Shukla_Resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[36px] items-center gap-1 no-underline hover:text-ink"
            >
              <span>Resume PDF</span>
              <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
            </a>
            <a
              href="/llms.txt"
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[36px] items-center gap-1 no-underline hover:text-ink"
            >
              <span>Read /llms.txt</span>
              <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
            </a>
            <a
              href="https://college-discovery-bice.vercel.app/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[36px] items-center gap-1 no-underline hover:text-ink"
            >
              <span>College Discovery</span>
              <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
            </a>
          </div>
        </div>

        <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-rule pt-6 text-[13px] text-muted">
          <span>B.Tech CS, VIT (2024 to 2028) &amp; AMD ROCm Associate ({CONTACT_PHONE})</span>
          <div className="flex flex-wrap items-center gap-5">
            <a href="https://odinsystems.in" target="_blank" rel="noreferrer" className="inline-flex min-h-[36px] items-center no-underline hover:text-ink">
              odinsystems.in
            </a>
            <a href="https://studio.odinsystems.in" target="_blank" rel="noreferrer" className="inline-flex min-h-[36px] items-center no-underline hover:text-ink">
              studio.odinsystems.in
            </a>
            <a href="https://github.com/Yashveer-dev" target="_blank" rel="noreferrer" className="inline-flex min-h-[36px] items-center no-underline hover:text-ink">
              GitHub
            </a>
            <a href="https://www.linkedin.com/in/yashveer-dev/" target="_blank" rel="noreferrer" className="inline-flex min-h-[36px] items-center no-underline hover:text-ink">
              LinkedIn
            </a>
          </div>
        </footer>
      </div>
    </div>
  );
});
