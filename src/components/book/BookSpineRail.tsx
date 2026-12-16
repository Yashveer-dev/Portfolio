import React, { useEffect, useRef, useState } from 'react';
import { BOOK_CHAPTERS } from '../../data/engineeringData';

export const BookSpineRail: React.FC<{
  onJump: (id: string) => void;
}> = React.memo(({ onJump }) => {
  const [activeId, setActiveId] = useState<string>('cover');
  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const p = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      if (barRef.current) {
        barRef.current.style.transform = `scaleY(${p.toFixed(3)})`;
      }

      const mid = window.innerHeight * 0.42;
      let current = BOOK_CHAPTERS[0].id;
      for (const ch of BOOK_CHAPTERS) {
        const el = document.getElementById(ch.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= mid) {
          current = ch.id;
        }
      }
      setActiveId((prev) => (prev === current ? prev : current));
    };

    const onScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(() => {
        raf = 0;
        update();
      });
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <aside
      aria-label="Monograph chapter spine"
      className="book-spine-rail hidden xl:flex"
    >
      <div className="relative flex flex-col items-end gap-3">
        {BOOK_CHAPTERS.map((ch) => {
          const active = activeId === ch.id;
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => onJump(ch.id)}
              aria-current={active ? 'location' : undefined}
              className={`spine-node group ${active ? 'is-active' : ''}`}
            >
              <span className="spine-label">{ch.label}</span>
              <span className="num text-[11.5px]">{ch.roman}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-4 h-20 w-[1px] bg-rule overflow-hidden self-end">
        <div
          ref={barRef}
          className="h-full w-full bg-accent origin-top"
          style={{ transform: 'scaleY(0)' }}
        />
      </div>
    </aside>
  );
});
