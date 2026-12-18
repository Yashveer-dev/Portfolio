import React, { useEffect, useRef } from 'react';

const GLYPH_RAMP = [' ', '·', ':', '-', '+', '*', '#', '@'];

interface MatrixCell {
  gx: number;
  gy: number;
  lum: number;
  dx: number;
  dy: number;
  vx: number;
  vy: number;
}

/**
 * Must-Have #5 ("Only You" — @bendoescareer):
 * Samples Yashveer's real studio portrait onto an interactive ASCII / stipple luminance matrix.
 * Moving the pointer sweeps an optical torchlight and gently displaces nearby glyphs with spring physics.
 */
export const InteractiveMatrixPortrait: React.FC<{
  src: string;
  theme?: 'obsidian' | 'paper';
  cols?: number;
  className?: string;
}> = React.memo(({ src, theme = 'obsidian', cols = 54, className = '' }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: -999,
    y: -999,
    active: false,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    let disposed = false;
    const cells: MatrixCell[] = [];
    const rows = Math.round(cols * 1.08);

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = src;

    const buildGrid = () => {
      if (disposed || !img.complete || img.naturalWidth === 0) return;
      const off = document.createElement('canvas');
      off.width = cols;
      off.height = rows;
      const octx = off.getContext('2d');
      if (!octx) return;

      // Center-crop square/portrait aspect cleanly
      const scale = Math.max(cols / img.naturalWidth, rows / img.naturalHeight);
      const dw = img.naturalWidth * scale;
      const dh = img.naturalHeight * scale;
      const ox = (cols - dw) / 2;
      const oy = (rows - dh) / 2;
      octx.drawImage(img, ox, oy, dw, dh);

      const data = octx.getImageData(0, 0, cols, rows).data;
      cells.length = 0;
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const i = (y * cols + x) * 4;
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          const a = data[i + 3] / 255;
          // Perceived luminance with contrast S-curve so facial contours read sharply
          let lum = ((0.299 * r + 0.587 * g + 0.114 * b) / 255) * a;
          lum = Math.max(0, Math.min(1, (lum - 0.14) * 1.28));
          cells.push({ gx: x, gy: y, lum, dx: 0, dy: 0, vx: 0, vy: 0 });
        }
      }
      renderFrame();
    };

    const renderFrame = () => {
      if (disposed || !canvas) return;
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(220, rect.width || 340);
      const h = Math.max(236, rect.height || 365);
      const dpr = Math.min(2, window.devicePixelRatio || 1);

      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const isPaper = theme === 'paper';
      ctx.fillStyle = isPaper ? '#ede8de' : '#0c0b09';
      ctx.fillRect(0, 0, w, h);

      const cellW = w / cols;
      const cellH = h / rows;
      const fontSize = Math.max(7, Math.floor(Math.min(cellW, cellH) * 1.16));
      ctx.font = `600 ${fontSize}px "JetBrains Mono", ui-monospace, monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      const ptr = pointerRef.current;
      const radius = w * 0.24;
      let stillMoving = false;

      for (let i = 0; i < cells.length; i++) {
        const c = cells[i];
        const cx = (c.gx + 0.5) * cellW;
        const cy = (c.gy + 0.5) * cellH;

        let boost = 0;
        if (ptr.active) {
          const ddx = cx - ptr.x;
          const ddy = cy - ptr.y;
          const dist = Math.hypot(ddx, ddy);
          if (dist < radius && dist > 0.1) {
            const falloff = 1 - dist / radius;
            boost = falloff * falloff;
            const push = boost * 5.2;
            c.vx += (ddx / dist) * push * 0.24;
            c.vy += (ddy / dist) * push * 0.24;
          }
        }

        // Spring restore
        c.vx = (c.vx - c.dx * 0.18) * 0.76;
        c.vy = (c.vy - c.dy * 0.18) * 0.76;
        c.dx += c.vx;
        c.dy += c.vy;

        if (Math.abs(c.dx) > 0.06 || Math.abs(c.dy) > 0.06 || Math.abs(c.vx) > 0.04) {
          stillMoving = true;
        }

        const effectiveLum = isPaper
          ? Math.max(0, Math.min(1, 1 - c.lum + boost * 0.25))
          : Math.max(0, Math.min(1, c.lum + boost * 0.35));

        const rampIdx = Math.min(
          GLYPH_RAMP.length - 1,
          Math.floor(effectiveLum * GLYPH_RAMP.length)
        );
        const ch = GLYPH_RAMP[rampIdx];
        if (ch === ' ') continue;

        if (boost > 0.14) {
          ctx.fillStyle = isPaper ? '#9c3d10' : '#efb65a';
        } else if (isPaper) {
          const alpha = (0.2 + effectiveLum * 0.78).toFixed(2);
          ctx.fillStyle = `rgba(26, 22, 18, ${alpha})`;
        } else {
          const alpha = (0.16 + effectiveLum * 0.82).toFixed(2);
          ctx.fillStyle = `rgba(242, 236, 225, ${alpha})`;
        }

        ctx.fillText(ch, cx + c.dx, cy + c.dy);
      }

      if (stillMoving || ptr.active) {
        raf = window.requestAnimationFrame(renderFrame);
      } else {
        raf = 0;
      }
    };

    const kickLoop = () => {
      if (!raf && !disposed) {
        raf = window.requestAnimationFrame(renderFrame);
      }
    };

    img.onload = buildGrid;
    if (img.complete) buildGrid();

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointerRef.current.x = e.clientX - r.left;
      pointerRef.current.y = e.clientY - r.top;
      pointerRef.current.active = true;
      kickLoop();
    };
    const onLeave = () => {
      pointerRef.current.active = false;
      kickLoop();
    };

    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerleave', onLeave);
    window.addEventListener('resize', buildGrid);

    return () => {
      disposed = true;
      if (raf) window.cancelAnimationFrame(raf);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('resize', buildGrid);
    };
  }, [src, theme, cols]);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Interactive ASCII matrix portrait of Yashveer Shukla — move cursor to illuminate"
      className={`block h-full w-full cursor-crosshair select-none ${className}`}
    />
  );
});
