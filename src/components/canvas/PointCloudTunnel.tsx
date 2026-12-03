import React, { useEffect, useMemo, useRef } from 'react';
import { subscribeSpatialFrame } from '../../engine/spatialStore';

interface StarDot {
  x: number;
  y: number;
  r: number;
  tier: 0 | 1;
}

/**
 * Pure GPU-Composited Peripheral Depth Field (ZERO 2D Canvas CPU paint & ZERO texture uploads!):
 * Renders two static peripheral SVG starfield layers once at mount and scales them exclusively
 * on the GPU compositor via `transform: scale3d(...)` -> 0.00ms main-thread paint cost!
 */
export const PointCloudTunnel: React.FC<{ active: boolean }> = React.memo(({ active }) => {
  const nearLayerRef = useRef<SVGSVGElement | null>(null);
  const farLayerRef = useRef<SVGSVGElement | null>(null);

  const { nearDots, farDots } = useMemo(() => {
    const near: StarDot[] = [];
    const far: StarDot[] = [];
    let seed = 827716;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };

    for (let i = 0; i < 110; i++) {
      const angle = rand() * Math.PI * 2;
      // Peripheral annulus: leaves central reading column pure undisturbed obsidian
      const radius = 34 + rand() * 34;
      const x = 50 + Math.cos(angle) * radius * 1.15;
      const y = 50 + Math.sin(angle) * radius * 0.95;
      if (x < 2 || x > 98 || y < 2 || y > 98) continue;
      const item: StarDot = {
        x: Number(x.toFixed(2)),
        y: Number(y.toFixed(2)),
        r: rand() > 0.6 ? 0.14 : 0.1,
        tier: i % 2 === 0 ? 0 : 1,
      };
      if (i % 2 === 0) near.push(item);
      else far.push(item);
    }
    return { nearDots: near, farDots: far };
  }, []);

  useEffect(() => {
    if (!active) return;
    const unsub = subscribeSpatialFrame((progress) => {
      // Looping subtle optical Z expansion purely on GPU compositor
      const cycleA = (progress * 2.5) % 1;
      const cycleB = (progress * 2.5 + 0.5) % 1;

      if (nearLayerRef.current) {
        const sA = 0.88 + cycleA * 0.28;
        const opA = Math.sin(cycleA * Math.PI) * 0.85;
        nearLayerRef.current.style.transform = `scale3d(${sA.toFixed(4)}, ${sA.toFixed(4)}, 1)`;
        nearLayerRef.current.style.opacity = opA.toFixed(3);
      }
      if (farLayerRef.current) {
        const sB = 0.88 + cycleB * 0.28;
        const opB = Math.sin(cycleB * Math.PI) * 0.7;
        farLayerRef.current.style.transform = `scale3d(${sB.toFixed(4)}, ${sB.toFixed(4)}, 1)`;
        farLayerRef.current.style.opacity = opB.toFixed(3);
      }
    });
    return unsub;
  }, [active]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden"
      style={{ zIndex: 0 }}
    >
      <svg
        ref={nearLayerRef}
        viewBox="0 0 100 100"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        style={{ willChange: active ? 'transform, opacity' : 'auto', opacity: 0.45 }}
      >
        {nearDots.map((d, idx) => (
          <circle
            key={idx}
            cx={d.x}
            cy={d.y}
            r={d.r}
            fill="var(--point-hi)"
          />
        ))}
      </svg>
      <svg
        ref={farLayerRef}
        viewBox="0 0 100 100"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        style={{ willChange: active ? 'transform, opacity' : 'auto', opacity: 0.35 }}
      >
        {farDots.map((d, idx) => (
          <circle
            key={idx}
            cx={d.x}
            cy={d.y}
            r={d.r}
            fill="var(--point-mid)"
          />
        ))}
      </svg>
    </div>
  );
});
