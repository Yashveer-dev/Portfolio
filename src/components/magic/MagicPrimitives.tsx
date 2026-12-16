import React, { useEffect, useRef, useState } from 'react';

/* =========================================================================
 * 1. SILK FOCUS-DECODE HEADING (Proportional-Font Safe, Zero Width Jitter)
 * ========================================================================= */
export const SilkDecodeHeading: React.FC<{
  text: string;
  className?: string;
}> = React.memo(({ text, className = '' }) => {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setReady(true);
      return;
    }
    const id = window.requestAnimationFrame(() => setReady(true));
    return () => window.cancelAnimationFrame(id);
  }, []);

  const words = text.split(' ');

  return (
    <h1 className={className}>
      {words.map((word, idx) => (
        <React.Fragment key={`${word}-${idx}`}>
          <span
            className="inline-block will-change-transform"
            style={{
              opacity: ready ? 1 : 0.01,
              transform: ready ? 'translate3d(0, 0, 0)' : 'translate3d(0, 12px, 0)',
              filter: ready ? 'blur(0px)' : 'blur(4px)',
              transitionProperty: 'opacity, transform, filter',
              transitionDuration: '540ms',
              transitionTimingFunction: 'var(--ease-out)',
              transitionDelay: `${idx * 55}ms`,
            }}
          >
            {word}
          </span>
          {idx < words.length - 1 ? ' ' : ''}
        </React.Fragment>
      ))}
    </h1>
  );
});

/* =========================================================================
 * 2. TWO-LAYER SPRING MAGNETIC ACTION (60/120fps rAF, Zero React Renders)
 * ========================================================================= */
interface MagneticActionProps {
  href?: string;
  target?: string;
  rel?: string;
  onClick?: () => void;
  className?: string;
  children: React.ReactNode;
}

export const MagneticAction: React.FC<MagneticActionProps> = ({
  href,
  target,
  rel,
  onClick,
  className = '',
  children,
}) => {
  const outerRef = useRef<HTMLElement | null>(null);
  const innerRef = useRef<HTMLSpanElement | null>(null);
  const rectRef = useRef<DOMRect | null>(null);
  const phys = useRef({ tx: 0, ty: 0, x: 0, y: 0, vx: 0, vy: 0, raf: 0 });

  useEffect(() => {
    return () => {
      if (phys.current.raf) window.cancelAnimationFrame(phys.current.raf);
    };
  }, []);

  const startSpring = () => {
    if (phys.current.raf) return;
    const tick = () => {
      const p = phys.current;
      const ax = (p.tx - p.x) * 0.22;
      const ay = (p.ty - p.y) * 0.22;
      p.vx = (p.vx + ax) * 0.72;
      p.vy = (p.vy + ay) * 0.72;
      p.x += p.vx;
      p.y += p.vy;

      if (outerRef.current) {
        outerRef.current.style.transform = `translate3d(${p.x.toFixed(2)}px, ${p.y.toFixed(2)}px, 0)`;
      }
      if (innerRef.current) {
        innerRef.current.style.transform = `translate3d(${(p.x * 0.42).toFixed(2)}px, ${(p.y * 0.42).toFixed(2)}px, 0)`;
      }

      if (
        Math.abs(p.tx - p.x) > 0.08 ||
        Math.abs(p.ty - p.y) > 0.08 ||
        Math.abs(p.vx) > 0.08 ||
        Math.abs(p.vy) > 0.08
      ) {
        p.raf = window.requestAnimationFrame(tick);
      } else {
        p.x = p.tx;
        p.y = p.ty;
        p.raf = 0;
        if (outerRef.current) {
          outerRef.current.style.transform =
            p.x === 0 && p.y === 0 ? '' : `translate3d(${p.x}px, ${p.y}px, 0)`;
        }
        if (innerRef.current) {
          innerRef.current.style.transform = '';
        }
      }
    };
    phys.current.raf = window.requestAnimationFrame(tick);
  };

  const onPointerEnter = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    rectRef.current = e.currentTarget.getBoundingClientRect();
  };

  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return;
    const r = rectRef.current;
    if (!r) return;
    const dx = (e.clientX - (r.left + r.width / 2)) * 0.34;
    const dy = (e.clientY - (r.top + r.height / 2)) * 0.34;
    phys.current.tx = Math.max(-14, Math.min(14, dx));
    phys.current.ty = Math.max(-12, Math.min(12, dy));
    startSpring();
  };

  const onPointerLeave = () => {
    phys.current.tx = 0;
    phys.current.ty = 0;
    startSpring();
  };

  const inner = (
    <span ref={innerRef} className="inline-flex items-center gap-2 will-change-transform">
      {children}
    </span>
  );

  if (href) {
    return (
      <a
        ref={(el) => {
          outerRef.current = el;
        }}
        href={href}
        target={target}
        rel={rel}
        onClick={onClick}
        onPointerEnter={onPointerEnter}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        className={className}
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      ref={(el) => {
        outerRef.current = el;
      }}
      type="button"
      onClick={onClick}
      onPointerEnter={onPointerEnter}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className={className}
    >
      {inner}
    </button>
  );
};

