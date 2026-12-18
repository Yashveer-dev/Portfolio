import React, { useCallback, useEffect, useRef, useState } from 'react';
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
} from './components/magic/MagicPrimitives';
import { FolioPreloader } from './components/book/FolioPreloader';
import { BookSpineRail } from './components/book/BookSpineRail';
import { InteractiveFieldCanvas } from './components/book/InteractiveFieldCanvas';
import { InteractiveMatrixPortrait } from './components/book/InteractiveMatrixPortrait';
import { RaunoSpotlightIntro } from './components/book/RaunoSpotlightIntro';
import { VelocityRibbon } from './components/book/VelocityRibbon';
import { ScrollThesis } from './components/book/ScrollThesis';
import { SelectedWorksChapter } from './components/book/SelectedWorksChapter';
import { InteractiveAppendix } from './components/book/InteractiveAppendix';
import { DoodleGuestbookChapter } from './components/book/DoodleGuestbookChapter';
import { LivingGlyphColophon } from './components/book/LivingGlyphColophon';
import { CommandPalette } from './components/hud/CommandPalette';
import { useLivePortfolioStats } from './hooks/useLivePortfolioStats';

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
  const [, setFolioReady] = useState<boolean>(false);
  const [portraitMode, setPortraitMode] = useState<'studio' | 'ascii'>('studio');
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);
  const liveStats = useLivePortfolioStats();
  const [toastPhase, setToastPhase] = useState<'closed' | 'open' | 'exiting'>(
    'closed'
  );
  const [commandOpen, setCommandOpen] = useState<boolean>(false);
  const portraitImgRef = useRef<HTMLImageElement | null>(null);
  const portraitFrameRef = useRef<HTMLDivElement | null>(null);
  const mastProgressRef = useRef<HTMLDivElement | null>(null);
  const toastTimersRef = useRef<number[]>([]);

  useEffect(() => {
    document.documentElement.classList.add('js');
    document.documentElement.setAttribute('data-theme', theme);
    try {
      window.localStorage.setItem('yvs-theme-mode', theme);
    } catch {
      // ignore
    }
  }, [theme]);

  useEffect(() => {
    return () => {
      toastTimersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  /* Subtle GPU frontispiece portrait parallax + sticky masthead reading progress */
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(() => {
        raf = 0;
        const sy = window.scrollY;
        const maxScroll = Math.max(
          1,
          document.documentElement.scrollHeight - window.innerHeight
        );
        const ratio = Math.min(1, Math.max(0, sy / maxScroll));
        if (mastProgressRef.current) {
          mastProgressRef.current.style.transform = `scaleX(${ratio.toFixed(4)})`;
        }
        if (!reduced && portraitImgRef.current && sy < window.innerHeight * 1.2) {
          const shift = Math.min(26, sy * 0.05);
          portraitImgRef.current.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0) scale(1.04)`;
        }
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  /* Single IntersectionObserver for staggered chapter & spread reveal choreography */
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (!nodes.length) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      nodes.forEach((n) => n.classList.add('is-revealed'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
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
    toastTimersRef.current.forEach((id) => window.clearTimeout(id));
    toastTimersRef.current = [];
    setCopiedEmail(true);
    setToastPhase('open');

    const t1 = window.setTimeout(() => {
      setToastPhase('exiting');
      setCopiedEmail(false);
    }, 2600);
    const t2 = window.setTimeout(() => {
      setToastPhase('closed');
    }, 2770);
    toastTimersRef.current.push(t1, t2);
  }, []);

  const toggleTheme = useCallback((e?: React.MouseEvent<HTMLButtonElement>) => {
    const nextTheme: ThemeMode = theme === 'obsidian' ? 'paper' : 'obsidian';
    const docAny = document as Document & {
      startViewTransition?: (cb: () => void) => void;
    };
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (docAny.startViewTransition && !reduced) {
      const x = e ? e.clientX : window.innerWidth - 64;
      const y = e ? e.clientY : 26;
      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );
      document.documentElement.style.setProperty('--vt-x', `${x}px`);
      document.documentElement.style.setProperty('--vt-y', `${y}px`);
      document.documentElement.style.setProperty('--vt-r', `${Math.ceil(endRadius)}px`);
      docAny.startViewTransition(() => {
        setTheme(nextTheme);
      });
      return;
    }
    setTheme(nextTheme);
  }, [theme]);

  const handlePreloaderComplete = useCallback(() => {
    setFolioReady(true);
  }, []);

  const jumpToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const portraitSrc =
    theme === 'paper' ? '/portrait-light.webp' : '/portrait-dark.webp';

  return (
    <div className="monograph-paper-grain min-h-screen bg-paper text-ink">
      {/* =====================================================================
       * 0. OPENING FOLIO PRELOADER CURTAIN (00 -> 100)
       * ===================================================================== */}
      <FolioPreloader onComplete={handlePreloaderComplete} />

      {/* =====================================================================
       * RIGHT-EDGE ROMAN SECTION SPINE MINIMAP
       * ===================================================================== */}
      <BookSpineRail onJump={jumpToSection} />

      {/* =====================================================================
       * STICKY ARCHITECTURAL MASTHEAD WITH 1-CLICK RECRUITER FAST-PATH
       * ===================================================================== */}
      <header className="site-mast">
        <div className="container flex h-full items-stretch justify-between">
          <div className="flex items-center gap-2.5 pr-4 border-r border-rule shrink-0">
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
            <span className="num hidden sm:inline whitespace-nowrap text-[11.5px] text-accent">
              CSE &apos;28
            </span>
          </div>

          <nav
            aria-label="Portfolio sections"
            className="hidden xl:flex items-stretch divide-x divide-rule border-r border-rule text-[13px] text-ink-2"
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

          <div className="flex items-center gap-1.5 pl-2 sm:pl-3 shrink-0">
            <a
              href="/resumes/02_Yashveer_Shukla_Backend_SWE.pdf"
              target="_blank"
              rel="noreferrer"
              className="folio-tab hidden md:inline-flex no-underline !border-rule-2 !text-ink"
            >
              <FileText size={13} strokeWidth={1.6} aria-hidden="true" />
              <span>Resume PDF</span>
              <ArrowUpRight size={12} strokeWidth={1.6} aria-hidden="true" />
            </a>

            <a
              href="https://github.com/Yashveer-dev"
              target="_blank"
              rel="noreferrer"
              className="folio-tab hidden md:inline-flex no-underline"
            >
              <span>GitHub</span>
              <ArrowUpRight size={12} strokeWidth={1.6} aria-hidden="true" />
            </a>

            <a
              href="https://www.linkedin.com/in/yashveer-dev/"
              target="_blank"
              rel="noreferrer"
              className="folio-tab hidden 2xl:inline-flex no-underline"
            >
              <span>LinkedIn</span>
              <ArrowUpRight size={12} strokeWidth={1.6} aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setCommandOpen(true)}
              aria-label="Index (Ctrl+K)"
              className="folio-tab"
            >
              <Search size={13} strokeWidth={1.6} aria-hidden="true" />
              <span className="hidden sm:inline">Index</span>
              <span className="num hidden 2xl:inline text-[11px] text-muted">
                Ctrl+K
              </span>
            </button>

            <button
              type="button"
              onClick={(e) => toggleTheme(e)}
              aria-label={theme === 'obsidian' ? 'Paper theme' : 'Night theme'}
              className="folio-tab"
            >
              <span className="icon-swap-slot" aria-hidden="true">
                <Sun
                  size={13}
                  strokeWidth={1.6}
                  className={`icon-swap-glyph ${
                    theme === 'obsidian' ? 'is-visible' : 'is-hidden'
                  }`}
                />
                <Moon
                  size={13}
                  strokeWidth={1.6}
                  className={`icon-swap-glyph ${
                    theme === 'paper' ? 'is-visible' : 'is-hidden'
                  }`}
                />
              </span>
              <span className="hidden sm:inline">
                {theme === 'obsidian' ? 'Paper' : 'Night'}
              </span>
            </button>

            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Email (copy address)"
              className="folio-tab !border-rule-2 !text-ink"
            >
              <span className="icon-swap-slot" aria-hidden="true">
                <Copy
                  size={13}
                  strokeWidth={1.5}
                  className={`icon-swap-glyph ${
                    copiedEmail ? 'is-hidden' : 'is-visible'
                  }`}
                />
                <Check
                  size={13}
                  strokeWidth={1.7}
                  className={`icon-swap-glyph text-accent ${
                    copiedEmail ? 'is-visible' : 'is-hidden'
                  }`}
                />
              </span>
              <span>Email</span>
            </button>
          </div>
        </div>
        <div className="mast-progress-track" aria-hidden="true">
          <div ref={mastProgressRef} className="mast-progress-fill" />
        </div>
      </header>

      <main>
        {/* ===================================================================
         * SECTION I — OVERVIEW (VERSO PORTRAIT) & TITLE PAGE (RECTO)
         * OVER LIVE 60FPS ELECTROMAGNETIC ISOLINE DRAFTING FIELD
         * =================================================================== */}
        <section id="cover" className="cover-stage book-sheet relative overflow-hidden">
          <InteractiveFieldCanvas theme={theme} />

          <div className="container relative z-10 flex flex-col justify-between gap-8 py-4">
            {/* Top Specification Strip */}
            <div className="folio-running-head">
              <span className="num text-[12px] text-accent">
                Section I / VII: Overview
              </span>
              <div className="hidden md:flex items-center gap-6 text-[12.5px] text-muted">
                <span>3rd-Year B.Tech CSE @ VIT-AP (&apos;28)</span>
                <span className="num text-ink-2">Java 21, Spring, Python, TypeScript, AWS</span>
              </div>
            </div>

            {/* Open-Book Spread: Verso Portrait | Central Binding Spine | Recto Title & Sections */}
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

                  <div className="mb-2.5 flex items-center justify-between gap-2 text-[11.5px] text-muted">
                    <span className="num text-accent">VIT-AP &middot; CSE &apos;28</span>
                    <div className="inline-flex items-center gap-1" role="group" aria-label="Portrait render mode">
                      <button
                        type="button"
                        aria-pressed={portraitMode === 'studio'}
                        onClick={() => setPortraitMode('studio')}
                        className="num border border-rule px-1.5 py-0.5 text-[10.5px] text-muted hover:text-ink aria-pressed:border-accent aria-pressed:text-ink cursor-pointer bg-paper"
                      >
                        Photo
                      </button>
                      <button
                        type="button"
                        aria-pressed={portraitMode === 'ascii'}
                        onClick={() => setPortraitMode('ascii')}
                        className="num border border-rule px-1.5 py-0.5 text-[10.5px] text-muted hover:text-ink aria-pressed:border-accent aria-pressed:text-ink cursor-pointer bg-paper"
                      >
                        ASCII
                      </button>
                    </div>
                  </div>

                  <div className="portrait-plate aspect-[4/4.3]">
                    {portraitMode === 'ascii' ? (
                      <InteractiveMatrixPortrait
                        src={portraitSrc}
                        theme={theme}
                        cols={54}
                      />
                    ) : (
                      <img
                        ref={portraitImgRef}
                        src={portraitSrc}
                        alt="Yashveer Shukla, 3rd-year Computer Science student at VIT-AP University"
                        width={722}
                        height={722}
                        className="portrait-img"
                      />
                    )}
                  </div>

                  <div className="mt-3 flex items-baseline justify-between gap-2 text-[12.5px]">
                    <span className="font-medium text-ink">Yashveer Shukla</span>
                    <span className="num text-muted">VIT CS (2024 to 2028)</span>
                  </div>
                </div>

                {/* Engraved Verso Colophon Stamp */}
                <div className="grid grid-cols-2 gap-3 border-t border-rule pt-4 text-[12.5px]">
                  <div className="border-l border-accent pl-3">
                    <div className="text-muted">OpenELIS &amp; OpenMRS</div>
                    <div className="num text-[14.5px] text-ink">PR #5553 &amp; #892</div>
                  </div>
                  <div className="border-l border-rule-2 pl-3">
                    <div className="text-muted">S&amp;P / CRISIL &apos;26</div>
                    <div className="num text-[14.5px] text-ink">Phase II Finalist</div>
                  </div>
                </div>
              </div>

              {/* RECTO PAGE (RIGHT 62%): Rauno One-Line Spotlight Intro, Real Stats, Playable CTA & TOC */}
              <div className="book-recto order-1 lg:order-2 space-y-6">
                <div className="space-y-5">
                  <RaunoSpotlightIntro onJumpWorks={() => jumpToSection('works')} />

                  {/* Must-Have #3 (brittanychiang.com): Real Quantitative Statistics Strip */}
                  <div
                    aria-label="Real engineering metrics"
                    className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 border-y border-rule py-3 text-[12px]"
                  >
                    <div className="border-l border-accent pl-2.5">
                      <div className="num text-[17px] font-medium text-ink">28 / 28</div>
                      <div className="text-muted">OpenELIS CI green</div>
                    </div>
                    <div className="border-l border-rule-2 pl-2.5">
                      <div className="num text-[17px] font-medium text-ink">8 / 8</div>
                      <div className="text-muted">OpenMRS O3 Vitest</div>
                    </div>
                    <div className="border-l border-rule-2 pl-2.5">
                      <div className="num text-[17px] font-medium text-ink">20.7 ms</div>
                      <div className="text-muted">Local ONNX CPU p50</div>
                    </div>
                    <div className="border-l border-rule-2 pl-2.5">
                      <div className="num text-[17px] font-medium text-ink">
                        {liveStats.publicRepos} repos
                      </div>
                      <div className="text-muted">
                        {liveStats.automatedTestsPassing} tests passing
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-0.5">
                    <MagneticAction
                      onClick={() => jumpToSection('works')}
                      className="btn-primary"
                    >
                      <span>Explore projects</span>
                      <ArrowDown size={15} strokeWidth={1.6} aria-hidden="true" />
                    </MagneticAction>

                    <MagneticAction
                      onClick={() => jumpToSection('lab')}
                      className="btn-quiet !border-accent !text-ink"
                    >
                      <span>Play 2 AM fog sim</span>
                    </MagneticAction>

                    <MagneticAction
                      href="/resumes/02_Yashveer_Shukla_Backend_SWE.pdf"
                      target="_blank"
                      rel="noreferrer"
                      className="btn-quiet"
                    >
                      <FileText size={15} strokeWidth={1.5} aria-hidden="true" />
                      <span>Resume PDF</span>
                      <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
                    </MagneticAction>

                    <MagneticAction
                      onClick={() => jumpToSection('guestbook')}
                      className="btn-quiet"
                    >
                      <span>Doodle guestbook</span>
                    </MagneticAction>
                  </div>

                  {/* Direct Above-the-Fold Profile Strip */}
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-0.5 text-[13px] text-ink-2">
                    <a
                      href="https://github.com/Yashveer-dev"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[30px] items-center gap-1 no-underline hover:text-accent"
                    >
                      <span>GitHub (@Yashveer-dev)</span>
                      <ArrowUpRight size={13} strokeWidth={1.6} aria-hidden="true" />
                    </a>
                    <a
                      href="https://github.com/DIGI-UW/OpenELIS-Global-2/pull/5553"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[30px] items-center gap-1 no-underline hover:text-accent"
                    >
                      <span>OpenELIS PR #5553</span>
                      <ArrowUpRight size={13} strokeWidth={1.6} aria-hidden="true" />
                    </a>
                    <a
                      href="https://github.com/openmrs/openmrs-esm-form-engine-lib/pull/892"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[30px] items-center gap-1 no-underline hover:text-accent"
                    >
                      <span>OpenMRS PR #892</span>
                      <ArrowUpRight size={13} strokeWidth={1.6} aria-hidden="true" />
                    </a>
                    <a
                      href="https://www.linkedin.com/in/yashveer-dev/"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[30px] items-center gap-1 no-underline hover:text-accent"
                    >
                      <span>LinkedIn</span>
                      <ArrowUpRight size={13} strokeWidth={1.6} aria-hidden="true" />
                    </a>
                  </div>
                </div>

                {/* Interactive Section Index with Dotted Leaders */}
                <div className="space-y-2 border-t border-rule pt-4">
                  <div className="flex items-baseline justify-between text-[12px] text-muted">
                    <span>Sections</span>
                    <span className="num">01 to 07</span>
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
                          0{idx + 1}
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
         * KINETIC CORE STACK RIBBON
         * =================================================================== */}
        <VelocityRibbon />

        {/* ===================================================================
         * SECTION II — ENGINEERING APPROACH
         * =================================================================== */}
        <ScrollThesis theme={theme} />

        {/* ===================================================================
         * SECTION III — PROJECTS & OPEN SOURCE
         * =================================================================== */}
        <SelectedWorksChapter />

        {/* ===================================================================
         * SECTION IV — INTERACTIVE TECHNICAL NOTES
         * =================================================================== */}
        <InteractiveAppendix />

        {/* ===================================================================
         * SECTION V — MILESTONES & ROLE-FOCUSED RESUMES
         * =================================================================== */}
        <section id="record" className="section-band book-sheet">
          <div className="container space-y-10">
            <div className="folio-running-head">
              <span className="num text-[12px] text-accent">Section V / VII</span>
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
              {/* VERSO PAGE: Chronological Milestones */}
              <div data-reveal="true" className="book-verso space-y-6">
                <div className="space-y-2">
                  <div className="num text-[12px] text-muted">
                    Timeline (2024 to 2026)
                  </div>
                  <h2>Milestones &amp; open source.</h2>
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

              {/* RECTO PAGE: Five Role-Focused 1-Page Resumes */}
              <div data-reveal="delay-1" className="book-recto space-y-6">
                <div className="space-y-2">
                  <div className="num text-[12px] text-muted">
                    Role-focused PDFs (01 to 05)
                  </div>
                  <h2>One-page resumes by track.</h2>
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
                          Track {track.code}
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

        {/* ===================================================================
         * SECTION VI — SPATIAL DOODLE GUESTBOOK (srikresna.tech/guestbook)
         * =================================================================== */}
        <DoodleGuestbookChapter theme={theme} />
      </main>

      {/* =====================================================================
       * SECTION VI — CONTACT & PER-GLYPH PROJECT PORTAL MONOGRAM
       * ===================================================================== */}
      <LivingGlyphColophon
        copiedEmail={copiedEmail}
        onCopyEmail={handleCopyEmail}
      />

      {/* QUIET NON-BLOCKING BOTTOM-RIGHT COPY TOAST (Asymmetric 150ms exit) */}
      {toastPhase !== 'closed' && (
        <div
          role="status"
          aria-live="polite"
          className={`copy-toast ${toastPhase === 'exiting' ? 'is-exiting' : ''}`}
        >
          <Check size={14} strokeWidth={1.8} className="text-accent shrink-0" aria-hidden="true" />
          <span>Copied {CONTACT_EMAIL}</span>
        </div>
      )}

      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        onCopyEmail={handleCopyEmail}
        onJumpSection={jumpToSection}
      />
    </div>
  );
}
