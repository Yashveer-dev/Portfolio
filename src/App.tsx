import React, { useCallback, useEffect, useState } from 'react';
import { Cabinet } from '@lucasmarkes/hairline/react';
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Moon,
  Search,
  Sun,
} from 'lucide-react';
import {
  BASEL_PORTFOLIO_ROWS,
  CONTACT_EMAIL,
  CONTACT_PHONE,
  KERNEL_SPECS,
  KernelTargetSpec,
  PRODUCTION_SHOWCASES,
  ProductionShowcase,
  RESUME_TRACKS,
  STUDIO_EMAIL,
  VERIFIED_CREDENTIALS,
} from './data/engineeringData';
import {
  HairlineSculpture,
  LiveClocks,
  MagneticAction,
  McpFailoverBench,
  NumberTicker,
  OpticalLoupeFigure,
  SilkDecodeHeading,
} from './components/magic/MagicPrimitives';
import { CommandPalette } from './components/hud/CommandPalette';

type ThemeMode = 'obsidian' | 'paper';
type StressLevel = 0 | 0.55 | 1;

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'obsidian';
  try {
    const saved = window.localStorage.getItem('yvs-theme-mode');
    if (saved === 'obsidian' || saved === 'paper') return saved;
  } catch {
    // ignore
  }
  return 'obsidian';
}

function copyTextWithFallback(text: string): void {
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
    return;
  }
  fallbackCopy(text);
}

function fallbackCopy(text: string): void {
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
  } catch {
    // ignore
  }
}