/* =========================================================================
 * 3. OPTICAL WATCHMAKER 2.15x LOUPE MAGNIFIER OVER REAL PRODUCT CAPTURES
 * ========================================================================= */
export const OpticalLoupeFigure: React.FC<{
  src: string;
  alt: string;
  caption: string;
  zoom?: number;
  size?: number;
}> = React.memo(({ src, alt, caption, zoom = 2.15, size = 176 }) => {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const lensRef = useRef<HTMLDivElement | null>(null);
  const zoomImgRef = useRef<HTMLImageElement | null>(null);
  const stateRef = useRef({
    active: false,
    w: 1,
    h: 1,
    tx: 0,
    ty: 0,
    x: 0,
    y: 0,
    raf: 0,
  });

  useEffect(() => {
    return () => {
      if (stateRef.current.raf) window.cancelAnimationFrame(stateRef.current.raf);
    };
  }, []);

  const stepLens = () => {
    if (stateRef.current.raf) return;
    const loop = () => {
      const s = stateRef.current;
      s.x += (s.tx - s.x) * 0.26;
      s.y += (s.ty - s.y) * 0.26;

      if (lensRef.current && zoomImgRef.current) {
        const lx = s.x - size / 2;
        const ly = s.y - size / 2;
        lensRef.current.style.transform = `translate3d(${lx.toFixed(1)}px, ${ly.toFixed(1)}px, 0) scale(${s.active ? 1 : 0.82})`;
        lensRef.current.style.opacity = s.active ? '1' : '0';

        const ix = -s.x * zoom + size / 2;
        const iy = -s.y * zoom + size / 2;
        zoomImgRef.current.style.width = `${s.w * zoom}px`;
        zoomImgRef.current.style.height = `${s.h * zoom}px`;
        zoomImgRef.current.style.transform = `translate3d(${ix.toFixed(1)}px, ${iy.toFixed(1)}px, 0)`;
      }

      if (s.active || Math.abs(s.tx - s.x) > 0.4 || Math.abs(s.ty - s.y) > 0.4) {
        s.raf = window.requestAnimationFrame(loop);
      } else {
        s.raf = 0;
      }
    };
    stateRef.current.raf = window.requestAnimationFrame(loop);
  };

  return (
    <figure className="m-0 space-y-2">
      <div
        ref={wrapRef}
        className="loupe-frame aspect-[16/10]"
        onPointerEnter={(e) => {
          if (e.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            return;
          }
          const r = e.currentTarget.getBoundingClientRect();
          const px = e.clientX - r.left;
          const py = e.clientY - r.top;
          stateRef.current.w = r.width;
          stateRef.current.h = r.height;
          stateRef.current.x = px;
          stateRef.current.y = py;
          stateRef.current.tx = px;
          stateRef.current.ty = py;
          stateRef.current.active = true;
          stepLens();
        }}
        onPointerMove={(e) => {
          if (e.pointerType !== 'mouse' || !stateRef.current.active) return;
          const r = e.currentTarget.getBoundingClientRect();
          stateRef.current.w = r.width;
          stateRef.current.h = r.height;
          stateRef.current.tx = e.clientX - r.left;
          stateRef.current.ty = e.clientY - r.top;
          stepLens();
        }}
        onPointerLeave={() => {
          stateRef.current.active = false;
          stepLens();
        }}
      >
        <img
          src={src}
          alt={alt}
          width={1280}
          height={800}
          className="h-full w-full object-cover"
        />
        <div
          ref={lensRef}
          aria-hidden="true"
          className="loupe-lens"
          style={{
            width: `${size}px`,
            height: `${size}px`,
            opacity: 0,
            transition: 'opacity var(--dur-short) var(--ease-out)',
          }}
        >
          <img
            ref={zoomImgRef}
            src={src}
            alt=""
            className="max-w-none object-cover will-change-transform"
          />
        </div>
      </div>
      <figcaption className="flex flex-wrap items-center justify-between gap-2 text-[13px] text-muted">
        <span>{caption}</span>
        <span className="hidden sm:inline">Hover capture for 2.1x optical inspection</span>
      </figcaption>
    </figure>
  );
});

