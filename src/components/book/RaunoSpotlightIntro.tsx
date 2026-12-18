import React, { useEffect, useRef } from 'react';

/**
 * Must-Have #1 (rauno.me — @bendoescareer):
 * Crisp one-sentence identity statement with an interactive spring-smoothed
 * circular blend-mode spotlight lens tracking the cursor at 60/120fps.
 */
export const RaunoSpotlightIntro: React.FC<{
  onJumpWorks: () => void;
}> = React.memo(({ onJumpWorks }) => {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const lensRef = useRef<HTMLDivElement | null>(null);
  const phys = useRef({
    tx: 120,
    ty: 54,
    x: 120,
    y: 54,
    scale: 0,
    tScale: 0,
    raf: 0,
  });

  useEffect(() => {
    return () => {
      if (phys.current.raf) window.cancelAnimationFrame(phys.current.raf);
    };
  }, []);

  const startLoop = () => {
    if (phys.current.raf) return;
    const tick = () => {
      const p = phys.current;
      p.x += (p.tx - p.x) * 0.22;
      p.y += (p.ty - p.y) * 0.22;
      p.scale += (p.tScale - p.scale) * 0.18;

      if (lensRef.current) {
        lensRef.current.style.transform = `translate3d(${(p.x - 64).toFixed(1)}px, ${(p.y - 64).toFixed(1)}px, 0) scale(${p.scale.toFixed(3)})`;
      }

      if (
        Math.abs(p.tx - p.x) > 0.2 ||
        Math.abs(p.ty - p.y) > 0.2 ||
        Math.abs(p.tScale - p.scale) > 0.01
      ) {
        p.raf = window.requestAnimationFrame(tick);
      } else {
        p.raf = 0;
      }
    };
    phys.current.raf = window.requestAnimationFrame(tick);
  };

  return (
    <div
      ref={stageRef}
      onPointerEnter={(e) => {
        if (
          e.pointerType !== 'mouse' ||
          window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ) {
          return;
        }
        const r = stageRef.current?.getBoundingClientRect();
        if (!r) return;
        phys.current.tx = e.clientX - r.left;
        phys.current.ty = e.clientY - r.top;
        phys.current.x = phys.current.tx;
        phys.current.y = phys.current.ty;
        phys.current.tScale = 1;
        startLoop();
      }}
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse') return;
        const r = stageRef.current?.getBoundingClientRect();
        if (!r) return;
        phys.current.tx = e.clientX - r.left;
        phys.current.ty = e.clientY - r.top;
        phys.current.tScale = 1;
        startLoop();
      }}
      onPointerLeave={() => {
        phys.current.tScale = 0;
        startLoop();
      }}
      className="rauno-intro-stage relative overflow-hidden border-l-2 border-accent pl-4 sm:pl-5 py-1.5"
    >
      <div
        ref={lensRef}
        aria-hidden="true"
        className="rauno-blend-lens pointer-events-none"
        style={{ transform: 'translate3d(0,0,0) scale(0)' }}
      />

      <h1 className="rauno-one-liner">
        <span className="text-ink">Yashveer Shukla</span>{' '}
        <span className="text-ink-2">
          is a backend &amp; systems engineering student at VIT-AP contributing to
        </span>{' '}
        <a
          href="https://github.com/DIGI-UW/OpenELIS-Global-2/pull/5553"
          target="_blank"
          rel="noreferrer"
          className="text-ink underline decoration-accent decoration-1 underline-offset-4 hover:text-accent"
        >
          OpenELIS
        </a>{' '}
        <span className="text-ink-2">&amp;</span>{' '}
        <a
          href="https://github.com/openmrs/openmrs-esm-form-engine-lib/pull/892"
          target="_blank"
          rel="noreferrer"
          className="text-ink underline decoration-accent decoration-1 underline-offset-4 hover:text-accent"
        >
          OpenMRS
        </a>{' '}
        <span className="text-ink-2">and shipping</span>{' '}
        <button
          type="button"
          onClick={onJumpWorks}
          className="inline border-0 bg-transparent p-0 font-inherit text-ink underline decoration-rule-2 decoration-1 underline-offset-4 cursor-pointer hover:text-accent"
        >
          tested cloud &amp; ML software
        </button>
        <span className="text-accent">.</span>
      </h1>
    </div>
  );
});
