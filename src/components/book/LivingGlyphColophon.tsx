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
    detail: 'CS Undergraduate at VIT-AP (2024 to 2028)',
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
    image: '/captures/openelis.webp',
    href: 'https://github.com/DIGI-UW/OpenELIS-Global-2/pull/5553',
  },
  {
    char: 'H',
    code: '04',
    title: 'Hindi & 11 Indic Voices',
    detail: 'KrishiMitra 12-language Kisan Sahayak + GPS locator',
    image: '/captures/krishimitra.webp',
    href: 'https://yashveer-dev.github.io/Krishimitra/',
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
    detail: 'Live 3D Risk Globe · FastAPI + FinBERT (S&P & CRISIL Phase II)',
    image: '/captures/finbert.webp',
    href: 'https://yashveer-dev.github.io/Financial-Risk-Engine/',
  },
  {
    char: 'E',
    code: '07',
    title: 'Edge ONNX Krishimitra',
    detail: '~21 ms CPU inference · 28 States · 74 Districts Live',
    image: '/captures/krishimitra.webp',
    href: 'https://yashveer-dev.github.io/Krishimitra/',
  },
  {
    char: 'R',
    code: '08',
    title: 'Real-Time AgriMonitor',
    detail: '1st Place Winner at V-TAPP 2026 (VIT-AP)',
    image: '/captures/agrimonitor.webp',
    href: 'https://github.com/Yashveer-dev/agrimonitor',
  },
];

/**
 * SECTION VI — CONTACT & PER-GLYPH PROJECT PORTAL MONOGRAM
 * Every letter Y-A-S-H-V-E-E-R opens its own authentic project plate.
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
        {/* Top Section Bar */}
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-backcover-rule pb-5 text-[13.5px] text-backcover-muted">
          <span>Section VII / VII: Contact &amp; direct links</span>
          <LiveClocks />
        </div>

        {/* Asymmetric Dispatch Spread */}
        <div data-reveal="true" className="grid grid-cols-1 lg:grid-cols-12 items-end justify-between gap-10">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="text-backcover-ink">
              Open to backend &amp; software engineering internships and open-source collaboration.
            </h2>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <MagneticAction
                onClick={onCopyEmail}
                className="backcover-cta-primary"
              >
                <span className="icon-swap-slot" aria-hidden="true">
                  <Copy
                    size={15}
                    strokeWidth={1.6}
                    className={`icon-swap-glyph ${
                      copiedEmail ? 'is-hidden' : 'is-visible'
                    }`}
                  />
                  <Check
                    size={15}
                    strokeWidth={1.8}
                    className={`icon-swap-glyph text-accent ${
                      copiedEmail ? 'is-visible' : 'is-hidden'
                    }`}
                  />
                </span>
                <span>{CONTACT_EMAIL}</span>
              </MagneticAction>

              <MagneticAction
                href="/resumes/02_Yashveer_Shukla_Backend_SWE.pdf"
                target="_blank"
                rel="noreferrer"
                className="backcover-cta-quiet"
              >
                <span>Backend SWE Resume PDF</span>
                <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
              </MagneticAction>

              <MagneticAction
                href="https://github.com/Yashveer-dev"
                target="_blank"
                rel="noreferrer"
                className="backcover-cta-quiet"
              >
                <span>GitHub (@Yashveer-dev)</span>
                <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
              </MagneticAction>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col lg:items-end justify-between gap-3 text-[14px]">
            <div className="flex flex-wrap lg:justify-end gap-x-5 gap-y-2 text-backcover-ink-2">
              <a
                href="https://yashveer-dev.github.io/Krishimitra/"
                target="_blank"
                rel="noreferrer"
                className="no-underline hover:text-backcover-ink"
              >
                Krishimitra Live
              </a>
              <a
                href="https://yashveer-dev.github.io/Financial-Risk-Engine/"
                target="_blank"
                rel="noreferrer"
                className="no-underline hover:text-backcover-ink"
              >
                Risk Engine Live
              </a>
              <a
                href="https://aero-pulse-one.vercel.app"
                target="_blank"
                rel="noreferrer"
                className="no-underline hover:text-backcover-ink"
              >
                AeroPulse Live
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
                href="https://github.com/DIGI-UW/OpenELIS-Global-2/pull/5553"
                target="_blank"
                rel="noreferrer"
                className="no-underline hover:text-backcover-ink"
              >
                OpenELIS PR #5553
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
              VIT-AP University (B.Tech CSE, 2024 to 2028) &nbsp;|&nbsp;{' '}
              <span className="num">{CONTACT_PHONE}</span>
            </div>
          </div>
        </div>

        {/* Interactive Per-Glyph Portal Readout Bar */}
        <div data-reveal="delay-1" className="space-y-4 pt-4">
          <div className="flex flex-wrap items-baseline justify-between gap-3 border-t border-backcover-rule pt-4 text-[13px]">
            {activePortal ? (
              <div
                key={activePortal.code}
                className="stage-readout-enter flex flex-wrap items-baseline gap-3"
              >
                <span className="num text-accent">[{activePortal.code}/08]</span>
                <span className="font-medium text-backcover-ink">
                  {activePortal.title}
                </span>
                <span className="text-backcover-muted">{activePortal.detail}</span>
              </div>
            ) : (
              <span className="text-backcover-muted">
                Hover across the letters below to preview each project
              </span>
            )}
            <span className="num text-[12px] text-backcover-muted">
              8 project portals
            </span>
          </div>

          {/* MONUMENTAL PER-GLYPH HOVER-TO-PHOTO WORDMARK (Y A S H V E E R) */}
          <div
            role="group"
            aria-label="Interactive YASHVEER project links"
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
                  onPointerEnter={() => activateGlyph(idx)}
                  onPointerLeave={() => releaseGlyph(idx)}
                  onFocus={() => activateGlyph(idx)}
                  onBlur={() => releaseGlyph(idx)}
                  className={`glyph-portal-cell ${isLit ? 'is-lit' : ''}`}
                >
                  <span className="num absolute left-2 top-1.5 z-10 hidden sm:inline text-[10.5px] text-backcover-muted">
                    {portal.code}
                  </span>
                  <span className="glyph-portal-letter">
                    {portal.char}
                  </span>
                  <span className="visually-hidden">
                    {`: ${portal.title}, ${portal.detail}`}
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