/* =========================================================================
 * 4. NUMBER TICKER
 * ========================================================================= */
export const NumberTicker: React.FC<{
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}> = React.memo(({ value, decimals = 0, prefix = '', suffix = '', className = '' }) => {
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
    const duration = 320;

    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const cur = from + (to - from) * eased;
      if (numRef.current) {
        numRef.current.textContent = `${prefix}${cur.toFixed(decimals)}`;
      }
      if (t < 1) raf = window.requestAnimationFrame(step);
    };
    raf = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(raf);
  }, [value, decimals, prefix]);

  return (
    <span className={`num ${className}`}>
      <span ref={numRef}>{`${prefix}${value.toFixed(decimals)}`}</span>
      {suffix && <span className="text-muted text-[0.55em] font-normal"> {suffix}</span>}
    </span>
  );
});

/* =========================================================================
 * 5. HAIRLINE SCULPTURE STAGE
 * ========================================================================= */
export const HairlineSculpture: React.FC<{
  captionPrefix: string;
  renderFigure: (onRead: (txt: string) => void) => React.ReactNode;
}> = React.memo(({ captionPrefix, renderFigure }) => {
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
        <span ref={readRef} className="num">
          {captionPrefix} rest
        </span>
      </div>
    </div>
  );
});

/* =========================================================================
 * 6. ODIN SYSTEMS MCP & DETERMINISTIC FAILOVER WORKBENCH
 * ========================================================================= */
