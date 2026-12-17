import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
} from '../../data/engineeringData';
import { LiveClocks, MagneticAction } from '../magic/MagicPrimitives';

interface GlyphPortal {
  char: string;
  code: string;
  title: string;
  detail: string;
  image: string;
  href: string;
}

const GLYPH_PORTALS: GlyphPortal[] = [
  {
    char: 'Y',
    code: '01',
    title: 'Yashveer Shukla',
    detail: 'CS Undergraduate at VIT-AP (2024 – 2028)',
    image: '/portrait-dark.webp',
    href: 'https://www.linkedin.com/in/yashveer-dev/',
  },
  {
    char: 'A',
    code: '02',
    title: 'AeroPulse Dashboard',
    detail: 'Open-Meteo air quality & Three.js dispersion globe',
    image: '/captures/aeropulse.webp',
    href: 'https://aero-pulse-one.vercel.app',
  },
  {
    char: 'S',
    code: '03',
    title: 'Spring MVC & Java 21',
    detail: 'OpenELIS Global contributor (Issue #5552, PR #5553)',
    image: '/captures/college.webp',
    href: 'https://github.com/DIGI-UW/OpenELIS-Global-2/pull/5553',
  },
  {
    char: 'H',
    code: '04',
    title: 'HIP & CUDA Study',
    detail: 'AMD Certified ROCm Associate & C++20 practice kernels',
    image: '/captures/aeropulse.webp',
    href: 'https://github.com/Yashveer-dev',
  },
  {
    char: 'V',
    code: '05',
    title: 'Validated Webhooks',
    detail: 'ODIN Systems HMAC-SHA256 & 30-min TTL cached APIs',
    image: '/captures/odin.webp',
    href: 'https://odinsystems.in',
  },
  {
    char: 'E',
    code: '06',
    title: 'Event & News NLP',
    detail: 'FastAPI + FinBERT (S&P Global & CRISIL 2026 Phase II)',
    image: '/captures/college.webp',
    href: 'https://github.com/Yashveer-dev/Financial-Risk-Engine',
  },
  {
    char: 'E',
    code: '07',
    title: 'Edge ONNX Krishimitra',
    detail: '<2.0s local CPU inference across 38 plant disease classes',
    image: '/captures/college.webp',
    href: 'https://github.com/Yashveer-dev/Krishimitra',
  },
  {
    char: 'R',
    code: '08',
    title: 'Real-Time AgriMonitor',
    detail: '1st Place Winner at V-TAPP 2026 (VIT-AP)',
    image: '/captures/odin.webp',
    href: 'https://github.com/Yashveer-dev/agrimonitor',
  },
];

/**
 * CHAPTER VI — THE BACK COVER: PER-GLYPH LIVING PORTAL WORDMARK
 * Inspired by @kopp / agencyhabitat.com Awwwards SOTD:
 * - Always renders in rich darkroom obsidian velvet (like the cloth back cover of a hardcover book)
 * - Sweeping the cursor across Y-A-S-H-V-E-E-R transforms each monumental letter into a living
 *   photographic window of Yashveer's work with trailing 520ms decay and a live telemetry readout!
 * - Zero clipped/chopped baselines, zero muddy blur smudges.
 */
