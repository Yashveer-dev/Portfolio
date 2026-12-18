import React, { useEffect, useRef, useState } from 'react';
import { Eraser, Pin, RotateCcw } from 'lucide-react';

interface StrokePath {
  color: string;
  width: number;
  points: { x: number; y: number }[];
}

interface GuestbookNote {
  id: string;
  author: string;
  note: string;
  date: string;
  x: number;
  y: number;
  rot: number;
  svgPath?: string;
  dataUrl?: string;
  inkColor?: string;
}

const STORAGE_KEY = 'yvs-doodle-guestbook-v1';

const SEED_NOTES: GuestbookNote[] = [
  {
    id: 'seed-1',
    author: 'mozzy11 · OpenELIS',
    note: 'Clean null-guarded validator loop!',
    date: 'Dec 2026',
    x: 24,
    y: 18,
    rot: -2.8,
    inkColor: '#efb65a',
    // Hand-drawn check + brackets SVG path
    svgPath:
      'M 26 56 Q 38 72 44 78 Q 68 40 96 26 M 122 30 L 114 30 L 114 82 L 122 82 M 148 30 L 156 30 L 156 82 L 148 82 M 126 56 L 144 56',
  },
  {
    id: 'seed-2',
    author: 'arjun · vit-ap',
    note: 'that 2am kanpur fog sim is too real',
    date: 'Dec 2026',
    x: 286,
    y: 24,
    rot: 2.4,
    inkColor: 'currentColor',
    // Hand-drawn locomotive + track doodle
    svgPath:
      'M 24 76 L 156 76 M 38 76 L 38 48 L 106 48 L 106 34 L 134 34 L 134 76 M 54 82 A 6 6 0 1 0 54.1 82 M 88 82 A 6 6 0 1 0 88.1 82 M 122 82 A 6 6 0 1 0 122.1 82 M 118 24 Q 124 14 136 18',
  },
  {
    id: 'seed-3',
    author: 'maya · design',
    note: 'love the swiss book spine + lens',
    date: 'Dec 2026',
    x: 42,
    y: 238,
    rot: 1.6,
    inkColor: 'currentColor',
    // Hand-drawn smiling face + star
    svgPath:
      'M 90 22 A 34 34 0 1 0 90.1 22 M 76 48 L 76 53 M 104 48 L 104 53 M 74 66 Q 90 80 106 66 M 146 28 L 150 40 L 162 42 L 152 50 L 155 62 L 146 54 L 137 62 L 140 50 L 130 42 L 142 40 Z',
  },
  {
    id: 'seed-4',
    author: 'rohan · backend',
    note: 'cedar fail-closed guard >> prompt pray',
    date: 'Dec 2026',
    x: 304,
    y: 232,
    rot: -2.2,
    inkColor: '#e5484d',
    // Shield + lock doodle
    svgPath:
      'M 90 20 L 122 32 L 118 66 Q 106 86 90 94 Q 74 86 62 66 L 58 32 Z M 78 56 L 87 66 L 106 44',
  },
];

const INK_SWATCHES = [
  { id: 'ink', label: 'Ink', hex: '#ece6da', paperHex: '#1d1915' },
  { id: 'amber', label: 'Amber', hex: '#efb65a', paperHex: '#a34414' },
  { id: 'crimson', label: 'Signal', hex: '#e5484d', paperHex: '#c93338' },
];

/**
 * Must-Have #4 (srikresna.tech/guestbook — @bendoescareer):
 * Spatial drafting-board doodle guestbook where visitors sketch a freehand doodle,
 * sign a 1-line note, pin it onto the scattered card table, and drag cards freely.
 */