export const McpFailoverBench: React.FC<{
  outageSimulated: boolean;
  onToggleOutage: () => void;
}> = React.memo(({ outageSimulated, onToggleOutage }) => {
  const responseSample = outageSimulated
    ? `{
  "route": "deterministic_calibrated_fallback",
  "upstream_gemini": "504_timeout_intercepted",
  "latency_ms": 4,
  "dropped_webhooks": 0
}`
    : `{
  "route": "gemini_inference_ttl_cache",
  "cache_ttl_sec": 1800,
  "latency_ms": 18,
  "hmac_sha256": "verified_constant_time"
}`;

  return (
    <div className="border-y border-rule py-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-[15px] text-ink-2 max-w-[58ch]">
          {outageSimulated
            ? 'Upstream 504 timeout active: webhook traffic fails over to calibrated deterministic responses in 4 ms with zero dropped messages.'
            : 'Primary path active: constant-time HMAC-SHA256 verification and Node.js MCP routing into a 30-minute Gemini TTL cache.'}
        </p>

        <button
          type="button"
          role="switch"
          aria-checked={outageSimulated}
          onClick={onToggleOutage}
          className="tab-pill"
        >
          <span>{outageSimulated ? 'Restore primary Gemini path' : 'Simulate upstream 504 timeout'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6">
        <div className="lg:col-span-7 min-w-0">
          <ol className="sm:hidden divide-y divide-rule text-[14px]">
            <li className="flex items-center justify-between py-2.5">
              <span className="text-ink">HMAC-SHA256 session guard</span>
              <span className="num text-[12px] text-muted">0.3 ms</span>
            </li>
            <li className="flex items-center justify-between py-2.5">
              <span className="text-ink">Sliding-window IP limiter &amp; Zod</span>
              <span className="num text-[12px] text-muted">0.8 ms</span>
            </li>
            <li className="flex items-center justify-between py-2.5">
              <span className="text-ink">Node.js MCP tool router</span>
              <span className="num text-[12px] text-muted">JSON-RPC</span>
            </li>
            <li className="flex items-center justify-between py-2.5">
              <span className="text-accent">
                {outageSimulated ? 'Deterministic fallback active' : 'Gemini 30m TTL cache'}
              </span>
              <span className="num text-[12px] text-ink">
                {outageSimulated ? '4 ms' : '18 ms'}
              </span>
            </li>
          </ol>

          <svg
            viewBox="0 0 760 124"
            role="img"
            aria-label="ODIN Systems request routing diagram from HMAC-SHA256 auth through IP rate limiter and Node.js MCP server to Gemini TTL cache or deterministic fallback"
            className="hidden sm:block w-full h-auto"
          >
            <line x1="20" y1="62" x2="465" y2="62" stroke="var(--color-rule-2)" strokeWidth="1" />
            <path
              d="M 465 62 C 515 62, 530 28, 580 28"
              fill="none"
              stroke={outageSimulated ? 'var(--color-rule)' : 'var(--color-accent)'}
              strokeWidth={outageSimulated ? '1' : '1.6'}
              strokeDasharray={outageSimulated ? '4 4' : undefined}
            />
            <path
              d="M 465 62 C 515 62, 530 96, 580 96"
              fill="none"
              stroke={outageSimulated ? 'var(--color-accent)' : 'var(--color-rule)'}
              strokeWidth={outageSimulated ? '1.6' : '1'}
            />

            <circle cx="24" cy="62" r="4" fill="var(--color-ink)" />
            <text x="24" y="86" fill="var(--color-ink-2)" fontSize="12" fontFamily="var(--font-body)">
              HMAC-SHA256
            </text>

            <circle cx="172" cy="62" r="4" fill="var(--color-ink)" />
            <text x="172" y="86" fill="var(--color-ink-2)" fontSize="12" fontFamily="var(--font-body)">
              IP limiter + Zod
            </text>

            <circle cx="332" cy="62" r="4" fill="var(--color-ink)" />
            <text x="332" y="86" fill="var(--color-ink-2)" fontSize="12" fontFamily="var(--font-body)">
              Node.js MCP
            </text>

            <circle cx="465" cy="62" r="4.5" fill="var(--color-accent)" />

            <circle
              cx="584"
              cy="28"
              r="4.5"
              fill={outageSimulated ? 'var(--color-muted)' : 'var(--color-accent)'}
            />
            <text
              x="598"
              y="32"
              fill={outageSimulated ? 'var(--color-muted)' : 'var(--color-ink)'}
              fontSize="12.5"
              fontFamily="var(--font-body)"
            >
              {outageSimulated ? 'Gemini 504 timeout' : 'Gemini + 30m TTL (18 ms)'}
            </text>

            <circle
              cx="584"
              cy="96"
              r="4.5"
              fill={outageSimulated ? 'var(--color-accent)' : 'var(--color-muted)'}
            />
            <text
              x="598"
              y="100"
              fill={outageSimulated ? 'var(--color-ink)' : 'var(--color-muted)'}
              fontSize="12.5"
              fontFamily="var(--font-body)"
            >
              Deterministic fallback (4 ms)
            </text>
          </svg>
        </div>

        <div className="lg:col-span-5 min-w-0">
          <pre className="code-specimen">
            <code>{responseSample}</code>
          </pre>
        </div>
      </div>
    </div>
  );
});

/* =========================================================================
 * 7. LIVE DUAL-TIMEZONE CLOCKS FOR FOOTER
 * ========================================================================= */
export const LiveClocks: React.FC = React.memo(() => {
  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const ist = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(now);

  const utc = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'UTC',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(now);

  return (
    <div className="flex flex-wrap items-center gap-6 text-[13.5px] text-muted">
      <span>
        India IST <time className="num text-ink ml-1">{ist}</time>
      </span>
      <span>
        UTC <time className="num text-ink-2 ml-1">{utc}</time>
      </span>
    </div>
  );
});
