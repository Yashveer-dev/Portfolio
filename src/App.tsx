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
  CONTACT_EMAIL,
  CONTACT_PHONE,
  RESUME_TRACKS,
  STUDIO_EMAIL,
  VERIFIED_CREDENTIALS,
} from './data/engineeringData';
import {
  LiveClocks,
  MagneticAction,
  SilkDecodeHeading,
} from './components/magic/MagicPrimitives';
import { FolioPreloader } from './components/book/FolioPreloader';
import { BookSpineRail } from './components/book/BookSpineRail';
import { ScrollThesis } from './components/book/ScrollThesis';
import { SelectedWorksChapter } from './components/book/SelectedWorksChapter';
import { InteractiveAppendix } from './components/book/InteractiveAppendix';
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
  const colophonCardRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    document.documentElement.classList.add('js');
    document.documentElement.setAttribute('data-theme', theme);
    try {
      window.localStorage.setItem('yvs-theme-mode', theme);
    } catch {
      // ignore
    }
  }, [theme]);

  /* Weighted book-page scroll inertia via Lenis */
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

  /* Subtle GPU cover portrait parallax & colophon scale-back curtain */
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(() => {
        raf = 0;
        const sy = window.scrollY;
        if (portraitImgRef.current && sy < window.innerHeight * 1.2) {
          const shift = Math.min(28, sy * 0.055);
          portraitImgRef.current.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0) scale(1.04)`;
        }
        if (colophonCardRef.current) {
          const rect = colophonCardRef.current.getBoundingClientRect();
          const progress = Math.min(
            1,
            Math.max(0, (window.innerHeight - rect.top) / window.innerHeight)
          );
          const sc = 0.965 + progress * 0.035;
          colophonCardRef.current.style.transform = `scale3d(${sc.toFixed(4)}, ${sc.toFixed(4)}, 1)`;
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
      lenisRef.current.scrollTo(el, { offset: -64, duration: 1.05 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const portraitSrc =
    theme === 'paper' ? '/portrait-light.webp' : '/portrait-dark.webp';

  return (
    <div className="min-h-screen bg-paper text-ink">
      {/* =====================================================================
       * 0. OPENING FOLIO PRELOADER CURTAIN (00 -> 100)
       * ===================================================================== */}
      <FolioPreloader onComplete={() => setFolioReady(true)} />

      {/* =====================================================================
       * RIGHT-EDGE ROMAN CHAPTER SPINE MINIMAP
       * ===================================================================== */}
      <BookSpineRail onJump={jumpToSection} />

      {/* =====================================================================
       * STICKY MONOGRAPH FOLIO MAST
       * ===================================================================== */}
      <header className="site-mast">
        <div className="container flex h-full items-center justify-between gap-4">
          <a
            href="#cover"
            onClick={(e) => {
              e.preventDefault();
              jumpToSection('cover');
            }}
            className="wordmark whitespace-nowrap text-[17px] sm:text-[19px] text-ink no-underline"
          >
            Yashveer Shukla
          </a>

          <nav
            aria-label="Monograph chapters"
            className="hidden lg:flex items-center gap-7 text-[14px] text-ink-2"
          >
            <button
              type="button"
              onClick={() => jumpToSection('thesis')}
              className="border-0 bg-transparent p-0 text-inherit cursor-pointer hover:text-ink"
            >
              II. Thesis
            </button>
            <button
              type="button"
              onClick={() => jumpToSection('works')}
              className="border-0 bg-transparent p-0 text-inherit cursor-pointer hover:text-ink"
            >
              III. Works
            </button>
            <button
              type="button"
              onClick={() => jumpToSection('lab')}
              className="border-0 bg-transparent p-0 text-inherit cursor-pointer hover:text-ink"
            >
              IV. Proof lab
            </button>
            <button
              type="button"
              onClick={() => jumpToSection('record')}
              className="border-0 bg-transparent p-0 text-inherit cursor-pointer hover:text-ink"
            >
              V. Record &amp; resumes
            </button>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCommandOpen(true)}
              aria-label="Open monograph index"
              className="tab-pill"
            >
              <Search size={14} strokeWidth={1.6} aria-hidden="true" />
              <span className="hidden sm:inline">Index</span>
              <span className="num hidden md:inline text-[11px] text-muted">Ctrl+K</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                theme === 'obsidian'
                  ? 'Switch to limestone paper edition'
                  : 'Switch to obsidian night edition'
              }
              className="tab-pill"
            >
              {theme === 'obsidian' ? (
                <Sun size={14} strokeWidth={1.6} aria-hidden="true" />
              ) : (
                <Moon size={14} strokeWidth={1.6} aria-hidden="true" />
              )}
              <span className="hidden sm:inline">
                {theme === 'obsidian' ? 'Paper' : 'Night'}
              </span>
            </button>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="btn-quiet !min-h-[36px] !px-3.5 !text-[13px]"
            >
              {copiedEmail ? (
                <Check size={13} strokeWidth={1.7} className="text-accent" aria-hidden="true" />
              ) : (
                <Copy size={13} strokeWidth={1.5} aria-hidden="true" />
              )}
              <span>{copiedEmail ? 'Copied' : 'Copy email'}</span>
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* ===================================================================
         * CHAPTER I — THE BOOK COVER PLATE & STUDIO PORTRAIT
         * =================================================================== */}
        <section id="cover" className="cover-stage">
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-12">
              {/* Left Cover Typography & Colophon */}
              <div className="lg:col-span-7 min-w-0 space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-rule pb-3 text-[13.5px] text-muted">
                  <span>Chapter I, Engineering monograph</span>
                  <span className="num text-ink-2">Edition 2026</span>
                </div>

                <SilkDecodeHeading
                  key={folioReady ? 'ready' : 'init'}
                  text="Systems engineered to hold under load."
                />

                <p className="lead">
                  Founder at ODIN Systems and VISION Studios. Computer Science undergraduate at VIT building deterministic AI backends, wholesale risk engines, and GPU compute kernels.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <MagneticAction
                    onClick={() => jumpToSection('works')}
                    className="btn-primary"
                  >
                    <span>Turn to selected works</span>
                    <ArrowDown size={15} strokeWidth={1.6} aria-hidden="true" />
                  </MagneticAction>

                  <MagneticAction
                    onClick={() => jumpToSection('record')}
                    className="btn-quiet"
                  >
                    <FileText size={15} strokeWidth={1.5} aria-hidden="true" />
                    <span>Open resume folio</span>
                  </MagneticAction>
                </div>

                <div className="flex flex-wrap items-center gap-6 border-t border-rule pt-4 text-[13.5px] text-muted">
                  <a
                    href="https://github.com/Yashveer-dev"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[32px] items-center gap-1 text-ink-2 no-underline hover:text-ink"
                  >
                    <span>GitHub (@Yashveer-dev)</span>
                    <ArrowUpRight size={13} strokeWidth={1.5} aria-hidden="true" />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/yashveer-dev/"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[32px] items-center gap-1 text-ink-2 no-underline hover:text-ink"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight size={13} strokeWidth={1.5} aria-hidden="true" />
                  </a>
                  <a
                    href="https://studio.odinsystems.in"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[32px] items-center gap-1 text-ink-2 no-underline hover:text-ink"
                  >
                    <span>VISION Studios</span>
                    <ArrowUpRight size={13} strokeWidth={1.5} aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Right Studio Portrait Plate */}
              <div className="lg:col-span-5 min-w-0">
                <figure className="m-0 mx-auto max-w-[400px] lg:max-w-none space-y-2.5">
                  <div className="portrait-plate aspect-[4/4.4]">
                    <img
                      ref={portraitImgRef}
                      src={portraitSrc}
                      alt="Studio portrait of Yashveer Shukla, Founder at ODIN Systems and VISION Studios"
                      width={722}
                      height={722}
                      className="portrait-img"
                    />
                  </div>
                  <figcaption className="flex items-baseline justify-between gap-3 text-[13px] text-muted">
                    <span className="text-ink-2">Yashveer Shukla</span>
                    <span className="num">Amaravati &amp; Deoria, India</span>
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
         * CHAPTER II — PINNED SCROLL-SCRUBBED THESIS SPREAD
         * =================================================================== */}
        <ScrollThesis />

        {/* ===================================================================
         * CHAPTER III — SPLIT-STICKY Z-DEPTH BOOK PLATES & CASE DRAWER
         * =================================================================== */}
        <SelectedWorksChapter />

        {/* ===================================================================
         * CHAPTER IV — INTERACTIVE PROOF APPENDIX (UNIFIED LAB SPREAD)
         * =================================================================== */}
        <InteractiveAppendix />

        {/* ===================================================================
         * CHAPTER V — ASYMMETRIC DOUBLE-SPREAD: RECORD & FIVE RESUMES
         * =================================================================== */}
        <section id="record" className="section-band">
          <div className="container space-y-10">
            <div className="flex flex-wrap items-end justify-between gap-6 border-b border-rule pb-6">
              <div className="space-y-2">
                <div className="text-[13.5px] text-muted">
                  Chapter V, Career record and discipline resumes
                </div>
                <h2>Verified competitive record and five tailored resumes.</h2>
              </div>

              <a
                href="/Yashveer_Shukla_Resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
              >
                <FileText size={15} strokeWidth={1.6} aria-hidden="true" />
                <span>Download primary CV</span>
              </a>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              {/* Left Folio: Chronological Career & Honors Spine */}
              <div className="lg:col-span-5 space-y-6">
                <h3>Honors, ventures, and education</h3>
                <div className="divide-y divide-rule border-y border-rule">
                  {VERIFIED_CREDENTIALS.map((cred) => (
                    <div key={cred.title} className="py-4 space-y-1">
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="text-[14.5px] font-medium text-ink">
                          {cred.title}
                        </span>
                        <span className="num text-[12px] text-accent shrink-0">
                          {cred.year}
                        </span>
                      </div>
                      <p className="text-[13.5px] text-ink-2">{cred.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Folio: Five Discipline-Specific 1-Page ATS PDFs */}
              <div className="lg:col-span-7 space-y-6">
                <h3>One-page resumes by engineering track</h3>
                <div className="divide-y divide-rule border-y border-rule">
                  {RESUME_TRACKS.map((track) => (
                    <a
                      key={track.code}
                      href={track.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex flex-col sm:flex-row sm:items-baseline justify-between gap-3 py-5 px-3 -mx-3 rounded-card no-underline transition-colors duration-150 hover:bg-paper-2"
                    >
                      <div className="space-y-1 max-w-[46ch]">
                        <div className="flex items-baseline gap-3">
                          <span className="num text-[13px] text-accent">
                            {track.code}
                          </span>
                          <span className="text-[16px] font-medium text-ink">
                            {track.title}
                          </span>
                        </div>
                        <p className="text-[13.5px] text-ink-2 sm:pl-7">
                          {track.focus}
                        </p>
                      </div>

                      <span className="inline-flex items-center gap-1.5 text-[13px] text-ink-2 group-hover:text-ink shrink-0 sm:pl-0 pl-7">
                        <span>Open PDF</span>
                        <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* =====================================================================
       * CHAPTER VI — ARCHITECTURAL SWISS COLOPHON & FULL SIGNATURE LOCKUP
       * ===================================================================== */}
      <footer id="colophon" className="colophon-footer">
        <div ref={colophonCardRef} className="container will-change-transform">
          <div className="mb-6 flex flex-wrap items-baseline justify-between gap-4 text-[13.5px] text-muted">
            <span>Chapter VI, Colophon and direct dispatch</span>
            <LiveClocks />
          </div>

          <div className="space-y-4 pb-10">
            <h2>Direct engineering inbox and studio commissions.</h2>
            <p className="text-[15.5px] text-ink-2 max-w-[56ch]">
              Open to Summer 2027 SWE, Backend, Applied AI, and FinTech internships, alongside 48-hour bespoke digital builds through VISION Studios.
            </p>

            <div className="pt-1">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="group inline-flex min-h-[44px] max-w-full items-center gap-3 text-left text-[20px] sm:text-[28px] font-normal tracking-tight text-ink hover:text-accent"
              >
                <span className="truncate">
                  {copiedEmail ? 'Copied to clipboard' : CONTACT_EMAIL}
                </span>
                {copiedEmail ? (
                  <Check size={20} strokeWidth={1.7} className="shrink-0 text-accent" aria-hidden="true" />
                ) : (
                  <Copy size={18} strokeWidth={1.5} className="shrink-0 text-muted group-hover:text-accent" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {/* Swiss 3-Column Hairline Colophon Ledger */}
          <div className="colophon-grid grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-rule">
            <div className="py-6 lg:pr-8 space-y-2 text-[14px]">
              <div className="text-[12.5px] text-muted">Ventures</div>
              <div className="flex flex-col gap-2 pt-1">
                <a
                  href="https://odinsystems.in"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-baseline justify-between gap-3 text-ink no-underline hover:text-accent"
                >
                  <span className="whitespace-nowrap">ODIN Systems</span>
                  <span className="num text-[12.5px] text-muted truncate">odinsystems.in</span>
                </a>
                <a
                  href="https://studio.odinsystems.in"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-baseline justify-between gap-3 text-ink no-underline hover:text-accent"
                >
                  <span className="whitespace-nowrap">VISION Studios</span>
                  <span className="num text-[12.5px] text-muted truncate">studio.odinsystems.in</span>
                </a>
                <a
                  href={`mailto:${STUDIO_EMAIL}`}
                  className="inline-flex items-baseline justify-between gap-3 text-ink-2 no-underline hover:text-ink"
                >
                  <span className="whitespace-nowrap">Studio desk</span>
                  <span className="num text-[12.5px] text-muted truncate">{STUDIO_EMAIL}</span>
                </a>
              </div>
            </div>

            <div className="py-6 lg:px-8 space-y-2 text-[14px]">
              <div className="text-[12.5px] text-muted">Profiles &amp; machine index</div>
              <div className="flex flex-col gap-2 pt-1">
                <a
                  href="https://github.com/Yashveer-dev"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-baseline justify-between gap-3 text-ink no-underline hover:text-accent"
                >
                  <span className="whitespace-nowrap">GitHub</span>
                  <span className="num text-[12.5px] text-muted truncate">@Yashveer-dev</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/yashveer-dev/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-baseline justify-between gap-3 text-ink no-underline hover:text-accent"
                >
                  <span className="whitespace-nowrap">LinkedIn</span>
                  <span className="num text-[12.5px] text-muted truncate">in/yashveer-dev</span>
                </a>
                <a
                  href="/llms.txt"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-baseline justify-between gap-3 text-ink-2 no-underline hover:text-ink"
                >
                  <span className="whitespace-nowrap">Agent spec</span>
                  <span className="num text-[12.5px] text-muted truncate">/llms.txt</span>
                </a>
              </div>
            </div>

            <div className="py-6 lg:pl-8 space-y-2 text-[14px]">
              <div className="text-[12.5px] text-muted">Academic &amp; direct line</div>
              <div className="space-y-1.5 pt-1 text-ink-2">
                <div className="text-ink">Vellore Institute of Technology</div>
                <div>Computer Science (2024 to 2028)</div>
                <div className="num text-[13px] text-muted">{CONTACT_PHONE}</div>
              </div>
            </div>
          </div>

          {/* Un-chopped, crisp editorial colophon wordmark */}
          <div className="colophon-wordmark-band">
            <div className="colophon-signature whitespace-nowrap">Yashveer Shukla</div>
            <div className="hidden sm:flex flex-col items-end text-[12.5px] text-muted shrink-0">
              <span className="num text-ink-2">Edition 2026</span>
              <span>Amaravati &amp; Deoria, India</span>
            </div>
          </div>
        </div>
      </footer>

      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        onCopyEmail={handleCopyEmail}
        onJumpSection={jumpToSection}
      />
    </div>
  );
}
