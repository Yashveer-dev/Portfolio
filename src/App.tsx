import React, { useCallback, useEffect, useRef, useState } from 'react';
import { CHAMBERS, CONTACT_EMAIL } from './data/engineeringData';
import {
  MAX_CHAMBER_INDEX,
  ViewMode,
  attachSpatialScroll,
  jumpToChamber,
  spatialState,
  subscribeSpatialFrame,
} from './engine/spatialStore';
import { PointCloudTunnel } from './components/canvas/PointCloudTunnel';
import { SpatialHud } from './components/hud/SpatialHud';
import {
  Chamber01Identity,
  Chamber02Ventures,
  Chamber03Flagships,
  Chamber04Systems,
  Chamber05Compute,
  Chamber06Dispatch,
} from './components/chambers/Chambers';

function getInitialPreferredMode(): ViewMode {
  if (typeof window === 'undefined') return 'spatial';
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return 'flat';
  try {
    const saved = window.localStorage.getItem('yvs-view-mode');
    if (saved === 'flat' || saved === 'spatial') return saved;
  } catch {
    // ignore
  }
  return 'spatial';
}

function checkCompactViewport(): boolean {
  if (typeof window === 'undefined') return false;
  return window.innerWidth < 1024 || window.innerHeight < 680;
}

function copyTextWithFallback(text: string): void {
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(text).catch(() => {
      fallbackCopy(text);
    });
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
  const [preferredMode, setPreferredMode] = useState<ViewMode>(getInitialPreferredMode);
  const [isCompact, setIsCompact] = useState<boolean>(checkCompactViewport);
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);
  const [commandOpen, setCommandOpen] = useState<boolean>(false);

  const viewMode: ViewMode = isCompact ? 'flat' : preferredMode;
  const planeRefs = useRef<Array<HTMLDivElement | null>>([]);
  const visCacheRef = useRef<boolean[]>([true, false, false, false, false, false]);

  const handleToggleViewMode = useCallback((next: ViewMode) => {
    setPreferredMode(next);
    try {
      window.localStorage.setItem('yvs-view-mode', next);
    } catch {
      // ignore
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    const onResize = () => {
      setIsCompact(checkCompactViewport());
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const handleCopyEmail = useCallback(() => {
    copyTextWithFallback(CONTACT_EMAIL);
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2400);
  }, []);

  const handleSelectChamber = useCallback(
    (index: number) => {
      jumpToChamber(index, viewMode);
    },
    [viewMode]
  );

  const handleJumpChamber02 = useCallback(() => {
    jumpToChamber(1, viewMode);
  }, [viewMode]);

  useEffect(() => {
    const cleanup = attachSpatialScroll(viewMode === 'spatial');
    return cleanup;
  }, [viewMode]);

  /**
   * ZERO-REFLOW, ZERO-REACT-RENDER GPU Z-PROJECTION:
   * - Never toggles `display: none` (zero mid-scroll layout reflows!)
   * - Never toggles `will-change` or switches between `none` and `scale3d` (zero GPU texture upload hitches!)
   * - Never calls React `setState` from top to bottom of the page!
   * - Uses `visibility: hidden` + `opacity: 0` outside +-0.58 so offscreen planes skip GPU draw in 0.00ms.
   */
  useEffect(() => {
    if (viewMode !== 'spatial') return;

    // Force initial visibility sync on mount/mode-switch
    for (let i = 0; i <= MAX_CHAMBER_INDEX; i++) {
      const el = planeRefs.current[i];
      if (!el) continue;
      el.style.visibility = 'visible';
      visCacheRef.current[i] = true;
    }

    const applyFrame = (progress: number) => {
      const u = progress * MAX_CHAMBER_INDEX;

      for (let i = 0; i <= MAX_CHAMBER_INDEX; i++) {
        const el = planeRefs.current[i];
        if (!el) continue;

        const rawDelta = i - u;
        const absRaw = Math.abs(rawDelta);

        if (absRaw > 0.58) {
          if (visCacheRef.current[i]) {
            el.style.visibility = 'hidden';
            el.style.opacity = '0';
            el.style.pointerEvents = 'none';
            visCacheRef.current[i] = false;
          }
          continue;
        }

        if (!visCacheRef.current[i]) {
          el.style.visibility = 'visible';
          visCacheRef.current[i] = true;
        }

        const norm = absRaw / 0.58;
        const opacity = absRaw < 0.01 ? 1 : Math.max(0, 1 - Math.pow(norm, 1.85));

        let scale = 1;
        let yOffset = 0;
        if (rawDelta > 0) {
          scale = 1 - rawDelta * 0.2;
          yOffset = rawDelta * 20;
        } else if (rawDelta < 0) {
          const pass = -rawDelta;
          scale = 1 + pass * 0.12;
          yOffset = -pass * 14;
        }

        // Always keep 3D transform matrix resident so GPU texture never demotes/re-uploads
        el.style.transform = `translate3d(0px, ${yOffset.toFixed(1)}px, 0px) scale3d(${scale.toFixed(4)}, ${scale.toFixed(4)}, 1)`;
        el.style.opacity = opacity.toFixed(3);
        el.style.pointerEvents = absRaw < 0.28 ? 'auto' : 'none';
      }
    };

    applyFrame(spatialState.progress);
    return subscribeSpatialFrame(applyFrame);
  }, [viewMode]);

  return (
    <div className="min-h-[100dvh] bg-paper text-ink">
      <PointCloudTunnel active={viewMode === 'spatial'} />

      <SpatialHud
        viewMode={viewMode}
        isCompact={isCompact}
        onSelectChamber={handleSelectChamber}
        onToggleViewMode={handleToggleViewMode}
        copiedEmail={copiedEmail}
        onCopyEmail={handleCopyEmail}
        commandOpen={commandOpen}
        onSetCommandOpen={setCommandOpen}
      />

      {viewMode === 'spatial' ? (
        <>
          <div
            aria-hidden="true"
            style={{ height: '520dvh', width: '100%' }}
          />
          <main className="z-stage" aria-label="Spatial engineering monograph">
            {CHAMBERS.map((ch, idx) => (
              <section
                key={ch.code}
                id={ch.anchorId}
                aria-label={ch.shortTitle}
                className="z-chamber xl:pr-12"
              >
                <div
                  ref={(el) => {
                    planeRefs.current[idx] = el;
                  }}
                  className="z-plane"
                >
                  {idx === 0 && <Chamber01Identity onJumpNext={handleJumpChamber02} />}
                  {idx === 1 && <Chamber02Ventures />}
                  {idx === 2 && <Chamber03Flagships />}
                  {idx === 3 && <Chamber04Systems />}
                  {idx === 4 && <Chamber05Compute />}
                  {idx === 5 && (
                    <Chamber06Dispatch
                      copiedEmail={copiedEmail}
                      onCopyEmail={handleCopyEmail}
                    />
                  )}
                </div>
              </section>
            ))}
          </main>
        </>
      ) : (
        <main
          className="relative pt-[calc(var(--banner-height)+36px)] pb-24 space-y-28 md:space-y-36 xl:pr-12"
          style={{ zIndex: 'var(--z-base)' }}
        >
          <section id={CHAMBERS[0].anchorId} aria-label={CHAMBERS[0].shortTitle} className="scroll-mt-24">
            <Chamber01Identity onJumpNext={handleJumpChamber02} />
          </section>
          <section id={CHAMBERS[1].anchorId} aria-label={CHAMBERS[1].shortTitle} className="scroll-mt-24">
            <Chamber02Ventures />
          </section>
          <section id={CHAMBERS[2].anchorId} aria-label={CHAMBERS[2].shortTitle} className="scroll-mt-24">
            <Chamber03Flagships />
          </section>
          <section id={CHAMBERS[3].anchorId} aria-label={CHAMBERS[3].shortTitle} className="scroll-mt-24">
            <Chamber04Systems />
          </section>
          <section id={CHAMBERS[4].anchorId} aria-label={CHAMBERS[4].shortTitle} className="scroll-mt-24">
            <Chamber05Compute />
          </section>
          <section id={CHAMBERS[5].anchorId} aria-label={CHAMBERS[5].shortTitle} className="scroll-mt-24">
            <Chamber06Dispatch copiedEmail={copiedEmail} onCopyEmail={handleCopyEmail} />
          </section>
        </main>
      )}
    </div>
  );
}
