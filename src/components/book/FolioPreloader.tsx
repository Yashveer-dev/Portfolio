import React, { useEffect, useState } from 'react';

const PRELOAD_ASSETS = [
  '/portrait-dark.webp',
  '/portrait-light.webp',
  '/captures/openelis.webp',
  '/captures/krishimitra.webp',
  '/captures/odin.webp',
  '/captures/finbert.webp',
];

/**
 * Authored 14-step editorial book-folio preloader curtain (Codrops / Minh Pham pattern):
 * - Preloads portrait & production plates while stepping 00 -> 100
 * - Lifts cleanly via GPU translate3d(0, -102%, 0) on expo-out curve
 * - Plays once per tab session; skipped immediately under prefers-reduced-motion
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

  useEffect(() => {
    if (done) {
      onComplete();
      return;
    }

    PRELOAD_ASSETS.forEach((src) => {
      const img = new Image();
      img.src = src;
    });

    const steps = [7, 16, 24, 35, 44, 56, 67, 76, 85, 92, 97, 100];
    let idx = 0;
    const timer = window.setInterval(() => {
      const next = steps[idx];
      if (next !== undefined) {
        setCount(next);
        idx += 1;
      } else {
        window.clearInterval(timer);
        setLifting(true);
        try {
          window.sessionStorage.setItem('yvs-folio-opened', '1');
        } catch {
          // ignore
        }
        window.setTimeout(() => {
          setDone(true);
          onComplete();
        }, 820);
      }
    }, 68);

    return () => window.clearInterval(timer);
  }, [done, onComplete]);

  if (done) return null;

  return (
    <div
      aria-hidden="true"
      className="preloader-curtain"
      style={{
        transform: lifting ? 'translate3d(0, -102%, 0)' : 'translate3d(0, 0, 0)',
      }}
    >
      <div className="container flex h-full flex-col justify-between py-10">
        <div className="flex items-baseline justify-between gap-4 border-b border-rule pb-4 text-[13.5px] text-muted">
          <span className="wordmark text-[18px] text-ink">Yashveer Shukla</span>
          <span>3rd-Year B.Tech CSE &middot; VIT-AP (&apos;28)</span>
        </div>

        <div className="my-auto py-8">
          <div className="preloader-figure num">
            {String(count).padStart(2, '0')}
          </div>
          <div className="mt-4 h-[2px] w-full max-w-[320px] bg-rule overflow-hidden">
            <div
              className="h-full bg-accent origin-left transition-transform duration-150"
              style={{ transform: `scaleX(${(count / 100).toFixed(2)})` }}
            />
          </div>
        </div>

        <div className="flex items-baseline justify-between gap-4 border-t border-rule pt-4 text-[13px] text-muted">
          <span>Open source, backend APIs &amp; applied ML projects</span>
          <span className="num text-ink-2">Portfolio</span>
        </div>
      </div>
    </div>
  );
};
