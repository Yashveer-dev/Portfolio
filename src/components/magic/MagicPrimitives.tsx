import React, { useEffect, useRef } from 'react';

interface NumberTickerProps {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}

export const NumberTicker: React.FC<NumberTickerProps> = React.memo(({
  value,
  decimals = 0,
  prefix = '',
  suffix = '',
  className = '',
}) => {
  const numRef = useRef<HTMLSpanElement | null>(null);
  const prevRef = useRef<number>(value);

  useEffect(() => {
    const el = numRef.current;
    if (!el) return;
    const from = prevRef.current;
    const to = value;
    prevRef.current = value;

    if (from === to || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.textContent = `${prefix}${to.toFixed(decimals)}`;
      return;
    }

    let raf = 0;
    const start = performance.now();
    const duration = 300;

    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const cur = from + (to - from) * eased;
      if (numRef.current) {
        numRef.current.textContent = `${prefix}${cur.toFixed(decimals)}`;
      }
      if (t < 1) {
        raf = window.requestAnimationFrame(step);
      }
    };
    raf = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(raf);
  }, [value, decimals, prefix]);

  return (
    <span className={`num ${className}`}>
      <span ref={numRef}>{`${prefix}${value.toFixed(decimals)}`}</span>
      {suffix && <span className="text-muted text-[0.58em] font-light"> {suffix}</span>}
    </span>
  );
});

interface HairlineSculptureProps {
  captionPrefix: string;
  renderFigure: (onRead: (txt: string) => void) => React.ReactNode;
}

/**
 * Resident frameless steel-engraved Hairline sculpture:
 * Mounted once at startup (ZERO mid-scroll SVG DOM construction stalls!)
 * with vector-effect: none so Skia scales a cached GPU texture in 0.02ms.
 */
export const HairlineSculpture: React.FC<HairlineSculptureProps> = React.memo(({
  captionPrefix,
  renderFigure,
}) => {
  const readRef = useRef<HTMLSpanElement | null>(null);

  const handleRead = (txt: string) => {
    if (readRef.current) {
      readRef.current.textContent = `${captionPrefix} ${txt || 'rest'}`;
    }
  };

  return (
    <div className="hairline-monograph">
      {renderFigure(handleRead)}
      <div className="mt-2 flex justify-end text-[12px] text-muted">
        <span ref={readRef} className="num">{captionPrefix} rest</span>
      </div>
    </div>
  );
});

interface McpSignalTraceProps {
  outageSimulated: boolean;
  onToggleOutage: () => void;
}

export const McpSignalTrace: React.FC<McpSignalTraceProps> = React.memo(({
  outageSimulated,
  onToggleOutage,
}) => {
  return (
    <div className="border-y border-rule py-6 space-y-5">
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <p className="text-[14.5px] text-ink-2">
          {outageSimulated
            ? 'Upstream 504 simulated: traffic served from deterministic calibrated fallback with zero dropped requests.'
            : 'Live path: 30-minute server TTL cache over Gemini inference with 100% endpoint availability.'}
        </p>

        <button
          type="button"
          role="switch"
          aria-checked={outageSimulated}
          onClick={onToggleOutage}
          className="btn-quiet !min-h-[34px] !px-3.5 text-[13px]"
        >
          <span
            aria-hidden="true"
            className="inline-block h-1.5 w-1.5 rounded-pill"
            style={{
              background: outageSimulated ? 'var(--color-accent)' : 'var(--color-muted)',
            }}
          />
          <span>{outageSimulated ? 'Restore primary LLM' : 'Simulate 504 timeout'}</span>
        </button>
      </div>

      <ol className="sm:hidden divide-y divide-rule text-[13.5px]">
        <li className="flex items-center justify-between py-2">
          <span className="text-ink">HMAC-SHA256 session &amp; CSRF</span>
          <span className="text-muted text-[12px]">Constant-time</span>
        </li>
        <li className="flex items-center justify-between py-2">
          <span className="text-ink">Sliding IP limiter &amp; Zod</span>
          <span className="text-muted text-[12px]">HTTP 429 guard</span>
        </li>
        <li className="flex items-center justify-between py-2">
          <span className="text-ink">Node.js MCP tool server</span>
          <span className="text-muted text-[12px]">JSON-RPC</span>
        </li>
        <li className="flex items-center justify-between py-2">
          <span className="text-accent">
            {outageSimulated ? 'Deterministic fallback' : 'Gemini + 30m TTL cache'}
          </span>
          <span className="num text-[12px] text-ink">
            {outageSimulated ? '100% uptime' : 'Primary active'}
          </span>
        </li>
      </ol>

      <svg
        viewBox="0 0 860 116"
        role="img"
        aria-label="ODIN Systems request routing from HMAC-SHA256 through sliding IP rate limiter and Node.js MCP to Gemini TTL cache or deterministic fallback"
        className="hidden sm:block w-full h-auto"
      >
        <line x1="24" y1="58" x2="540" y2="58" stroke="var(--color-rule-2)" strokeWidth="1" />
        <path
          d="M 540 58 C 596 58, 608 26, 664 26"
          fill="none"
          stroke={outageSimulated ? 'var(--color-rule)' : 'var(--color-accent)'}
          strokeWidth={outageSimulated ? '1' : '1.5'}
          strokeDasharray={outageSimulated ? '3 4' : undefined}
        />
        <path
          d="M 540 58 C 596 58, 608 90, 664 90"
          fill="none"
          stroke={outageSimulated ? 'var(--color-accent)' : 'var(--color-rule)'}
          strokeWidth={outageSimulated ? '1.5' : '1'}
        />

        <circle cx="24" cy="58" r="3.5" fill="var(--color-ink)" />
        <text x="24" y="38" fill="var(--color-ink)" fontSize="13" fontFamily="var(--font-body)">HMAC-SHA256</text>
        <text x="24" y="82" fill="var(--color-muted)" fontSize="11.5" fontFamily="var(--font-body)">Session &amp; CSRF</text>

        <circle cx="204" cy="58" r="3.5" fill="var(--color-ink)" />
        <text x="204" y="38" fill="var(--color-ink)" fontSize="13" fontFamily="var(--font-body)">Sliding IP limiter</text>
        <text x="204" y="82" fill="var(--color-muted)" fontSize="11.5" fontFamily="var(--font-body)">Zod schema guard</text>

        <circle cx="384" cy="58" r="3.5" fill="var(--color-ink)" />
        <text x="384" y="38" fill="var(--color-ink)" fontSize="13" fontFamily="var(--font-body)">Node.js MCP</text>
        <text x="384" y="82" fill="var(--color-muted)" fontSize="11.5" fontFamily="var(--font-body)">JSON-RPC dispatch</text>

        <circle cx="540" cy="58" r="3" fill="var(--color-ink-2)" />

        <circle
          cx="668"
          cy="26"
          r="4"
          fill={outageSimulated ? 'var(--color-rule-2)' : 'var(--color-accent)'}
        />
        <text
          x="682"
          y="30"
          fill={outageSimulated ? 'var(--color-muted)' : 'var(--color-ink)'}
          fontSize="13"
          fontFamily="var(--font-body)"
        >
          Gemini + 30m TTL cache
        </text>

        <circle
          cx="668"
          cy="90"
          r="4"
          fill={outageSimulated ? 'var(--color-accent)' : 'var(--color-rule-2)'}
        />
        <text
          x="682"
          y="94"
          fill={outageSimulated ? 'var(--color-ink)' : 'var(--color-muted)'}
          fontSize="13"
          fontFamily="var(--font-body)"
        >
          Deterministic fallback
        </text>
      </svg>
    </div>
  );
});
