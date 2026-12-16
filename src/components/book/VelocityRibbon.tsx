import React, { useEffect, useId, useRef } from 'react';

const RIBBON_ITEMS = [
  'Deterministic AI Inference',
  'Basel III Wholesale Risk',
  'AMD ROCm & CUDA Kernels',
  'Three.js WebGL Telemetry',
  'Offline ONNX Edge Vision',
  'Model Context Protocol',
];

/**
 * Scroll-Velocity Kinetic Typography Ribbon with Horizontal Directional SVG Motion Blur:
 * Glides quietly at 1.0x idle speed, accelerates with scroll velocity,
 * and applies authentic horizontal optical motion blur (<feGaussianBlur stdDeviation="vx,0">) + skewX.
 */
export const VelocityRibbon: React.FC = React.memo(() => {
  const rawId = useId();
  const filterId = `vel-blur-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const trackRef = useRef<HTMLDivElement | null>(null);
  const blurRef = useRef<SVGFEGaussianBlurElement | null>(null);
  const gaugeRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let offset = 0;
    let lastY = window.scrollY;
    let smoothV = 0;
    let lastTime = performance.now();
    let raf = 0;

    const loop = (now: number) => {
      const dt = Math.min(48, Math.max(1, now - lastTime));
      lastTime = now;

      const curY = window.scrollY;
      const instV = ((curY - lastY) / dt) * 1000;
      lastY = curY;

      smoothV += (instV - smoothV) * 0.14;
      const mult = 1 + Math.min(11, Math.abs(smoothV) / 220);
      const dir = smoothV < -25 ? -1 : 1;

      const blurX = Math.min(11, Math.max(0, (mult - 1.25) * 1.15));
      if (blurRef.current) {
        blurRef.current.setAttribute('stdDeviation', `${blurX.toFixed(1)},0`);
      }
      if (gaugeRef.current) {
        gaugeRef.current.textContent = `${mult.toFixed(1)}x`;
      }

      offset = (offset - dir * 0.0085 * mult * dt) % 50;
      if (offset > 0) offset -= 50;

      if (trackRef.current) {
        const skew = Math.max(-8, Math.min(8, -smoothV / 320));
        trackRef.current.style.transform = `translate3d(${offset.toFixed(3)}%, 0, 0) skewX(${skew.toFixed(2)}deg)`;
      }

      raf = window.requestAnimationFrame(loop);
    };

    raf = window.requestAnimationFrame(loop);
    return () => window.cancelAnimationFrame(raf);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden border-y border-rule bg-paper py-5 select-none"
    >
      <svg className="visually-hidden">
        <filter id={filterId}>
          <feGaussianBlur ref={blurRef} in="SourceGraphic" stdDeviation="0,0" />
        </filter>
      </svg>

      <div className="container mb-2 flex items-center justify-between text-[12px] text-muted">
        <span>Scroll velocity optical ribbon</span>
        <span ref={gaugeRef} className="num text-accent">
          1.0x
        </span>
      </div>

      <div style={{ filter: `url(#${filterId})` }} className="overflow-hidden">
        <div
          ref={trackRef}
          className="flex w-max items-baseline whitespace-nowrap will-change-transform"
        >
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-baseline">
              {RIBBON_ITEMS.map((item, idx) => (
                <React.Fragment key={`${dup}-${item}`}>
                  <span
                    className={`px-5 font-display text-[32px] sm:text-[46px] leading-none tracking-tight ${
                      idx % 2 === 0 ? 'text-ink' : 'text-muted'
                    }`}
                  >
                    {item}
                  </span>
                  <span className="num text-[14px] text-accent">/</span>
                </React.Fragment>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
});
