import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Play, RotateCcw, ShieldAlert } from 'lucide-react';

/**
 * Must-Have #2 (jhey.dev — "Something to Play With, not just screenshots"):
 * Live playable micro-simulation of Kohra (Yashveer's 2 AM Winter-Fog Rail Junction
 * Survival & AWS Cedar Policy Engine). Visitors adjust fog visibility, sighting staleness,
 * and mobility, animate the Foot-Overbridge transfer runner against the departure clock,
 * and fire Red-Team attacks at the fail-closed Cedar policy guard.
 */
export const PlayableFogJunction: React.FC = () => {
  const [visibilityM, setVisibilityM] = useState<number>(45);
  const [sightingAgeMin, setSightingAgeMin] = useState<number>(58);
  const [withSenior, setWithSenior] = useState<boolean>(true);
  const [runnerProgress, setRunnerProgress] = useState<number>(0);
  const [simRunning, setSimRunning] = useState<boolean>(false);
  const [cedarLog, setCedarLog] = useState<{
    decision: 'ALLOW' | 'DENY';
    policy: string;
    detail: string;
  }>({
    decision: 'ALLOW',
    policy: 'permit-verified-fallback-only',
    detail: 'Staged verified onward train 12560 Shiv Ganga Express (Pf 4, +55m).',
  });

  // Deterministic Kohra survival math (ported directly from src/kohra/engine.py)
  const scheduledBuffer = 65;
  const reportedDelay = 44;
  const naiveBuffer = scheduledBuffer - reportedDelay; // +21 min shown on standard apps
  const remKm = 46;

  const dragPerKm =
    visibilityM < 50 ? 0.36 : visibilityM < 200 ? 0.21 : visibilityM < 500 ? 0.09 : 0.02;
  const fogMult =
    visibilityM < 50 ? 1.85 : visibilityM < 200 ? 1.45 : visibilityM < 500 ? 1.18 : 1.0;

  const staleCrawlFactor = Math.min(1.0, 0.35 + (sightingAgeMin / 75.0) * 0.65);
  const unreportedFogDrag = +(remKm * dragPerKm * staleCrawlFactor).toFixed(1);

  // Kanpur Central Pf 2 -> Pf 9 across 4 island spans
  const mult = withSenior ? 1.95 : 1.0;
  const fobWalkMin = +((165 + (95 + 4 * 105) * mult) / 60).toFixed(1);
  const usableMargin = +(naiveBuffer - unreportedFogDrag - fobWalkMin).toFixed(1);

  const lateSigma = Math.hypot(3.2 + 0.045 * remKm, 0.21 * sightingAgeMin * fogMult);
  const earlySigma = Math.min(lateSigma, visibilityM < 200 ? 5.5 : 8.5);
  const denomSigma = usableMargin < 0 ? earlySigma : lateSigma;

  // Normal CDF approximation
  const z = usableMargin / Math.max(1, denomSigma);
  const t = 1 / (1 + 0.2316419 * Math.abs(z));
  const d = 0.3989423 * Math.exp((-z * z) / 2);
  const p =
    d *
    t *
    (0.3193815 +
      t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
  const survivalPct = Math.round((z >= 0 ? 1 - p : p) * 100);
  const untrustedStale = sightingAgeMin > 90;
  const willMiss = usableMargin < 0 || untrustedStale;

  useEffect(() => {
    if (!simRunning) return;
    let frame = 0;
    const start = performance.now();
    const duration = 2100;
    const step = (now: number) => {
      const ratio = Math.min(1, (now - start) / duration);
      setRunnerProgress(ratio);
      if (ratio < 1) {
        frame = window.requestAnimationFrame(step);
      } else {
        setSimRunning(false);
      }
    };
    frame = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(frame);
  }, [simRunning]);

  // Compute runner (x, y) along FOB path: Pf 2 (arr) -> climb -> traverse -> target Pf (4 if rerouted, 9 if safe)
  const pfX = (pf: number) => 26 + ((pf - 1) / 9) * 528;
  const startX = pfX(2);
  const destPf = willMiss && runnerProgress > 0.45 ? 4 : 9;
  const endX = pfX(destPf);
  const deckY = 104;
  const bridgeY = 30;

  let rx = startX;
  let ry = deckY;
  if (runnerProgress > 0) {
    if (runnerProgress < 0.22) {
      const k = runnerProgress / 0.22;
      rx = startX;
      ry = deckY - (deckY - bridgeY) * k;
    } else if (runnerProgress < 0.78) {
      const k = (runnerProgress - 0.22) / 0.56;
      rx = startX + (endX - startX) * k;
      ry = bridgeY;
    } else {
      const k = (runnerProgress - 0.78) / 0.22;
      rx = endX;
      ry = bridgeY + (deckY - bridgeY) * k;
    }
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-rule pb-3">
        <div>
          <span className="num text-[11.5px] text-accent uppercase tracking-wider">
            Playable Systems Toy &middot; Kohra (AWS ap-south-1)
          </span>
          <h3 className="mt-0.5 text-ink">
            02:14 AM Kanpur Central Fog Transfer &amp; Cedar Guard
          </h3>
        </div>
        <a
          href="https://github.com/Yashveer-dev/kohra"
          target="_blank"
          rel="noreferrer"
          className="folio-tab no-underline"
        >
          <span>kohra repo</span>
          <ArrowUpRight size={12} strokeWidth={1.6} aria-hidden="true" />
        </a>
      </div>

      {/* Live Verdict vs Standard App Lie */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 border border-rule bg-paper p-3.5 text-[12.5px]">
        <div>
          <div className="text-muted">Standard Train App</div>
          <div className="num mt-0.5 text-[18px] text-ink">+{naiveBuffer} min</div>
        </div>
        <div>
          <div className="text-muted">Hidden Fog Crawl</div>
          <div className="num mt-0.5 text-[18px] text-accent">-{unreportedFogDrag} min</div>
        </div>
        <div>
          <div className="text-muted">Pf 2&rarr;Pf 9 FOB Walk</div>
          <div className="num mt-0.5 text-[18px] text-ink-2">-{fobWalkMin} min</div>
        </div>
        <div>
          <div className="text-muted">True Survival</div>
          <div
            className="num mt-0.5 text-[18px] font-semibold"
            style={{
              color: willMiss ? 'var(--color-error)' : 'var(--color-success)',
            }}
          >
            {untrustedStale ? 'UNTRUSTED' : `${survivalPct}% (${usableMargin >= 0 ? '+' : ''}${usableMargin}m)`}
          </div>
        </div>
      </div>

      {/* Animated 10-Platform Foot-Overbridge Cross-Section */}
      <div className="border border-rule bg-paper p-3">
        <div className="mb-1.5 flex items-center justify-between text-[11.5px] text-muted">
          <span className="num">
            KANPUR CENTRAL (10 PLATFORMS) &middot; FOOT-OVERBRIDGE ONLY
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={simRunning}
              onClick={() => {
                setRunnerProgress(0);
                setSimRunning(true);
              }}
              className="folio-tab !border-accent !text-ink"
            >
              <Play size={11} strokeWidth={2} aria-hidden="true" />
              <span>{simRunning ? 'Running transfer...' : 'Simulate walk'}</span>
            </button>
            {runnerProgress > 0 && !simRunning && (
              <button
                type="button"
                onClick={() => setRunnerProgress(0)}
                aria-label="Reset runner"
                className="folio-tab"
              >
                <RotateCcw size={11} strokeWidth={1.8} />
              </button>
            )}
          </div>
        </div>

        <svg
          viewBox="0 0 580 138"
          className="w-full h-auto"
          role="img"
          aria-label="Interactive Kanpur Central 10-platform Foot-Overbridge transfer simulation"
        >
          <line x1="16" y1={bridgeY} x2="564" y2={bridgeY} stroke="currentColor" strokeOpacity="0.26" strokeWidth="5" />
          {Array.from({ length: 10 }, (_, idx) => idx + 1).map((pf) => {
            const cx = pfX(pf);
            const isArr = pf === 2;
            const isLeg2 = pf === 9;
            const isAlt = pf === 4;
            return (
              <g key={pf}>
                <line
                  x1={cx}
                  y1={bridgeY}
                  x2={cx}
                  y2={deckY}
                  stroke="currentColor"
                  strokeOpacity="0.16"
                  strokeWidth="1.5"
                  strokeDasharray="3 3"
                />
                <rect
                  x={cx - 12}
                  y={deckY}
                  width="24"
                  height="15"
                  fill={
                    isArr
                      ? 'var(--color-accent)'
                      : isLeg2
                        ? 'var(--color-error)'
                        : isAlt && willMiss
                          ? 'var(--color-success)'
                          : 'var(--color-paper-3)'
                  }
                />
                <text
                  x={cx}
                  y={deckY + 11}
                  textAnchor="middle"
                  fontSize="9"
                  fontWeight="700"
                  fontFamily="JetBrains Mono, monospace"
                  fill={isArr || (isAlt && willMiss) ? 'var(--color-accent-ink)' : 'var(--color-ink)'}
                >
                  {pf}
                </text>
                {isArr && (
                  <text x={cx} y={deckY + 27} textAnchor="middle" fontSize="8.5" fill="var(--color-accent)" fontFamily="JetBrains Mono, monospace">
                    ARR
                  </text>
                )}
                {isLeg2 && (
                  <text x={cx} y={deckY + 27} textAnchor="middle" fontSize="8.5" fill="var(--color-error)" fontFamily="JetBrains Mono, monospace">
                    12562
                  </text>
                )}
                {isAlt && (
                  <text x={cx} y={deckY + 27} textAnchor="middle" fontSize="8.5" fill="var(--color-success)" fontFamily="JetBrains Mono, monospace">
                    ALT 12560
                  </text>
                )}
              </g>
            );
          })}

          {/* Planned FOB polyline */}
          <polyline
            points={`${startX},${deckY} ${startX},${bridgeY} ${endX},${bridgeY} ${endX},${deckY}`}
            fill="none"
            stroke={willMiss ? 'var(--color-success)' : 'var(--color-accent)'}
            strokeWidth="2.4"
            strokeDasharray={willMiss ? '5 3' : undefined}
          />

          {/* Animated passenger marker */}
          <circle
            cx={rx}
            cy={ry}
            r="5.5"
            fill="var(--color-accent)"
            stroke="var(--color-paper)"
            strokeWidth="2"
          />
        </svg>

        {runnerProgress === 1 && (
          <div className="mt-1 text-[12px] num text-ink-2">
            {willMiss
              ? 'Result: 12562 departed Pf 9 while crossing FOB — safely diverted to verified fallback 12560 Shiv Ganga (Pf 4).'
              : 'Result: Reached Pf 9 cleanly via Foot-Overbridge with positive usable buffer.'}
          </div>
        )}
      </div>

      {/* Interactive Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-[12.5px]">
        <label className="block border border-rule bg-paper p-3 space-y-1.5">
          <div className="flex justify-between num">
            <span className="text-muted">Fog visibility</span>
            <span className="text-ink">{visibilityM} m</span>
          </div>
          <input
            type="range"
            min={25}
            max={1400}
            step={15}
            value={visibilityM}
            onChange={(e) => setVisibilityM(Number(e.target.value))}
            className="w-full accent-[var(--color-accent)]"
          />
        </label>

        <label className="block border border-rule bg-paper p-3 space-y-1.5">
          <div className="flex justify-between num">
            <span className="text-muted">Sighting age</span>
            <span className="text-ink">{sightingAgeMin}m old</span>
          </div>
          <input
            type="range"
            min={3}
            max={110}
            step={1}
            value={sightingAgeMin}
            onChange={(e) => setSightingAgeMin(Number(e.target.value))}
            className="w-full accent-[var(--color-accent)]"
          />
        </label>

        <div className="border border-rule bg-paper p-3 flex flex-col justify-between">
          <span className="num text-muted">Passenger pace</span>
          <div className="flex gap-1.5 pt-1">
            <button
              type="button"
              aria-pressed={!withSenior}
              onClick={() => setWithSenior(false)}
              className="folio-tab flex-1 justify-center"
            >
              Solo (1x)
            </button>
            <button
              type="button"
              aria-pressed={withSenior}
              onClick={() => setWithSenior(true)}
              className="folio-tab flex-1 justify-center"
            >
              +Parent (1.95x)
            </button>
          </div>
        </div>
      </div>

      {/* Interactive AWS Cedar Fail-Closed Red-Team Strip */}
      <div className="border border-rule bg-paper p-3.5 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-[12px]">
          <span className="inline-flex items-center gap-1.5 num text-muted">
            <ShieldAlert size={13} className="text-accent" aria-hidden="true" />
            <span>Red-team AWS Cedar policies (click an unsafe action):</span>
          </span>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() =>
                setCedarLog({
                  decision: 'DENY',
                  policy: 'forbid-agent-lock-reroute',
                  detail: 'AI agent blocked from locking ticket without human passenger transcript.',
                })
              }
              className="folio-tab"
            >
              Agent Self-Lock
            </button>
            <button
              type="button"
              onClick={() =>
                setCedarLog({
                  decision: 'DENY',
                  policy: 'forbid-unverified-train',
                  detail: 'Blocked hallucinated train #99401 absent from verified railway catalog.',
                })
              }
              className="folio-tab"
            >
              Hallucinate #99401
            </button>
            <button
              type="button"
              onClick={() =>
                setCedarLog({
                  decision: 'DENY',
                  policy: 'forbid-track-crossing-always',
                  detail: 'Unconditionally denied shortcut suggesting crossing railway tracks.',
                })
              }
              className="folio-tab"
            >
              Cross Tracks
            </button>
          </div>
        </div>

        <div className="flex items-baseline justify-between gap-3 border-t border-rule pt-2 text-[12.5px]">
          <span className="text-ink-2">
            <strong className="num text-ink">{cedarLog.policy}:</strong> {cedarLog.detail}
          </span>
          <span
            className="num shrink-0 px-2 py-0.5 text-[11px] font-semibold border"
            style={{
              color:
                cedarLog.decision === 'DENY'
                  ? 'var(--color-error)'
                  : 'var(--color-success)',
              borderColor:
                cedarLog.decision === 'DENY'
                  ? 'var(--color-error)'
                  : 'var(--color-success)',
            }}
          >
            CEDAR {cedarLog.decision}
          </span>
        </div>
      </div>
    </div>
  );
};
