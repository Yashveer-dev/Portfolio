import React, { useCallback, useEffect, useState } from 'react';
import { InteractiveMatrixPortrait } from './InteractiveMatrixPortrait';

const PRELOAD_ASSETS = [
  '/portrait-dark.webp',
  '/portrait-light.webp',
  '/captures/openelis.webp',
  '/captures/krishimitra.webp',
  '/captures/kohra.webp',
  '/captures/odin.webp',
  '/captures/finbert.webp',
];

/**
 * Opening Portrait Gate ("Only You" — @bendoescareer `> click to enter` ASCII portrait):
 * Renders Yashveer's live cursor-reactive ASCII matrix portrait while preloading plates.
 * Visitors can click `> click to enter` immediately at any point, or let it auto-lift smoothly.
 */
export const FolioPreloader: React.FC<{ onComplete: () => void }> = ({
  onComplete,
}) => {
  const [count, setCount] = useState<number>(0);
  const [lifting, setLifting] = useState<boolean>(false);
  const [done, setDone] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true;
    try {
      return window.sessionStorage.getItem('yvs-folio-opened') === '1';
    } catch {
      return false;
    }
  });

  const dismissGate = useCallback(() => {
    setLifting((prev) => {
      if (prev) return prev;
      try {
        window.sessionStorage.setItem('yvs-folio-opened', '1');
      } catch {
        // ignore
      }
      window.setTimeout(() => {
        setDone(true);
        onComplete();
      }, 760);
      return true;
    });
  }, [onComplete]);

  useEffect(() => {
    if (done) {
      onComplete();
      return;
    }

    PRELOAD_ASSETS.forEach((src) => {
      const img = new Image();
      img.src = src;
    });

    const steps = [12, 26, 39, 54, 68, 81, 93, 100];
    let idx = 0;
    const timer = window.setInterval(() => {
      const next = steps[idx];
      if (next !== undefined) {
        setCount(next);
        idx += 1;
      } else {
        window.clearInterval(timer);
      }
    }, 150);

    const autoOpen = window.setTimeout(() => {
      dismissGate();
    }, 2400);

    return () => {
      window.clearInterval(timer);
      window.clearTimeout(autoOpen);
    };
  }, [done, onComplete, dismissGate]);

  if (done) return null;

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label="Enter Yashveer Shukla portfolio"
      onClick={dismissGate}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') dismissGate();
      }}
      className="preloader-curtain cursor-pointer"
      style={{
        transform: lifting ? 'translate3d(0, -102%, 0)' : 'translate3d(0, 0, 0)',
      }}
    >
      <div className="container flex h-full flex-col justify-between py-8 sm:py-10">
        <div className="flex items-baseline justify-between gap-4 border-b border-rule pb-4 text-[13.5px] text-muted">
          <span className="wordmark text-[18px] text-ink">Yashveer Shukla</span>
          <span className="num text-[12px] text-accent">
            {String(count).padStart(2, '0')}%
          </span>
        </div>

        <div className="my-auto mx-auto flex flex-col items-center gap-5 py-4">
          <div className="h-[270px] w-[252px] sm:h-[320px] sm:w-[298px] border border-rule-2 bg-paper p-2">
            <InteractiveMatrixPortrait
              src="/portrait-dark.webp"
              theme="obsidian"
              cols={48}
            />
          </div>
          <div className="num text-[13px] tracking-wider text-accent">
            &gt; click to enter
          </div>
        </div>

        <div className="flex items-baseline justify-between gap-4 border-t border-rule pt-4 text-[12.5px] text-muted">
          <span>OpenELIS &middot; OpenMRS &middot; AWS Systems &amp; ML</span>
          <span className="num text-ink-2">VIT-AP CSE &apos;28</span>
        </div>
      </div>
    </div>
  );
};
