import React, { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Moon,
  Search,
  Sun,
} from 'lucide-react';
import {
  BOOK_CHAPTERS,
  CONTACT_EMAIL,
  RESUME_TRACKS,
  VERIFIED_CREDENTIALS,
} from './data/engineeringData';
import {
  MagneticAction,
  SilkDecodeHeading,
} from './components/magic/MagicPrimitives';
import { FolioPreloader } from './components/book/FolioPreloader';
import { BookSpineRail } from './components/book/BookSpineRail';
import { InteractiveFieldCanvas } from './components/book/InteractiveFieldCanvas';
import { VelocityRibbon } from './components/book/VelocityRibbon';
import { ScrollThesis } from './components/book/ScrollThesis';
import { SelectedWorksChapter } from './components/book/SelectedWorksChapter';
import { InteractiveAppendix } from './components/book/InteractiveAppendix';
import { LivingGlyphColophon } from './components/book/LivingGlyphColophon';
import { CommandPalette } from './components/hud/CommandPalette';

type ThemeMode = 'obsidian' | 'paper';

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'obsidian';
  try {
    const saved = window.localStorage.getItem('yvs-theme-mode');
    if (saved === 'obsidian' || saved === 'paper') return saved;
  } catch {
    // ignore
  }
  return 'obsidian';
}

