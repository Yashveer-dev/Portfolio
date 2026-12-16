import React, { useEffect, useRef } from 'react';

/**
 * 60fps Procedural Magnetic Topographic Field (<canvas>):
 * Draws ultra-fine architectural isolines & coordinate ticks that subtly warp
 * around the reader's cursor like an electromagnetic field on heavy book paper.
 */
export const InteractiveFieldCanvas: React.FC<{ theme: 'obsidian' | 'paper' }> =
  React.memo(({ theme }) => {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const pointerRef = useRef({ x: -9999, y: -9999, sx: -9999, sy: -9999 });

    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      let width = 0;
      let height = 0;
      let dpr = 1;
      let raf = 0;
      let t = 0;

      const resize = () => {
        const parent = canvas.parentElement;
        if (!parent) return;
        const rect = parent.getBoundingClientRect();
        dpr = Math.min(2, window.devicePixelRatio || 1);
        width = rect.width;
        height = rect.height;
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };

      const onMove = (e: PointerEvent) => {
        const rect = canvas.getBoundingClientRect();
        pointerRef.current.x = e.clientX - rect.left;
        pointerRef.current.y = e.clientY - rect.top;
      };

      const onLeave = () => {
        pointerRef.current.x = -9999;
        pointerRef.current.y = -9999;
      };

      const render = () => {
        t += 0.008;
        const p = pointerRef.current;
        if (p.x < -1000) {
          p.sx += (-9999 - p.sx) * 0.08;
          p.sy += (-9999 - p.sy) * 0.08;
        } else {
          if (p.sx < -1000) {
            p.sx = p.x;
            p.sy = p.y;
          } else {
            p.sx += (p.x - p.sx) * 0.12;
            p.sy += (p.y - p.sy) * 0.12;
          }
        }

        ctx.clearRect(0, 0, width, height);

        const strokeMain =
          theme === 'paper'
            ? 'rgba(38, 34, 28, 0.085)'
            : 'rgba(236, 228, 214, 0.075)';
        const strokeAccent =
          theme === 'paper'
            ? 'rgba(154, 82, 22, 0.22)'
            : 'rgba(226, 172, 84, 0.22)';

        const cols = Math.max(12, Math.floor(width / 56));
        const rows = Math.max(8, Math.floor(height / 56));
        const stepX = width / cols;
        const stepY = height / rows;

        // Subtle warped horizontal topographic isolines
        ctx.lineWidth = 1;
        for (let r = 1; r < rows; r++) {
          const baseY = r * stepY;
          ctx.beginPath();
          ctx.strokeStyle = r % 4 === 0 ? strokeAccent : strokeMain;
          for (let c = 0; c <= cols * 2; c++) {
            const x = (c / (cols * 2)) * width;
            const wave =
              Math.sin(x * 0.0045 + r * 0.55 + t) * 4.5 +
              Math.cos(x * 0.009 - t * 0.7) * 2.2;

            let pullY = 0;
            if (p.sx > -1000) {
              const dx = x - p.sx;
              const dy = baseY - p.sy;
              const dist2 = dx * dx + dy * dy;
              const radius2 = 210 * 210;
              if (dist2 < radius2) {
                const f = 1 - dist2 / radius2;
                pullY = dy * f * f * 0.28;
              }
            }

            const y = baseY + wave - pullY;
            if (c === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();
        }

        // Fine precision crosshair ticks at sparse intersections
        ctx.strokeStyle = strokeAccent;
        for (let r = 2; r < rows; r += 3) {
          for (let c = 2; c < cols; c += 4) {
            const cx = c * stepX;
            const cy = r * stepY;
            ctx.beginPath();
            ctx.moveTo(cx - 3.5, cy);
            ctx.lineTo(cx + 3.5, cy);
            ctx.moveTo(cx, cy - 3.5);
            ctx.lineTo(cx, cy + 3.5);
            ctx.stroke();
          }
        }

        if (!reduced) {
          raf = window.requestAnimationFrame(render);
        }
      };

      resize();
      render();
      window.addEventListener('resize', resize, { passive: true });
      window.addEventListener('pointermove', onMove, { passive: true });
      window.addEventListener('pointerleave', onLeave, { passive: true });

      return () => {
        window.removeEventListener('resize', resize);
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerleave', onLeave);
        if (raf) window.cancelAnimationFrame(raf);
      };
    }, [theme]);

    return (
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />
    );
  });