export const DoodleGuestbookChapter: React.FC<{
  theme: 'obsidian' | 'paper';
}> = ({ theme }) => {
  const [notes, setNotes] = useState<GuestbookNote[]>(() => {
    if (typeof window === 'undefined') return SEED_NOTES;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as GuestbookNote[];
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore
    }
    return SEED_NOTES;
  });

  const [strokes, setStrokes] = useState<StrokePath[]>([]);
  const [activeSwatch, setActiveSwatch] = useState<string>('amber');
  const [penWidth, setPenWidth] = useState<number>(2.8);
  const [author, setAuthor] = useState<string>('');
  const [caption, setCaption] = useState<string>('');
  const [topZId, setTopZId] = useState<string>('seed-4');

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const boardRef = useRef<HTMLDivElement | null>(null);
  const drawingRef = useRef<StrokePath | null>(null);
  const dragRef = useRef<{
    id: string;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  } | null>(null);

  const currentInk = (() => {
    const sw = INK_SWATCHES.find((s) => s.id === activeSwatch) || INK_SWATCHES[0];
    return theme === 'paper' ? sw.paperHex : sw.hex;
  })();

  const persistNotes = (next: GuestbookNote[]) => {
    setNotes(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage quota
    }
  };

  const redrawPad = (paths: StrokePath[], livePath: StrokePath | null = null) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = 280;
    const h = 156;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const drawOne = (st: StrokePath) => {
      if (st.points.length === 0) return;
      ctx.strokeStyle = st.color;
      ctx.lineWidth = st.width;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(st.points[0].x, st.points[0].y);
      for (let i = 1; i < st.points.length; i++) {
        const prev = st.points[i - 1];
        const curr = st.points[i];
        const mx = (prev.x + curr.x) / 2;
        const my = (prev.y + curr.y) / 2;
        ctx.quadraticCurveTo(prev.x, prev.y, mx, my);
      }
      ctx.stroke();
    };

    paths.forEach(drawOne);
    if (livePath) drawOne(livePath);
  };

  useEffect(() => {
    redrawPad(strokes, null);
  }, [strokes, theme]);

  const getPadCoords = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    return {
      x: ((e.clientX - r.left) / r.width) * 280,
      y: ((e.clientY - r.top) / r.height) * 156,
    };
  };

  const handlePinNote = (e: React.FormEvent) => {
    e.preventDefault();
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (strokes.length === 0 && !caption.trim()) return;

    const dataUrl = strokes.length > 0 ? canvas.toDataURL('image/png') : undefined;
    const boardW = boardRef.current?.clientWidth ?? 520;
    const randX = Math.max(16, Math.min(boardW - 210, 40 + ((notes.length * 73) % 260)));
    const randY = 24 + ((notes.length * 59) % 185);
    const randRot = +(((notes.length % 2 === 0 ? 1 : -1) * (1.4 + (notes.length % 3)))).toFixed(1);

    const id = `note-${Date.now()}`;
    const entry: GuestbookNote = {
      id,
      author: (author.trim() || 'visitor').slice(0, 26),
      note: (caption.trim() || 'was here').slice(0, 72),
      date: 'Dec 2026',
      x: randX,
      y: randY,
      rot: randRot,
      dataUrl,
    };

    const next = [...notes, entry];
    persistNotes(next);
    setTopZId(id);
    setStrokes([]);
    setCaption('');
  };

  return (
    <section id="guestbook" className="section-band book-sheet section-band-surface">
      <div className="container space-y-10">
        <div className="folio-running-head">
          <span className="num text-[12px] text-accent">Section VI / VII</span>
          <span className="text-[12.5px] text-muted">
            Interactive doodle guestbook &middot; drag any card
          </span>
        </div>

        <div className="book-spread-grid items-start">
          {/* VERSO PAGE: Freehand Doodle Sketchpad */}
          <div data-reveal="true" className="book-verso space-y-5">
            <div className="space-y-2">
              <div className="num text-[12px] text-muted">Leave your mark</div>
              <h2>Draw a doodle on the drafting table.</h2>
              <p className="text-[14px] text-ink-2">
                Sketch anything below and pin your card onto the board. Cards stay pinned locally and can be dragged around the sheet.
              </p>
            </div>

            <form onSubmit={handlePinNote} className="passe-partout-mat space-y-3.5">
              <span aria-hidden="true" className="crop-mark crop-tl" />
              <span aria-hidden="true" className="crop-mark crop-tr" />
              <span aria-hidden="true" className="crop-mark crop-bl" />
              <span aria-hidden="true" className="crop-mark crop-br" />

              {/* Ink & Nib Controls */}
              <div className="flex flex-wrap items-center justify-between gap-2 text-[12px]">
                <div className="flex items-center gap-1.5">
                  {INK_SWATCHES.map((sw) => {
                    const hex = theme === 'paper' ? sw.paperHex : sw.hex;
                    const active = activeSwatch === sw.id;
                    return (
                      <button
                        key={sw.id}
                        type="button"
                        onClick={() => setActiveSwatch(sw.id)}
                        aria-pressed={active}
                        className="folio-tab"
                      >
                        <span
                          aria-hidden="true"
                          className="inline-block h-2.5 w-2.5 rounded-full"
                          style={{ background: hex }}
                        />
                        <span>{sw.label}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setPenWidth((w) => (w === 2.8 ? 5 : 2.8))}
                    className="folio-tab num"
                  >
                    {penWidth === 2.8 ? 'Fine' : 'Bold'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setStrokes((prev) => prev.slice(0, -1))}
                    disabled={strokes.length === 0}
                    aria-label="Undo last stroke"
                    className="folio-tab"
                  >
                    <RotateCcw size={12} strokeWidth={1.7} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setStrokes([])}
                    disabled={strokes.length === 0}
                    aria-label="Clear sketchpad"
                    className="folio-tab"
                  >
                    <Eraser size={12} strokeWidth={1.7} />
                  </button>
                </div>
              </div>

              {/* Smooth Freehand Canvas */}
              <div className="guestbook-pad-frame relative border border-rule-2 bg-paper">
                <canvas
                  ref={canvasRef}
                  width={280}
                  height={156}
                  aria-label="Doodle drawing canvas"
                  className="block w-full h-[156px] touch-none cursor-crosshair"
                  onPointerDown={(e) => {
                    e.currentTarget.setPointerCapture(e.pointerId);
                    const pt = getPadCoords(e);
                    drawingRef.current = {
                      color: currentInk,
                      width: penWidth,
                      points: [pt],
                    };
                    redrawPad(strokes, drawingRef.current);
                  }}
                  onPointerMove={(e) => {
                    if (!drawingRef.current) return;
                    drawingRef.current.points.push(getPadCoords(e));
                    redrawPad(strokes, drawingRef.current);
                  }}
                  onPointerUp={() => {
                    if (!drawingRef.current) return;
                    const finished = drawingRef.current;
                    drawingRef.current = null;
                    setStrokes((prev) => [...prev, finished]);
                  }}
                />
                {strokes.length === 0 && (
                  <span className="pointer-events-none absolute inset-0 flex items-center justify-center num text-[12px] text-muted opacity-70">
                    sketch here with mouse or finger...
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <input
                  type="text"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="Your name or @handle"
                  aria-label="Your name or handle"
                  maxLength={26}
                  className="border border-rule-2 bg-paper px-3 py-2 text-[13px] text-ink placeholder:text-muted focus:outline-none focus:border-accent"
                />
                <input
                  type="text"
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  placeholder="Short note (optional)"
                  aria-label="Short note"
                  maxLength={72}
                  className="border border-rule-2 bg-paper px-3 py-2 text-[13px] text-ink placeholder:text-muted focus:outline-none focus:border-accent"
                />
              </div>

              <div className="flex items-center justify-between gap-3 pt-1">
                <span className="num text-[11.5px] text-muted">
                  {notes.length} cards pinned
                </span>
                <button
                  type="submit"
                  disabled={strokes.length === 0 && !caption.trim()}
                  className="btn-primary disabled:opacity-45"
                >
                  <Pin size={14} strokeWidth={1.7} aria-hidden="true" />
                  <span>Pin doodle to board</span>
                </button>
              </div>
            </form>
          </div>

          {/* RECTO PAGE: Spatial Draggable Polaroid / Index-Card Board */}
          <div data-reveal="delay-1" className="book-recto">
            <div
              ref={boardRef}
              aria-label="Visitor doodle cards drafting board"
              className="guestbook-cork-grid relative min-h-[448px] w-full overflow-hidden border border-rule-2 bg-paper p-4"
            >
              {notes.map((item, idx) => {
                const isTop = topZId === item.id;
                return (
                  <article
                    key={item.id}
                    onPointerDown={(e) => {
                      e.currentTarget.setPointerCapture(e.pointerId);
                      setTopZId(item.id);
                      dragRef.current = {
                        id: item.id,
                        startX: e.clientX,
                        startY: e.clientY,
                        origX: item.x,
                        origY: item.y,
                      };
                    }}
                    onPointerMove={(e) => {
                      const d = dragRef.current;
                      if (!d || d.id !== item.id) return;
                      const bw = (boardRef.current?.clientWidth ?? 560) - 185;
                      const bh = (boardRef.current?.clientHeight ?? 390) - 150;
                      const nx = Math.max(6, Math.min(bw, d.origX + (e.clientX - d.startX)));
                      const ny = Math.max(6, Math.min(bh, d.origY + (e.clientY - d.startY)));
                      setNotes((prev) =>
                        prev.map((n) => (n.id === item.id ? { ...n, x: nx, y: ny } : n))
                      );
                    }}
                    onPointerUp={() => {
                      if (dragRef.current?.id === item.id) {
                        dragRef.current = null;
                        persistNotes(notes);
                      }
                    }}
                    style={{
                      transform: `translate3d(${item.x}px, ${item.y}px, 0) rotate(${item.rot}deg)`,
                      zIndex: isTop ? 35 : 5 + idx,
                    }}
                    className="guestbook-polaroid absolute top-0 left-0 w-[196px] cursor-grab active:cursor-grabbing select-none touch-none border border-rule-2 bg-paper-2 p-2.5 shadow-lg"
                  >
                    <span
                      aria-hidden="true"
                      className="mx-auto mb-1.5 block h-2 w-2 rounded-full bg-accent"
                    />
                    <div className="flex h-[96px] w-full items-center justify-center border border-rule bg-paper overflow-hidden">
                      {item.dataUrl ? (
                        <img
                          src={item.dataUrl}
                          alt={`Doodle by ${item.author}`}
                          className="h-full w-full object-contain pointer-events-none"
                        />
                      ) : item.svgPath ? (
                        <svg
                          viewBox="0 0 180 105"
                          className="h-full w-full text-ink pointer-events-none"
                          aria-hidden="true"
                        >
                          <path
                            d={item.svgPath}
                            fill="none"
                            stroke={item.inkColor || 'currentColor'}
                            strokeWidth="2.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      ) : null}
                    </div>
                    <p className="mt-2 text-[12px] leading-snug text-ink line-clamp-2">
                      {item.note}
                    </p>
                    <div className="mt-1.5 flex items-baseline justify-between gap-1 border-t border-rule pt-1 num text-[10.5px] text-muted">
                      <span className="truncate text-accent">{item.author}</span>
                      <span className="shrink-0">{item.date}</span>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