function copyTextWithFallback(text: string): void {
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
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
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [folioReady, setFolioReady] = useState<boolean>(false);
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);
  const [commandOpen, setCommandOpen] = useState<boolean>(false);
  const lenisRef = useRef<Lenis | null>(null);
  const portraitImgRef = useRef<HTMLImageElement | null>(null);
  const portraitFrameRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    document.documentElement.classList.add('js');
    document.documentElement.setAttribute('data-theme', theme);
    try {
      window.localStorage.setItem('yvs-theme-mode', theme);
    } catch {
      // ignore
    }
  }, [theme]);

  /* Weighted hardcover book-page scroll inertia via Lenis */
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis({
      lerp: 0.095,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = window.requestAnimationFrame(loop);
    };
    raf = window.requestAnimationFrame(loop);

    return () => {
      window.cancelAnimationFrame(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  /* Subtle GPU frontispiece portrait parallax */
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(() => {
        raf = 0;
        const sy = window.scrollY;
        if (portraitImgRef.current && sy < window.innerHeight * 1.2) {
          const shift = Math.min(26, sy * 0.05);
          portraitImgRef.current.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0) scale(1.04)`;
        }
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleCopyEmail = useCallback(() => {
    copyTextWithFallback(CONTACT_EMAIL);
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2400);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((t) => (t === 'obsidian' ? 'paper' : 'obsidian'));
  }, []);

  const jumpToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -54, duration: 1.05 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const portraitSrc =
    theme === 'paper' ? '/portrait-light.webp' : '/portrait-dark.webp';

  return (
    <div className="monograph-paper-grain min-h-screen bg-paper text-ink">
      {/* =====================================================================
       * 0. OPENING FOLIO PRELOADER CURTAIN (00 -> 100)
       * ===================================================================== */}
      <FolioPreloader onComplete={() => setFolioReady(true)} />

      {/* =====================================================================
       * RIGHT-EDGE ROMAN CHAPTER SPINE MINIMAP
       * ===================================================================== */}
      <BookSpineRail onJump={jumpToSection} />

      {/* =====================================================================
       * SEGMENTED ARCHITECTURAL FOLIO MASTHEAD (ZERO GENERIC SAAS PILLS)
       * ===================================================================== */}
      <header className="site-mast">
        <div className="container flex h-full items-stretch justify-between">
          <div className="flex items-center gap-3 pr-4 border-r border-rule">
            <a
              href="#cover"
              onClick={(e) => {
                e.preventDefault();
                jumpToSection('cover');
              }}
              className="wordmark whitespace-nowrap text-[17px] sm:text-[18.5px] text-ink no-underline"
            >
              Yashveer Shukla
            </a>
            <span className="num hidden sm:inline text-[11.5px] text-accent">
              Vol. 26
            </span>
          </div>

          <nav
            aria-label="Monograph folios"
            className="hidden lg:flex items-stretch divide-x divide-rule border-r border-rule text-[13px] text-ink-2"
          >
            {BOOK_CHAPTERS.slice(1).map((ch) => (
              <button
                key={ch.id}
                type="button"
                onClick={() => jumpToSection(ch.id)}
                className="mast-cell-link"
              >
                <span className="num text-[11px] text-accent">{ch.roman}</span>
                <span>{ch.label}</span>
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-1.5 pl-3">
            <button
              type="button"
              onClick={() => setCommandOpen(true)}
              aria-label="Open monograph index"
              className="folio-tab"
            >
              <Search size={13} strokeWidth={1.6} aria-hidden="true" />
              <span className="hidden sm:inline">Index</span>
              <span className="num hidden md:inline text-[11px] text-muted">
                Ctrl+K
              </span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                theme === 'obsidian'
                  ? 'Switch to limestone paper edition'
                  : 'Switch to obsidian night edition'
              }
              className="folio-tab"
            >
              {theme === 'obsidian' ? (
                <Sun size={13} strokeWidth={1.6} aria-hidden="true" />
              ) : (
                <Moon size={13} strokeWidth={1.6} aria-hidden="true" />
              )}
              <span className="hidden sm:inline">
                {theme === 'obsidian' ? 'Paper' : 'Night'}
              </span>
            </button>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="folio-tab !border-rule-2 !text-ink"
            >
              {copiedEmail ? (
                <Check
                  size={13}
                  strokeWidth={1.7}
                  className="text-accent"
                  aria-hidden="true"
                />
              ) : (
                <Copy size={13} strokeWidth={1.5} aria-hidden="true" />
              )}
              <span>{copiedEmail ? 'Copied' : 'Email'}</span>
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* ===================================================================
         * FOLIO I — HARDCOVER FRONTISPIECE (VERSO PORTRAIT) & TITLE PAGE (RECTO)
         * OVER LIVE 60FPS ELECTROMAGNETIC ISOLINE DRAFTING FIELD
         * =================================================================== */}
        <section id="cover" className="cover-stage book-sheet relative overflow-hidden">
          <InteractiveFieldCanvas theme={theme} />

          <div className="container relative z-10 flex flex-col justify-between gap-8 py-4">
            {/* Top Architectural Specification Strip */}
            <div className="folio-running-head">
              <span className="num text-[12px] text-accent">
                Folio I / VI: Frontispiece &amp; Title Page
              </span>
              <div className="hidden md:flex items-center gap-6 text-[12.5px] text-muted">
                <span>B.Tech CSE @ VIT-AP (&apos;28)</span>
                <span className="num text-ink-2">Java 21 · Spring · Python · TypeScript</span>
              </div>
            </div>

            {/* Open-Book Frontispiece Spread: Verso Portrait | Central Binding Spine | Recto Title & TOC */}
            <div className="book-spread-grid items-center">
              {/* VERSO PAGE (LEFT 38%): Archival Passe-Partout Portrait Plate */}
              <div className="book-verso order-2 lg:order-1 space-y-5">
                <div
                  ref={portraitFrameRef}
                  className="passe-partout-mat plate-3d-stage mx-auto max-w-[390px] lg:max-w-none"
                  onPointerMove={(e) => {
                    if (
                      e.pointerType !== 'mouse' ||
                      window.matchMedia('(prefers-reduced-motion: reduce)').matches
                    ) {
                      return;
                    }
                    const el = portraitFrameRef.current;
                    if (!el) return;
                    const r = el.getBoundingClientRect();
                    const nx = (e.clientX - r.left) / r.width - 0.5;
                    const ny = (e.clientY - r.top) / r.height - 0.5;
                    el.style.transform = `perspective(1100px) rotateY(${(nx * 5).toFixed(2)}deg) rotateX(${(-ny * 4).toFixed(2)}deg)`;
                  }}
                  onPointerLeave={() => {
                    if (portraitFrameRef.current) {
                      portraitFrameRef.current.style.transform =
                        'perspective(1100px) rotateY(0deg) rotateX(0deg)';
                    }
                  }}
                >
                  <span aria-hidden="true" className="crop-mark crop-tl" />
                  <span aria-hidden="true" className="crop-mark crop-tr" />
                  <span aria-hidden="true" className="crop-mark crop-bl" />
                  <span aria-hidden="true" className="crop-mark crop-br" />

                  <div className="mb-2.5 flex items-baseline justify-between text-[11.5px] text-muted">
                    <span className="num text-accent">Plate 00</span>
                    <span>Author frontispiece</span>
                  </div>

                  <div className="portrait-plate aspect-[4/4.3]">
                    <img
                      ref={portraitImgRef}
                      src={portraitSrc}
                      alt="Studio portrait of Yashveer Shukla, Founder at ODIN Systems and VISION Studios"
                      width={722}
                      height={722}
                      className="portrait-img"
                    />
                  </div>

                  <div className="mt-3 flex items-baseline justify-between gap-2 text-[12.5px]">
                    <span className="font-medium text-ink">Yashveer Shukla</span>
                    <span className="num text-muted">VIT CS (2024 to 2028)</span>
                  </div>
                </div>

                {/* Engraved Verso Colophon Stamp */}
                <div className="grid grid-cols-2 gap-3 border-t border-rule pt-4 text-[12.5px]">
                  <div className="border-l border-accent pl-3">
                    <div className="text-muted">OpenELIS Global</div>
                    <div className="num text-[15px] text-ink">Java 21 / Spring</div>
                  </div>
                  <div className="border-l border-rule-2 pl-3">
                    <div className="text-muted">S&amp;P / CRISIL &apos;26</div>
                    <div className="num text-[15px] text-ink">Phase II Finalist</div>
                  </div>
                </div>
              </div>

              {/* RECTO PAGE (RIGHT 62%): Monumental Monograph Title & Interactive Book TOC */}
              <div className="book-recto order-1 lg:order-2 space-y-7">
                <div className="space-y-5">
                  <SilkDecodeHeading
                    key={folioReady ? 'ready' : 'init'}
                    text="Clean backend code, tested end to end."
                  />

                  <p className="lead">
                    Computer Science undergraduate at VIT-AP (&apos;28) building backend services, REST APIs, and applied ML pipelines in Java 21, Spring, Python, TypeScript, and PostgreSQL. Open-source contributor to OpenELIS Global.
                  </p>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <MagneticAction
                      onClick={() => jumpToSection('works')}
                      className="btn-primary"
                    >
                      <span>Turn to exhibition plates</span>
                      <ArrowDown size={15} strokeWidth={1.6} aria-hidden="true" />
                    </MagneticAction>

                    <MagneticAction
                      onClick={() => jumpToSection('record')}
                      className="btn-quiet"
                    >
                      <FileText size={15} strokeWidth={1.5} aria-hidden="true" />
                      <span>Open 1-page CVs</span>
                    </MagneticAction>
                  </div>
                </div>

                {/* Interactive Monograph Table of Contents with Dotted Book Leaders */}
                <div className="space-y-2 border-t border-rule pt-5">
                  <div className="flex items-baseline justify-between text-[12px] text-muted">
                    <span>Table of contents</span>
                    <span className="num">Six folios</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-1">
                    {BOOK_CHAPTERS.map((ch, idx) => (
                      <button
                        key={ch.id}
                        type="button"
                        onClick={() => jumpToSection(ch.id)}
                        className="toc-jump-row group"
                      >
                        <span className="num text-[12px] text-accent w-6 text-left shrink-0">
                          {ch.roman}
                        </span>
                        <span className="text-[13.5px] text-ink-2 group-hover:text-ink truncate">
                          {ch.label}
                        </span>
                        <span aria-hidden="true" className="toc-leader" />
                        <span className="num text-[12px] text-muted shrink-0">
                          p.0{idx + 1}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
         * SCROLL-VELOCITY OPTICAL MOTION-BLUR TYPOGRAPHY RIBBON
         * =================================================================== */}
        <VelocityRibbon />

        {/* ===================================================================
         * FOLIO II — VERSO HOROLOGICAL ASTROLABE + RECTO WORD-SCRUBBED THESIS
         * =================================================================== */}
        <ScrollThesis theme={theme} />

        {/* ===================================================================
         * FOLIO III — OPEN-BOOK EXHIBITION CATALOGUE & 3D ART PLATE STAGE
         * =================================================================== */}
        <SelectedWorksChapter />

        {/* ===================================================================
         * FOLIO IV — OPEN-BOOK INTERACTIVE PROOF APPENDIX
         * =================================================================== */}
        <InteractiveAppendix />

        {/* ===================================================================
         * FOLIO V — OPEN-BOOK ARCHIVAL LEDGER & PULL-OUT RESUME INSERTS
         * =================================================================== */}
        <section id="record" className="section-band book-sheet">
          <div className="container space-y-10">
            <div className="folio-running-head">
              <span className="num text-[12px] text-accent">Folio V / VI</span>
              <a
                href="/Yashveer_Shukla_Resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="folio-tab no-underline !text-ink !border-rule-2"
              >
                <FileText size={13} strokeWidth={1.6} aria-hidden="true" />
                <span>Download primary CV</span>
              </a>
            </div>

            <div className="book-spread-grid items-start">
              {/* VERSO PAGE: Chronological Honors & Venture Ledger */}
              <div className="book-verso space-y-6">
                <div className="space-y-2">
                  <div className="num text-[12px] text-muted">
                    Chronological ledger (2024 to 2026)
                  </div>
                  <h2>Verified competitive record.</h2>
                </div>

                <div className="divide-y divide-rule border-y border-rule">
                  {VERIFIED_CREDENTIALS.map((cred) => (
                    <div key={cred.title} className="py-4 space-y-1.5">
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="num text-[12px] text-accent shrink-0">
                          {cred.year}
                        </span>
                        <span className="h-[1px] flex-1 bg-rule" aria-hidden="true" />
                      </div>
                      <div className="text-[14.5px] font-medium text-ink">
                        {cred.title}
                      </div>
                      <p className="text-[13.5px] text-ink-2">{cred.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* RECTO PAGE: Five Pull-Out Discipline Resume Inserts */}
              <div className="book-recto space-y-6">
                <div className="space-y-2">
                  <div className="num text-[12px] text-muted">
                    Archival inserts 01 to 05
                  </div>
                  <h2>One-page resumes by engineering track.</h2>
                </div>

                <div className="divide-y divide-rule border-y border-rule">
                  {RESUME_TRACKS.map((track) => (
                    <a
                      key={track.code}
                      href={track.href}
                      target="_blank"
                      rel="noreferrer"
                      className="resume-insert-row group"
                    >
                      <div className="flex items-baseline gap-3 w-full">
                        <span className="num text-[12.5px] text-accent shrink-0">
                          Insert {track.code}
                        </span>
                        <span className="font-display text-[21px] sm:text-[24px] leading-tight text-ink group-hover:text-accent">
                          {track.title}
                        </span>
                        <span aria-hidden="true" className="toc-leader" />
                        <span className="inline-flex items-center gap-1 num text-[12px] text-ink-2 group-hover:text-ink shrink-0">
                          <span>PDF</span>
                          <ArrowUpRight size={13} strokeWidth={1.6} aria-hidden="true" />
                        </span>
                      </div>
                      <p className="text-[13.5px] text-muted sm:pl-[4.5rem]">
                        {track.focus}
                      </p>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* =====================================================================
       * FOLIO VI — THE BACK COVER: PER-GLYPH LIVING PROJECT PORTAL MONOGRAM
       * ===================================================================== */}
      <LivingGlyphColophon
        copiedEmail={copiedEmail}
        onCopyEmail={handleCopyEmail}
      />

      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        onCopyEmail={handleCopyEmail}
        onJumpSection={jumpToSection}
      />
    </div>
  );
}
