import { CHAMBERS } from '../data/engineeringData';

export type ViewMode = 'spatial' | 'flat';

export const Z_STEP = 1200;
export const MAX_CHAMBER_INDEX = CHAMBERS.length - 1;
export const TOTAL_Z_SPAN = Z_STEP * MAX_CHAMBER_INDEX;

export interface SpatialTelemetry {
  targetProgress: number;   // 0..1 raw native scrollY / maxScroll
  progress: number;         // 0..1 framerate-independent smoothed Z progress
  cameraZ: number;          // 0..6000 virtual camera travel
  activeChamber: number;    // 0..5 nearest chamber
}

export const spatialState: SpatialTelemetry = {
  targetProgress: 0,
  progress: 0,
  cameraZ: 0,
  activeChamber: 0,
};

type FrameSubscriber = (progress: number) => void;
const frameSubscribers = new Set<FrameSubscriber>();

export function subscribeSpatialFrame(fn: FrameSubscriber): () => void {
  frameSubscribers.add(fn);
  return () => {
    frameSubscribers.delete(fn);
  };
}

function broadcast(progress: number): void {
  spatialState.progress = progress;
  spatialState.cameraZ = progress * TOTAL_Z_SPAN;
  spatialState.activeChamber = Math.max(
    0,
    Math.min(MAX_CHAMBER_INDEX, Math.round(progress * MAX_CHAMBER_INDEX))
  );
  frameSubscribers.forEach((fn) => fn(progress));
}

/**
 * 100% Native Compositor Scroll + Framerate-Independent Exponential Z-Follower:
 * - NEVER calls preventDefault() on wheel or touchpad -> zero OS input lag, full 120Hz/144Hz/240Hz native inertia!
 * - Uses dt-normalized smoothing `1 - Math.exp(-18 * dt)` -> silky Z-glide on discrete mousewheels AND instant trackpad feel.
 * - Automatically halts rAF only AFTER progress has converged within 0.00003 of targetProgress (zero mid-glide stutter!).
 */
export function attachSpatialScroll(enabled: boolean): () => void {
  if (typeof window === 'undefined') return () => {};
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);

  const readRaw = () => {
    return Math.max(0, Math.min(1, window.scrollY / maxScroll));
  };

  const onResize = () => {
    maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    spatialState.targetProgress = readRaw();
    if (!enabled || reduced) {
      broadcast(spatialState.targetProgress);
    } else {
      wake();
    }
  };

  if (!enabled || reduced) {
    const onNative = () => {
      const p = readRaw();
      spatialState.targetProgress = p;
      broadcast(p);
    };
    window.addEventListener('scroll', onNative, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    onNative();
    return () => {
      window.removeEventListener('scroll', onNative);
      window.removeEventListener('resize', onResize);
    };
  }

  let rafId = 0;
  let running = false;
  let lastTime = 0;

  const tick = (now: number) => {
    const dt = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 1 / 120;
    lastTime = now;

    const target = spatialState.targetProgress;
    const current = spatialState.progress;
    const diff = target - current;

    if (Math.abs(diff) < 0.00003) {
      broadcast(target);
      delete document.documentElement.dataset.scrolling;
      running = false;
      rafId = 0;
      lastTime = 0;
      return;
    }

    // Framerate-independent exponential smoothing (~55ms time constant: liquid on wheel ticks, crisp on trackpad)
    const alpha = 1 - Math.exp(-20 * dt);
    const next = current + diff * alpha;
    broadcast(next);
    rafId = window.requestAnimationFrame(tick);
  };

  function wake() {
    if (!running) {
      running = true;
      lastTime = 0;
      document.documentElement.dataset.scrolling = 'true';
      rafId = window.requestAnimationFrame(tick);
    }
  }

  const onScroll = () => {
    spatialState.targetProgress = readRaw();
    wake();
  };

  // Sync initial position without lag
  const initial = readRaw();
  spatialState.targetProgress = initial;
  broadcast(initial);

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onResize, { passive: true });

  return () => {
    if (rafId) window.cancelAnimationFrame(rafId);
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', onResize);
  };
}

export function jumpToChamber(index: number, mode: ViewMode): void {
  if (typeof window === 'undefined') return;
  const clamped = Math.max(0, Math.min(MAX_CHAMBER_INDEX, index));

  if (mode === 'flat') {
    const targetEl = document.getElementById(CHAMBERS[clamped].anchorId);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    return;
  }

  const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const targetY = (clamped / MAX_CHAMBER_INDEX) * maxScroll;
  window.scrollTo({ top: targetY, behavior: 'smooth' });
}
