import React, { useEffect, useRef } from 'react';

export interface LifecycleStageSpec {
  index: number;
  code: string;
  shortLabel: string;
  pole: 'top' | 'right' | 'bottom' | 'left';
  title: string;
  detail: string;
  metricLabel: string;
  metricValue: string;
}

export const LIFECYCLE_STAGES: LifecycleStageSpec[] = [
  {
    index: 0,
    code: '01',
    shortLabel: 'VALIDATE',
    pole: 'top',
    title: 'Schema & Payload Boundary',
    detail: 'Rejects null or mistyped JSON with structured HTTP 400 errors instead of 500 crashes.',
    metricLabel: 'OpenELIS Java',
    metricValue: '4,447 files',
  },
  {
    index: 1,
    code: '02',
    shortLabel: 'INFER',
    pole: 'right',
    title: 'Bounded Local CPU Inference',
    detail: 'Runs EfficientNet-B0 on ONNX Runtime (~20.7 ms p50) behind a 55% confidence gate.',
    metricLabel: 'Local ONNX CPU',
    metricValue: '~21 ms',
  },
  {
    index: 2,
    code: '03',
    shortLabel: 'FALLBACK',
    pole: 'bottom',
    title: 'TTL Cache & Degrade Path',
    detail: 'Serves 15–30 min cached responses and 12-language Indic templates if APIs time out.',
    metricLabel: 'Indic languages',
    metricValue: '12 + Voice',
  },
  {
    index: 3,
    code: '04',
    shortLabel: 'VERIFY',
    pole: 'left',
    title: 'Automated CI Regression',
    detail: 'Gates every push on standalone MockMvc (8/8) and pytest (21/21) unit test suites.',
    metricLabel: 'MockMvc & Pytest',
    metricValue: '29 / 29 green',
  },
];

