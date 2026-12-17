import React, { useEffect, useRef } from 'react';

const RIBBON_ITEMS = [
  'Java 21 & Spring MVC',
  'JUnit & MockMvc Testing',
  'Python & FastAPI Services',
  'PostgreSQL & Prisma ORM',
  'Local ONNX Runtime',
  'TypeScript & Next.js',
];

/**
 * GPU-composited kinetic typography ribbon.
 * Uses pure translate3d transforms (zero SVG Gaussian blur CPU rasterization)
 * and pauses completely via IntersectionObserver + visibilitychange when offscreen.
 */
export const VelocityRibbon: React.FC = React.memo(() => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const gaugeRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const container = containerRef.current;
    if (!container) return;

    let offset = 0;
    let lastY = window.scrollY;
    let smoothV = 0;
    let lastTime = performance.now();
    let raf = 0;
    let visible = false;

    const loop = (now: number) => {
      if (!visible || document.hidden) {
        raf = 0;
        return;
      }
      const dt = Math.min(48, Math.max(1, now - lastTime));
      lastTime = now;

      const curY = window.scrollY;
      const instV = ((curY - lastY) / dt) * 1000;
      lastY = curY;

      smoothV += (instV - smoothV) * 0.14;
      const mult = 1 + Math.min(8, Math.abs(smoothV) / 260);
      const dir = smoothV < -25 ? -1 : 1;

      if (gaugeRef.current) {
        gaugeRef.current.textContent = `${mult.toFixed(1)}x`;
      }

      offset = (offset - dir * 0.0075 * mult * dt) % 50;
      if (offset > 0) offset -= 50;

      if (trackRef.current) {
        trackRef.current.style.transform = `translate3d(${offset.toFixed(3)}%, 0, 0)`;
      }

      raf = window.requestAnimationFrame(loop);
    };

    const start = () => {
      if (!raf && visible && !document.hidden) {
        lastTime = performance.now();
        lastY = window.scrollY;
        raf = window.requestAnimationFrame(loop);
      }
    };

    const stop = () => {
      if (raf) {
        window.cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        visible = Boolean(entries[0]?.isIntersecting);
        if (visible) start();
        else stop();
      },
      { threshold: 0 }
    );
    io.observe(container);

    const onVis = () => {
      if (document.hidden) stop();
      else start();
    };
    document.addEventListener('visibilitychange', onVis);

    return () => {
      io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      stop();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="relative overflow-hidden border-y border-rule bg-paper py-5 select-none"
    >
      <div className="container mb-2 flex items-center justify-between text-[12px] text-muted">
        <span>Core engineering stack</span>
        <span ref={gaugeRef} className="num text-accent">
          1.0x
        </span>
      </div>

      <div className="overflow-hidden py-1.5">
        <div
          ref={trackRef}
          className="flex w-max items-baseline whitespace-nowrap will-change-transform"
        >
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-baseline">
              {RIBBON_ITEMS.map((item, idx) => (
                <React.Fragment key={`${dup}-${item}`}>
                  <span
                    className={`px-5 font-display text-[32px] sm:text-[46px] leading-[1.24] tracking-tight ${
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
