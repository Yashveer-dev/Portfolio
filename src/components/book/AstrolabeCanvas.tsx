import React, { useEffect, useRef } from 'react';

/**
 * Procedural Vernier Calibre (<canvas>):
 * Pauses automatically via IntersectionObserver and visibilitychange so it consumes
 * 0% CPU/GPU whenever scrolled offscreen or in a background tab.
 */
export const AstrolabeCanvas: React.FC<{ theme: 'obsidian' | 'paper' }> =
  React.memo(({ theme }) => {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);

    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      let size = 300;
      let dpr = 1;
      let raf = 0;
      let angle = 0;
      let targetVel = 0;
      let lastScroll = window.scrollY;
      let visible = false;

      const resize = () => {
        const parent = canvas.parentElement;
        if (!parent) return;
        const rect = parent.getBoundingClientRect();
        size = Math.min(340, Math.max(220, Math.floor(rect.width)));
        dpr = Math.min(1.5, window.devicePixelRatio || 1);
        canvas.width = Math.round(size * dpr);
        canvas.height = Math.round(size * dpr);
        canvas.style.width = `${size}px`;
        canvas.style.height = `${size}px`;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };

      const drawFrame = () => {
        const curScroll = window.scrollY;
        const delta = curScroll - lastScroll;
        lastScroll = curScroll;
        targetVel += (delta * 0.0025 - targetVel) * 0.12;
        angle += 0.0035 + targetVel;

        const cx = size / 2;
        const cy = size / 2;
        const rOuter = size * 0.45;
        const rMid = size * 0.33;
        const rInner = size * 0.19;

        const ink =
          theme === 'paper'
            ? 'rgba(28, 25, 21, 0.72)'
            : 'rgba(242, 236, 224, 0.78)';
        const rule =
          theme === 'paper'
            ? 'rgba(28, 25, 21, 0.18)'
            : 'rgba(242, 236, 224, 0.16)';
        const accent =
          theme === 'paper'
            ? 'rgba(168, 84, 20, 0.92)'
            : 'rgba(226, 172, 84, 0.92)';

        ctx.clearRect(0, 0, size, size);

        ctx.strokeStyle = rule;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.stroke();

        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(angle * 0.6);
        for (let i = 0; i < 72; i++) {
          const a = (i / 72) * Math.PI * 2;
          const major = i % 6 === 0;
          const len = major ? 9 : 4;
          ctx.strokeStyle = i === 0 ? accent : major ? ink : rule;
          ctx.beginPath();
          ctx.moveTo(Math.cos(a) * (rOuter - len), Math.sin(a) * (rOuter - len));
          ctx.lineTo(Math.cos(a) * rOuter, Math.sin(a) * rOuter);
          ctx.stroke();
        }
        ctx.restore();

        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(-angle * 1.15);
        ctx.strokeStyle = rule;
        ctx.setLineDash([3, 4]);
        ctx.beginPath();
        ctx.arc(0, 0, rMid, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.strokeStyle = accent;
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        for (let k = 0; k < 4; k++) {
          const a = (k / 4) * Math.PI * 2;
          const px = Math.cos(a) * rMid;
          const py = Math.sin(a) * rMid;
          if (k === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
        ctx.restore();

        ctx.strokeStyle = ink;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(cx, cy, rInner, 0, Math.PI * 2);
        ctx.stroke();

        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(angle * 1.8);
        ctx.strokeStyle = accent;
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.moveTo(-rInner * 0.6, 0);
        ctx.lineTo(rOuter * 0.92, 0);
        ctx.stroke();

        ctx.fillStyle = accent;
        ctx.beginPath();
        ctx.arc(0, 0, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      };

      const loop = () => {
        if (!visible || document.hidden || reduced) {
          raf = 0;
          return;
        }
        drawFrame();
        raf = window.requestAnimationFrame(loop);
      };

      const start = () => {
        if (!raf && visible && !document.hidden && !reduced) {
          lastScroll = window.scrollY;
          raf = window.requestAnimationFrame(loop);
        }
      };

      const stop = () => {
        if (raf) {
          window.cancelAnimationFrame(raf);
          raf = 0;
        }
      };

      resize();
      drawFrame();

      const io = new IntersectionObserver(
        (entries) => {
          visible = Boolean(entries[0]?.isIntersecting);
          if (visible) start();
          else stop();
        },
        { threshold: 0 }
      );
      io.observe(canvas);

      const onVis = () => {
        if (document.hidden) stop();
        else start();
      };

      window.addEventListener('resize', resize, { passive: true });
      document.addEventListener('visibilitychange', onVis);
      return () => {
        io.disconnect();
        window.removeEventListener('resize', resize);
        document.removeEventListener('visibilitychange', onVis);
        stop();
      };
    }, [theme]);

    return (
      <div className="flex flex-col items-center justify-center">
        <canvas ref={canvasRef} aria-hidden="true" />
      </div>
    );
  });