function shortestAngleDelta(from: number, to: number): number {
  let diff = ((to - from + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (diff < -Math.PI) diff += Math.PI * 2;
  return diff;
}

/**
 * 4-Stage Request-Lifecycle Telemetry Calibre (<canvas> + interactive cardinal bezel):
 * Signifies the 4 reliability gates of every backend request:
 *   01 VALIDATE (12:00) -> 02 INFER (03:00) -> 03 FALLBACK (06:00) -> 04 VERIFY (09:00)
 * Driven by scroll progress, auto-cycle, or direct click/hover, and paused automatically
 * offscreen via IntersectionObserver so idle background CPU = 0%.
 */
export const AstrolabeCanvas: React.FC<{
  theme: 'obsidian' | 'paper';
  activeStage: number;
  progressRef: React.MutableRefObject<number>;
  onSelectStage: (stageIdx: number) => void;
}> = React.memo(({ theme, activeStage, progressRef, onSelectStage }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const activeStageRef = useRef<number>(activeStage);
  activeStageRef.current = activeStage;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let size = 290;
    let dpr = 1;
    let raf = 0;
    let visible = false;

    // Spring-driven physical state
    const targetForStage = (idx: number) => -Math.PI / 2 + idx * (Math.PI / 2);
    let needleAngle = targetForStage(activeStageRef.current);
    let needleVel = 0;
    let ringPhase = 0;
    let arcProgress = (activeStageRef.current + 1) * 0.25;
    let pulsePhase = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      size = Math.min(252, Math.max(196, Math.floor(rect.width - 164)));
      dpr = Math.min(1.75, window.devicePixelRatio || 1);
      canvas.width = Math.round(size * dpr);
      canvas.height = Math.round(size * dpr);
      canvas.style.width = `${size}px`;
      canvas.style.height = `${size}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = () => {
      const stage = activeStageRef.current;
      const targetAngle = targetForStage(stage);

      if (reduced) {
        needleAngle = targetAngle;
        arcProgress = Math.max(progressRef.current, (stage + 1) * 0.25);
      } else {
        const force = shortestAngleDelta(needleAngle, targetAngle) * 0.11;
        needleVel = (needleVel + force) * 0.78;
        needleAngle += needleVel;

        const desiredArc =
          progressRef.current > 0.04 && progressRef.current < 0.98
            ? progressRef.current
            : (stage + 1) * 0.25;
        arcProgress += (desiredArc - arcProgress) * 0.12;
        ringPhase += 0.0045;
        pulsePhase += 0.055;
      }

      const cx = size / 2;
      const cy = size / 2;
      const rOuter = size * 0.44;
      const rMid = size * 0.32;
      const rInner = size * 0.165;

      const ink =
        theme === 'paper'
          ? 'rgba(28, 25, 21, 0.76)'
          : 'rgba(242, 236, 224, 0.82)';
      const muted =
        theme === 'paper'
          ? 'rgba(28, 25, 21, 0.36)'
          : 'rgba(242, 236, 224, 0.34)';
      const rule =
        theme === 'paper'
          ? 'rgba(28, 25, 21, 0.15)'
          : 'rgba(242, 236, 224, 0.15)';
      const accent =
        theme === 'paper'
          ? 'rgba(168, 84, 20, 0.96)'
          : 'rgba(226, 172, 84, 0.96)';
      const accentSoft =
        theme === 'paper'
          ? 'rgba(168, 84, 20, 0.2)'
          : 'rgba(226, 172, 84, 0.22)';

      ctx.clearRect(0, 0, size, size);

      // 1. Outer Bezel Track + Sweeping Progress Arc (12:00 clockwise)
      ctx.strokeStyle = rule;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = accent;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(
        cx,
        cy,
        rOuter,
        -Math.PI / 2,
        -Math.PI / 2 + Math.PI * 2 * Math.min(1, Math.max(0.04, arcProgress))
      );
      ctx.stroke();

      // 2. Vernier Degree Ticks (counter-drifting gently)
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(ringPhase * 0.55);
      ctx.lineWidth = 1;
      for (let i = 0; i < 72; i++) {
        const a = (i / 72) * Math.PI * 2;
        const major = i % 6 === 0;
        const len = major ? 8 : 4;
        ctx.strokeStyle = major ? muted : rule;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * (rOuter - len - 2), Math.sin(a) * (rOuter - len - 2));
        ctx.lineTo(Math.cos(a) * (rOuter - 2), Math.sin(a) * (rOuter - 2));
        ctx.stroke();
      }
      ctx.restore();

      // 3. Middle Dashed Orbit + Inscribed 4-Stage Reliability Diamond (fixed cardinal poles + subtle breathing)
      ctx.save();
      ctx.translate(cx, cy);
      ctx.strokeStyle = rule;
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 4]);
      ctx.beginPath();
      ctx.arc(0, 0, rMid, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // Subtle counter-rotating inner calibration square
      ctx.save();
      ctx.rotate(-ringPhase * 0.9);
      ctx.strokeStyle = rule;
      ctx.lineWidth = 0.85;
      ctx.beginPath();
      for (let k = 0; k < 4; k++) {
        const a = -Math.PI / 4 + (k / 4) * Math.PI * 2;
        const px = Math.cos(a) * (rMid * 0.84);
        const py = Math.sin(a) * (rMid * 0.84);
        if (k === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.stroke();
      ctx.restore();

      // Cardinal 4-Stage Diamond connecting 12:00 -> 03:00 -> 06:00 -> 09:00
      ctx.strokeStyle = accent;
      ctx.lineWidth = 1.15;
      ctx.beginPath();
      for (let k = 0; k < 4; k++) {
        const a = -Math.PI / 2 + (k / 4) * Math.PI * 2;
        const px = Math.cos(a) * rMid;
        const py = Math.sin(a) * rMid;
        if (k === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.stroke();

      // Draw the 4 Cardinal Gate Nodes + Active Pulsing Target Reticle
      for (let k = 0; k < 4; k++) {
        const a = -Math.PI / 2 + (k / 4) * Math.PI * 2;
        const px = Math.cos(a) * rMid;
        const py = Math.sin(a) * rMid;
        const isCurrent = k === stage;

        if (isCurrent) {
          const pulseR = 9 + Math.sin(pulsePhase) * 2.4;
          ctx.fillStyle = accentSoft;
          ctx.beginPath();
          ctx.arc(px, py, pulseR, 0, Math.PI * 2);
          ctx.fill();

          ctx.strokeStyle = accent;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.arc(px, py, 6.5, 0, Math.PI * 2);
          ctx.stroke();
        }

        ctx.fillStyle = isCurrent ? accent : ink;
        ctx.beginPath();
        ctx.arc(px, py, isCurrent ? 3.4 : 2.3, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // 4. Inner Hub Ring
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, rInner, 0, Math.PI * 2);
      ctx.stroke();

      // 5. Spring-Driven Vernier Needle
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(needleAngle);

      // Soft sector highlight cone behind needle
      ctx.fillStyle = accentSoft;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, rMid, -0.14, 0.14);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = accent;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-rInner * 0.55, 0);
      ctx.lineTo(rOuter * 0.88, 0);
      ctx.stroke();

      // Center pivot cap
      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.arc(0, 0, 3.5, 0, Math.PI * 2);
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
        raf = window.requestAnimationFrame(loop);
      } else if (reduced) {
        drawFrame();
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
  }, [theme, progressRef]);

  // Ensure reduced-motion mode still redraws when activeStage changes
  useEffect(() => {
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const canvas = canvasRef.current;
    if (canvas) {
      window.dispatchEvent(new Event('resize'));
    }
  }, [activeStage]);

  return (
    <div className="relative mx-auto flex w-full max-w-[420px] flex-col items-center justify-center py-3 select-none">
      {/* 12:00 Cardinal Gate Button */}
      <button
        type="button"
        onClick={() => onSelectStage(0)}
        onMouseEnter={() => onSelectStage(0)}
        className={`calibre-pole-pill mb-1.5 ${activeStage === 0 ? 'is-active' : ''}`}
      >
        <span className="num text-accent">01</span>
        <span>VALIDATE</span>
      </button>

      <div className="relative flex w-full items-center justify-center">
        {/* 09:00 Cardinal Gate Button */}
        <button
          type="button"
          onClick={() => onSelectStage(3)}
          onMouseEnter={() => onSelectStage(3)}
          className={`calibre-pole-pill absolute left-0 z-10 ${
            activeStage === 3 ? 'is-active' : ''
          }`}
        >
          <span className="num text-accent">04</span>
          <span className="hidden sm:inline">VERIFY</span>
        </button>

        <canvas ref={canvasRef} aria-hidden="true" />

        {/* 03:00 Cardinal Gate Button */}
        <button
          type="button"
          onClick={() => onSelectStage(1)}
          onMouseEnter={() => onSelectStage(1)}
          className={`calibre-pole-pill absolute right-0 z-10 ${
            activeStage === 1 ? 'is-active' : ''
          }`}
        >
          <span className="num text-accent">02</span>
          <span className="hidden sm:inline">INFER</span>
        </button>
      </div>

      {/* 06:00 Cardinal Gate Button */}
      <button
        type="button"
        onClick={() => onSelectStage(2)}
        onMouseEnter={() => onSelectStage(2)}
        className={`calibre-pole-pill mt-1.5 ${activeStage === 2 ? 'is-active' : ''}`}
      >
        <span className="num text-accent">03</span>
        <span>FALLBACK</span>
      </button>
    </div>
  );
});