export function App() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [activeShowcase, setActiveShowcase] = useState<ProductionShowcase>(
    PRODUCTION_SHOWCASES[0]
  );
  const [outageSimulated, setOutageSimulated] = useState<boolean>(false);
  const [stressFactor, setStressFactor] = useState<StressLevel>(1);
  const [redisCached, setRedisCached] = useState<boolean>(true);
  const [selectedKernel, setSelectedKernel] = useState<KernelTargetSpec>(
    KERNEL_SPECS[0]
  );
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);
  const [commandOpen, setCommandOpen] = useState<boolean>(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      window.localStorage.setItem('yvs-theme-mode', theme);
    } catch {
      // ignore
    }
  }, [theme]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleCopyEmail = useCallback(() => {
    copyTextWithFallback(CONTACT_EMAIL);
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2400);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((t) => (t === 'obsidian' ? 'paper' : 'obsidian'));
  }, []);

  const baselineTotal = 278.5;
  const severeTotal = 253.52;
  const currentPortfolioTotal =
    baselineTotal - (baselineTotal - severeTotal) * stressFactor;
  const currentMtmDelta =
    ((currentPortfolioTotal - baselineTotal) / baselineTotal) * 100;

  return (
    <div className="min-h-screen bg-paper text-ink">
      {/* =====================================================================
       * STICKY EDGE-ALIGNED MAST
       * ===================================================================== */}
      <header className="site-mast">
        <div className="container flex h-full items-center justify-between gap-4">
          <a
            href="#top"
            className="wordmark whitespace-nowrap text-[17px] sm:text-[19px] text-ink no-underline"
          >
            Yashveer Shukla
          </a>

          <nav
            aria-label="Primary sections"
            className="hidden lg:flex items-center gap-7 text-[14px] text-ink-2"
          >
            <a href="#ventures" className="no-underline hover:text-ink">
              Ventures
            </a>
            <a href="#risk" className="no-underline hover:text-ink">
              Risk engine
            </a>
            <a href="#systems" className="no-underline hover:text-ink">
              Systems
            </a>
            <a href="#compute" className="no-underline hover:text-ink">
              GPU kernels
            </a>
            <a href="#resumes" className="no-underline hover:text-ink">
              Resumes
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCommandOpen(true)}
              aria-label="Open quick index"
              className="tab-pill"
            >
              <Search size={14} strokeWidth={1.6} aria-hidden="true" />
              <span className="hidden sm:inline">Index</span>
              <span className="num hidden md:inline text-[11px] text-muted">Ctrl+K</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                theme === 'obsidian'
                  ? 'Switch to limestone light surface'
                  : 'Switch to obsidian dark surface'
              }
              className="tab-pill"
            >
              {theme === 'obsidian' ? (
                <Sun size={14} strokeWidth={1.6} aria-hidden="true" />
              ) : (
                <Moon size={14} strokeWidth={1.6} aria-hidden="true" />
              )}
              <span className="hidden sm:inline">
                {theme === 'obsidian' ? 'Light' : 'Dark'}
              </span>
            </button>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="btn-quiet !min-h-[36px] !px-3.5 !text-[13px]"
            >
              {copiedEmail ? (
                <Check size={13} strokeWidth={1.7} className="text-accent" aria-hidden="true" />
              ) : (
                <Copy size={13} strokeWidth={1.5} aria-hidden="true" />
              )}
              <span>{copiedEmail ? 'Copied' : 'Copy email'}</span>
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* ===================================================================
         * SECTION 01: HERO STAGE (Fits 1280x800 & 1440x900 Without Scroll)
         * =================================================================== */}
        <section id="top" className="hero-stage">
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-10">
              <div className="lg:col-span-5 min-w-0 space-y-6">
                <SilkDecodeHeading text="Systems built to hold under load." />

                <p className="lead">
                  Yashveer Shukla builds deterministic AI backends, wholesale risk engines, and bare-metal GPU kernels.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <MagneticAction href="#systems" className="btn-primary">
                    <span>Explore systems</span>
                    <ArrowDown size={15} strokeWidth={1.6} aria-hidden="true" />
                  </MagneticAction>

                  <MagneticAction href="#resumes" className="btn-quiet">
                    <FileText size={15} strokeWidth={1.5} aria-hidden="true" />
                    <span>Five resumes</span>
                  </MagneticAction>
                </div>

                <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-rule pt-5">
                  <div>
                    <dt className="text-[12.5px] text-muted">Basel III EAD</dt>
                    <dd className="num mt-1 text-[19px] text-ink">$278.5M</dd>
                  </div>
                  <div>
                    <dt className="text-[12.5px] text-muted">AMD AI global</dt>
                    <dd className="num mt-1 text-[19px] text-accent">Top 0.4%</dd>
                  </div>
                  <div>
                    <dt className="text-[12.5px] text-muted">Offline ONNX</dt>
                    <dd className="num mt-1 text-[19px] text-ink">&lt;2.0 s</dd>
                  </div>
                  <div>
                    <dt className="text-[12.5px] text-muted">Redis p95 cut</dt>
                    <dd className="num mt-1 text-[19px] text-ink">-45%</dd>
                  </div>
                </dl>
              </div>

              <div className="lg:col-span-7 min-w-0 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div
                    role="tablist"
                    aria-label="Live production deployments"
                    className="flex flex-wrap gap-1.5"
                  >
                    {PRODUCTION_SHOWCASES.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={activeShowcase.id === item.id}
                        onClick={() => setActiveShowcase(item)}
                        className="tab-pill"
                      >
                        {item.title}
                      </button>
                    ))}
                  </div>

                  <a
                    href={activeShowcase.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[34px] items-center gap-1.5 text-[13.5px] text-ink-2 no-underline hover:text-ink"
                  >
                    <span>{activeShowcase.domain}</span>
                    <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
                  </a>
                </div>

                <OpticalLoupeFigure
                  src={activeShowcase.image}
                  alt={activeShowcase.alt}
                  caption={activeShowcase.architecture}
                />
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
         * SECTION 02: VENTURE INFRASTRUCTURE & LIVE MCP FAILOVER BENCH
         * =================================================================== */}
        <section id="ventures" className="section-band-surface">
          <div className="container space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-3">
                <h2>ODIN Systems serves every request when upstream models stall.</h2>
                <p className="text-[15.5px] text-ink-2 max-w-[60ch]">
                  Founder and Lead Systems Engineer. Production WhatsApp retention and Model Context Protocol tool automation hardened against external LLM outages.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="https://odinsystems.in"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-quiet"
                >
                  <span>odinsystems.in</span>
                  <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
                </a>
                <a
                  href="https://studio.odinsystems.in"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-quiet"
                >
                  <span>studio.odinsystems.in</span>
                  <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
                </a>
              </div>
            </div>

            <McpFailoverBench
              outageSimulated={outageSimulated}
              onToggleOutage={() => setOutageSimulated((v) => !v)}
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-2">
              <div className="space-y-2">
                <div className="flex items-baseline justify-between gap-2">
                  <h3>ODIN Systems</h3>
                  <span className="num text-[12.5px] text-muted">Nov 2026 to Present</span>
                </div>
                <p className="text-[14.5px] text-ink-2">
                  Next.js 15 and TypeScript B2B automation stack with 30-minute Gemini TTL caching, Zod schema guards, sliding-window IP rate limiting, and a custom Node.js MCP server.
                </p>
              </div>

              <div className="space-y-2 border-t border-rule pt-6 md:border-t-0 md:border-l md:pl-8 md:pt-0">
                <div className="flex items-baseline justify-between gap-2">
                  <h3>VISION Studios</h3>
                  <span className="num text-[12.5px] text-accent">16 civic &amp; commercial builds</span>
                </div>
                <p className="text-[14.5px] text-ink-2">
                  Bespoke WCAG 2.2 AA municipal and regulatory prototypes across the US, Canada, and UK alongside direct-booking calculators and 60fps walkthrough films.
                </p>
              </div>

              <div className="space-y-2 border-t border-rule pt-6 md:border-t-0 md:border-l md:pl-8 md:pt-0">
                <div className="flex items-baseline justify-between gap-2">
                  <h3>PreneurX</h3>
                  <span className="num text-[12.5px] text-muted">Jun 2025 to Jul 2025</span>
                </div>
                <p className="text-[14.5px] text-ink-2">
                  Co-Founder and Backend Engineer. Designed modular REST endpoints, client state synchronization in React, and automated cloud deployment pipelines.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
         * SECTION 03: BASEL III WHOLESALE RISK SIMULATOR (S&P / CRISIL '26)
         * =================================================================== */}
        <section id="risk" className="section-band">
          <div className="container space-y-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="space-y-3">
                <h2>Two hundred seventy-eight million dollars under Basel III shock.</h2>
                <p className="text-[15.5px] text-ink-2 max-w-[60ch]">
                  National Phase II Finalist among 2,000+ teams at S&amp;P Global and CRISIL Code to Connect 2026. Async FastAPI and ProsusAI/FinBERT scoring live GDELT 2.0, Finnhub, NewsAPI, and RSS wires into a Three.js RiskGlobe.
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
                  <span>Repository</span>
                  <ArrowUpRight size={13} strokeWidth={1.5} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 border-y border-rule py-6">
              <div>
                <div className="text-[13px] text-muted">Wholesale EAD valuation</div>
                <div className="mt-1 text-[34px] sm:text-[44px] leading-none text-ink">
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
                  className={`mt-1 text-[34px] sm:text-[44px] leading-none ${
                    stressFactor > 0 ? 'text-accent' : 'text-ink-2'
                  }`}
                >
                  <NumberTicker value={currentMtmDelta} decimals={2} suffix="%" />
                </div>
              </div>

              <div>
                <div className="text-[13px] text-muted">Capital loss absorbed</div>
                <div className="mt-1 text-[34px] sm:text-[44px] leading-none text-ink-2">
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
                        <td className="py-3.5 text-ink">{row.assetClass}</td>
                        <td className="py-3.5 hidden sm:table-cell w-[220px] pr-6">
                          <div className="h-[3px] w-full bg-rule overflow-hidden">
                            <div
                              className="h-full bg-accent origin-left transition-transform duration-200"
                              style={{ transform: `scaleX(${ratio.toFixed(3)})` }}
                            />
                          </div>
                        </td>
                        <td className="py-3.5 text-right num text-ink">{val.toFixed(2)}</td>
                        <td className="py-3.5 text-right num text-muted">
                          {bps > 0 ? `+${bps} bps` : '0 bps'}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* ===================================================================
         * SECTION 04: SHIPPED PRODUCTION, EDGE ML & TRANSACTIONAL LEDGERS
         * =================================================================== */}
        <section id="systems" className="section-band-surface">
          <div className="container space-y-12">
            <div className="space-y-3">
              <h2>Four production deployments and national hackathon winners.</h2>
              <p className="text-[15.5px] text-ink-2 max-w-[60ch]">
                Every system below runs in production or won national competitive evaluation, from WebGL chemical telemetry globes to sub-2-second offline ONNX inference and ACID inventory ledgers.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="min-w-0 space-y-4">
                <OpticalLoupeFigure
                  src="/captures/aeropulse.webp"
                  alt="Live capture of AeroPulse Observatory 3D WebGL environmental telemetry interface"
                  caption="Three.js WebGL + Open-Meteo chemical feeds + Gemini 2.5 synthesis"
                />
                <div className="flex flex-wrap items-baseline justify-between gap-4">
                  <div className="space-y-1">
                    <h3>AeroPulse Observatory</h3>
                    <p className="text-[14.5px] text-ink-2 max-w-[46ch]">
                      Streams live PM2.5, NO2, O3, SO2, and CO telemetry into a 1,500-node geodesic globe and horological tourbillon dial with 2D HEPA particle simulation.
                    </p>
                  </div>
                  <div className="flex items-center gap-4 text-[13.5px]">
                    <a
                      href="https://aero-pulse-one.vercel.app"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[36px] items-center gap-1 text-ink no-underline hover:text-accent"
                    >
                      <span>Live app</span>
                      <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
                    </a>
                    <a
                      href="https://github.com/Yashveer-dev/AeroPulse"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[36px] items-center gap-1 text-muted no-underline hover:text-ink"
                    >
                      <span>Source</span>
                      <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="min-w-0 space-y-4">
                <OpticalLoupeFigure
                  src="/captures/odin.webp"
                  alt="Live capture of ODIN Systems B2B WhatsApp retention automation platform"
                  caption="Next.js 15 + Gemini 30m TTL cache + Node.js MCP + deterministic fallback"
                />
                <div className="flex flex-wrap items-baseline justify-between gap-4">
                  <div className="space-y-1">
                    <h3>ODIN Systems Storefront &amp; Loss Engine</h3>
                    <p className="text-[14.5px] text-ink-2 max-w-[46ch]">
                      Interactive WhatsApp retention simulator and zero-prefill revenue leakage calculator serving clinics, gyms, and salons with 24x7 automated check-ins.
                    </p>
                  </div>
                  <a
                    href="https://odinsystems.in"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[36px] items-center gap-1 text-[13.5px] text-ink no-underline hover:text-accent"
                  >
                    <span>Visit live</span>
                    <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <div className="divide-y divide-rule border-y border-rule">
              <div className="grid grid-cols-1 md:grid-cols-12 items-baseline gap-4 py-7">
                <div className="md:col-span-3 num text-[28px] text-ink">
                  &lt;2.0 <span className="text-[14px] text-muted">sec offline</span>
                </div>
                <div className="md:col-span-7 space-y-1.5">
                  <h3>KrishimitraAI (Smart India Hackathon SIH25076)</h3>
                  <p className="text-[14.5px] text-ink-2">
                    Offline-first bilingual (English and Odia) advisory platform covering 30 Odisha districts (4.2M farming households) using local ONNX Runtime EfficientNet-B0 vision across 38 crop pathologies and a 65/35 XGBoost-Random Forest yield ensemble.
                  </p>
                </div>
                <div className="md:col-span-2 md:text-right">
                  <a
                    href="https://github.com/Yashveer-dev/Krishimitra"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[36px] items-center gap-1 text-[13.5px] text-ink-2 no-underline hover:text-ink"
                  >
                    <span>Repository</span>
                    <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 items-baseline gap-4 py-7">
                <div className="md:col-span-3 num text-[28px] text-accent">
                  1st <span className="text-[14px] text-muted">place V-TAPP</span>
                </div>
                <div className="md:col-span-7 space-y-1.5">
                  <h3>Smart India AgriMonitor (V-TAPP 2026 Winner, VIT)</h3>
                  <p className="text-[14.5px] text-ink-2">
                    Real-time multi-sensor telemetry engine in MATLAB synchronizing 5 environmental data channels into a deterministic 4-tier agronomic hazard and anomaly triage pipeline.
                  </p>
                </div>
                <div className="md:col-span-2 md:text-right">
                  <a
                    href="https://github.com/Yashveer-dev/agrimonitor"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[36px] items-center gap-1 text-[13.5px] text-ink-2 no-underline hover:text-ink"
                  >
                    <span>Repository</span>
                    <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 items-baseline gap-4 py-7">
                <div className="md:col-span-3 num text-[28px] text-ink">
                  {redisCached ? '46 ms' : '84 ms'}{' '}
                  <span className="text-[14px] text-muted whitespace-nowrap">p95 read</span>
                </div>
                <div className="md:col-span-6 space-y-3">
                  <div className="space-y-1.5">
                    <h3>Spring Boot Transactional E-Commerce Ledger</h3>
                    <p className="text-[14.5px] text-ink-2">
                      Java Spring Boot microservice architecture with ACID PostgreSQL row-locked stock reservation, Redis read-aside caching (-45% catalog p95 latency), stateless JWT RBAC, and Docker Compose orchestration.
                    </p>
                  </div>
                  <div className="h-[3px] w-full max-w-[340px] bg-rule overflow-hidden">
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
          </div>
        </section>

        {/* ===================================================================
         * SECTION 05: HETEROGENEOUS GPU COMPUTE WORKBENCH
         * =================================================================== */}
        <section id="compute" className="section-band">
          <div className="container space-y-8">
            <div className="space-y-3">
              <h2>Cross-vendor GPU kernels verified against FP64 reference.</h2>
              <p className="text-[15.5px] text-ink-2 max-w-[60ch]">
                Active heterogeneous systems study across NVIDIA CUDA, AMD ROCm HIP (Certified ROCm Associate &amp; Level 6 Top 0.4% globally), WebGPU WGSL shaders, and RAII C++20 host orchestration.
              </p>
            </div>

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

                <pre className="code-specimen">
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
          </div>
        </section>

        {/* ===================================================================
         * SECTION 06: 5-TRACK ENGINEERING RESUME MATRIX & VERIFIED RECORD
         * =================================================================== */}
        <section id="resumes" className="section-band-surface">
          <div className="container space-y-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-3">
                <h2>Five one-page resumes tailored by engineering discipline.</h2>
                <p className="text-[15.5px] text-ink-2 max-w-[58ch]">
                  Select the exact ATS-verified one-page PDF matching your team, from production LLM and MCP infrastructure to Java Spring Boot backends, quantitative risk, or GPU systems.
                </p>
              </div>

              <a
                href="/Yashveer_Shukla_Resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="btn-primary self-start md:self-auto"
              >
                <FileText size={15} strokeWidth={1.6} aria-hidden="true" />
                <span>Open primary resume PDF</span>
              </a>
            </div>

            <div className="divide-y divide-rule border-y border-rule">
              {RESUME_TRACKS.map((track) => (
                <a
                  key={track.code}
                  href={track.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group grid grid-cols-1 md:grid-cols-12 items-baseline gap-3 py-5 no-underline transition-colors duration-150 hover:bg-paper-3 px-3 -mx-3 rounded-card"
                >
                  <div className="md:col-span-1 num text-[14px] text-accent">
                    {track.code}
                  </div>
                  <div className="md:col-span-4 text-[16px] font-medium text-ink">
                    {track.title}
                  </div>
                  <div className="md:col-span-5 text-[14px] text-ink-2">
                    {track.focus}
                  </div>
                  <div className="md:col-span-2 md:text-right inline-flex items-center md:justify-end gap-1.5 text-[13.5px] text-ink-2 group-hover:text-ink">
                    <span>Open PDF</span>
                    <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
                  </div>
                </a>
              ))}
            </div>

            <div className="space-y-6 pt-4">
              <h3>Verified honors, leadership, and credentials</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6">
                {VERIFIED_CREDENTIALS.map((cred) => (
                  <div
                    key={cred.title}
                    className="space-y-1 border-t border-rule pt-4"
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="text-[15px] font-medium text-ink">
                        {cred.title}
                      </span>
                      <span className="num text-[12.5px] text-muted shrink-0">
                        {cred.year}
                      </span>
                    </div>
                    <p className="text-[13.5px] text-ink-2">{cred.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* =====================================================================
       * SECTION 07: HALF-SUBMERGED FROSTED GIANT WORDMARK FOOTER
       * ===================================================================== */}
      <footer id="contact" className="submerged-footer-wrap">
        <div className="container pb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-end justify-between gap-8">
            <div className="lg:col-span-7 space-y-4">
              <h2>Direct engineering inbox and studio commissions.</h2>
              <p className="text-[15.5px] text-ink-2 max-w-[54ch]">
                Open to Summer 2027 SWE, Backend, Applied AI, and FinTech internships, as well as 48-hour bespoke web builds through VISION Studios.
              </p>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="group inline-flex min-h-[44px] max-w-full items-center gap-3 text-left text-[20px] sm:text-[28px] font-normal tracking-tight text-ink hover:text-accent"
                >
                  <span className="truncate">
                    {copiedEmail ? 'Copied to clipboard' : CONTACT_EMAIL}
                  </span>
                  {copiedEmail ? (
                    <Check size={20} strokeWidth={1.7} className="shrink-0 text-accent" aria-hidden="true" />
                  ) : (
                    <Copy size={18} strokeWidth={1.5} className="shrink-0 text-muted group-hover:text-accent" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col lg:items-end gap-3 text-[14px] text-ink-2">
              <div className="flex flex-wrap items-center gap-5">
                <a
                  href={`mailto:${STUDIO_EMAIL}`}
                  className="inline-flex min-h-[36px] items-center gap-1 no-underline hover:text-ink"
                >
                  <span>Studio desk ({STUDIO_EMAIL})</span>
                  <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
                </a>
                <a
                  href="/llms.txt"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[36px] items-center gap-1 no-underline hover:text-ink"
                >
                  <span>Agent spec (/llms.txt)</span>
                  <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
                </a>
              </div>
              <LiveClocks />
            </div>
          </div>
        </div>

        <div aria-hidden="true" className="submerged-wordmark-layer">
          YASHVEER
        </div>

        <div className="submerged-glass-deck">
          <div className="container flex flex-wrap items-center justify-between gap-4 text-[13.5px] text-ink-2">
            <div className="flex flex-wrap items-center gap-4">
              <span>Vellore Institute of Technology (CS, 2024 to 2028)</span>
              <span className="num text-muted">{CONTACT_PHONE}</span>
            </div>

            <div className="flex flex-wrap items-center gap-6">
              <a
                href="https://odinsystems.in"
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[36px] items-center no-underline hover:text-ink"
              >
                odinsystems.in
              </a>
              <a
                href="https://studio.odinsystems.in"
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[36px] items-center no-underline hover:text-ink"
              >
                studio.odinsystems.in
              </a>
              <a
                href="https://github.com/Yashveer-dev"
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[36px] items-center no-underline hover:text-ink"
              >
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/yashveer-dev/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[36px] items-center no-underline hover:text-ink"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </footer>

      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        onCopyEmail={handleCopyEmail}
      />
    </div>
  );
}