export const LivingGlyphColophon: React.FC<{
  copiedEmail: boolean;
  onCopyEmail: () => void;
}> = ({ copiedEmail, onCopyEmail }) => {
  const [litIndices, setLitIndices] = useState<Record<number, boolean>>({
    0: true,
    2: true,
  });
  const [activePortal, setActivePortal] = useState<GlyphPortal | null>(
    GLYPH_PORTALS[2]
  );
  const hasInteractedRef = useRef<boolean>(false);
  const timersRef = useRef<Record<number, number>>({});

  useEffect(() => {
    return () => {
      Object.values(timersRef.current).forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const activateGlyph = (idx: number) => {
    if (timersRef.current[idx]) {
      window.clearTimeout(timersRef.current[idx]);
    }
    setActivePortal(GLYPH_PORTALS[idx]);
    if (!hasInteractedRef.current) {
      hasInteractedRef.current = true;
      setLitIndices({ [idx]: true });
      return;
    }
    setLitIndices((prev) => ({ ...prev, [idx]: true }));
  };

  const releaseGlyph = (idx: number) => {
    timersRef.current[idx] = window.setTimeout(() => {
      setLitIndices((prev) => {
        const next = { ...prev };
        delete next[idx];
        return next;
      });
    }, 520);
  };

  return (
    <footer id="colophon" className="backcover-colophon">
      <div className="container space-y-12">
        {/* Top Folio Bar */}
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-backcover-rule pb-5 text-[13.5px] text-backcover-muted">
          <span>Chapter VI, Back cover and direct dispatch</span>
          <LiveClocks />
        </div>

        {/* Asymmetric Dispatch Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-end justify-between gap-10">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="text-backcover-ink">
              Open to backend &amp; software engineering internships and open-source collaboration.
            </h2>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <MagneticAction
                onClick={onCopyEmail}
                className="backcover-cta-primary"
              >
                {copiedEmail ? (
                  <Check size={15} strokeWidth={1.8} aria-hidden="true" />
                ) : (
                  <Copy size={15} strokeWidth={1.6} aria-hidden="true" />
                )}
                <span>
                  {copiedEmail ? 'Copied to clipboard' : CONTACT_EMAIL}
                </span>
              </MagneticAction>

              <MagneticAction
                href="https://github.com/Yashveer-dev"
                className="backcover-cta-quiet"
              >
                <span>GitHub (@Yashveer-dev)</span>
                <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
              </MagneticAction>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col lg:items-end justify-between gap-3 text-[14px]">
            <div className="flex flex-wrap lg:justify-end gap-x-6 gap-y-2 text-backcover-ink-2">
              <a
                href="https://github.com/DIGI-UW/OpenELIS-Global-2/pull/5553"
                target="_blank"
                rel="noreferrer"
                className="no-underline hover:text-backcover-ink"
              >
                OpenELIS PR #5553
              </a>
              <a
                href="https://odinsystems.in"
                target="_blank"
                rel="noreferrer"
                className="no-underline hover:text-backcover-ink"
              >
                odinsystems.in
              </a>
              <a
                href="https://github.com/Yashveer-dev"
                target="_blank"
                rel="noreferrer"
                className="no-underline hover:text-backcover-ink"
              >
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/yashveer-dev/"
                target="_blank"
                rel="noreferrer"
                className="no-underline hover:text-backcover-ink"
              >
                LinkedIn
              </a>
              <a
                href="/llms.txt"
                target="_blank"
                rel="noreferrer"
                className="num text-[13px] no-underline hover:text-backcover-ink"
              >
                /llms.txt
              </a>
            </div>
            <div className="text-[13px] text-backcover-muted">
              Vellore Institute of Technology (CS, 2024 to 2028) &nbsp;|&nbsp;{' '}
              <span className="num">{CONTACT_PHONE}</span>
            </div>
          </div>
        </div>

        {/* Interactive Per-Glyph Portal Readout Bar */}
        <div className="space-y-4 pt-4">
          <div className="flex flex-wrap items-baseline justify-between gap-3 border-t border-backcover-rule pt-4 text-[13px]">
            {activePortal ? (
              <div className="flex flex-wrap items-baseline gap-3">
                <span className="num text-accent">[{activePortal.code}/08]</span>
                <span className="font-medium text-backcover-ink">
                  {activePortal.title}
                </span>
                <span className="text-backcover-muted">{activePortal.detail}</span>
              </div>
            ) : (
              <span className="text-backcover-muted">
                Sweep across the monogram below to open each project portal
              </span>
            )}
            <span className="num text-[12px] text-backcover-muted">
              8 interactive glyph portals
            </span>
          </div>

          {/* MONUMENTAL PER-GLYPH HOVER-TO-PHOTO WORDMARK (Y A S H V E E R) */}
          <div
            role="group"
            aria-label="Interactive YASHVEER project portal monogram"
            className="grid grid-cols-8 gap-1.5 sm:gap-3 pt-1"
          >
            {GLYPH_PORTALS.map((portal, idx) => {
              const isLit = !!litIndices[idx];
              return (
                <a
                  key={`${portal.char}-${idx}`}
                  href={portal.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${portal.title}: ${portal.detail}`}
                  onPointerEnter={() => activateGlyph(idx)}
                  onPointerLeave={() => releaseGlyph(idx)}
                  onFocus={() => activateGlyph(idx)}
                  onBlur={() => releaseGlyph(idx)}
                  className={`glyph-portal-cell ${isLit ? 'is-lit' : ''}`}
                >
                  <span
                    aria-hidden="true"
                    className="num absolute left-2 top-1.5 z-10 hidden sm:inline text-[10.5px] text-backcover-muted"
                  >
                    {portal.code}
                  </span>
                  <span aria-hidden="true" className="glyph-portal-letter">
                    {portal.char}
                  </span>

                  <span aria-hidden="true" className="glyph-portal-window">
                    <img
                      src={portal.image}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
};
