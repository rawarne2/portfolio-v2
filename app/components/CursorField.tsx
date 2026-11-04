'use client';

import React, { useEffect, useRef, useState } from 'react';

/*
 * "Iron filings" across the whole page background.
 *
 * A fixed grid of hairline dots (pure CSS, always present) spans the full
 * viewport behind the section panels. With a fine pointer on tablet-width and
 * up, a 2D canvas on top turns the dots near the cursor into short needles
 * aligned with the field lines of a magnet whose axis follows the direction
 * the pointer moves. Needles swing as you move and relax back to dots when you
 * stop or move onto a panel, the nav, a control or the chat.
 *
 * Budget: one canvas, DPR capped at 2, flat strokes batched into a handful of
 * paths per frame, no blur/filters. The rAF loop only runs while something is
 * changing and stops when the field settles or the tab is hidden.
 */

/** Grid pitch in CSS px. The CSS dot layer and the canvas share it. */
export const GRID = 24;
/** Influence radius of the cursor in CSS px. */
export const RADIUS = 210;
/** Below this width the page is phone-sized: static grid only. */
export const MIN_WIDTH = 768;
export const ENABLE_QUERY = `(pointer: fine) and (prefers-reduced-motion: no-preference) and (min-width: ${MIN_WIDTH}px)`;

/** Pointer targets that count as "content": the field switches off over them. */
const CONTENT_SELECTOR =
  '[data-field-block], header, [role="dialog"], a, button, input, textarea';

const LEVELS = 8;

/**
 * Field direction (radians) at offset (dx, dy) from a magnetic dipole with
 * unit moment (mx, my): B ∝ 3(m·r̂)r̂ − m. Filings are undirected, so callers
 * treat the result modulo π.
 */
export function dipoleAngle(dx: number, dy: number, mx: number, my: number) {
  const r = Math.hypot(dx, dy) || 1;
  const ux = dx / r;
  const uy = dy / r;
  const dot = mx * ux + my * uy;
  return Math.atan2(3 * dot * uy - my, 3 * dot * ux - mx);
}

/** Smoothstep falloff: 1 at the cursor, 0 at `radius` and beyond. */
export function falloff(distance: number, radius = RADIUS) {
  if (distance >= radius) return 0;
  const t = 1 - distance / radius;
  return t * t * (3 - 2 * t);
}

/** Shortest signed turn from `from` to `to` for lines (period π). */
export function angleDelta(from: number, to: number) {
  let delta = (to - from) % Math.PI;
  if (delta > Math.PI / 2) delta -= Math.PI;
  if (delta < -Math.PI / 2) delta += Math.PI;
  return delta;
}

type RGB = [number, number, number];

const readToken = (name: string, fallback: RGB): RGB => {
  const raw = getComputedStyle(document.documentElement)
    .getPropertyValue(`--color-${name}`)
    .trim()
    .split(/\s+/)
    .map(Number);
  return raw.length === 3 && raw.every((n) => Number.isFinite(n))
    ? (raw as RGB)
    : fallback;
};

const mix = (a: RGB, b: RGB, t: number) =>
  `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(' ')})`;

export default function CursorField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [enabled, setEnabled] = useState(false);

  // decide on the client only: SSR always renders the static dot layer
  useEffect(() => {
    const query = window.matchMedia(ENABLE_QUERY);
    const update = () => setEnabled(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const hairline = readToken('hairline', [37, 42, 55]);
    const link = readToken('link', [76, 154, 255]);
    const signalRgb = readToken('signal', [255, 90, 54]);
    // flat colour steps from hairline (resting dot) to link blue, with the
    // innermost ring warming to signal orange right at the cursor
    const signal = `rgb(${signalRgb.join(' ')})`;
    const strokeColors = Array.from({ length: LEVELS }, (_, i) =>
      i === LEVELS - 1
        ? mix(link, signalRgb, 0.75)
        : mix(hairline, link, (i + 1) / (LEVELS - 1)),
    );

    let width = 0;
    let height = 0;
    let cols = 0;
    let rows = 0;
    let angle = new Float32Array(0);
    let strength = new Float32Array(0);
    let buckets: Int32Array[] = [];
    let bucketCounts = new Int32Array(LEVELS);

    let pointerX = -1e4;
    let pointerY = -1e4;
    let active = false;
    // dipole axis, eased toward the pointer's direction of travel
    let momentX = 0;
    let momentY = 1;
    let hotspot = 0;

    let frameId = 0;
    let running = false;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      // client size excludes the scrollbar, matching the fixed CSS layer, so
      // needles land exactly on the CSS dots
      width = document.documentElement.clientWidth || window.innerWidth;
      height = document.documentElement.clientHeight || window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.lineCap = 'round';
      ctx.lineWidth = 1;
      cols = Math.ceil(width / GRID);
      rows = Math.ceil(height / GRID);
      angle = new Float32Array(cols * rows);
      strength = new Float32Array(cols * rows);
      buckets = Array.from(
        { length: LEVELS },
        () => new Int32Array(cols * rows),
      );
      bucketCounts = new Int32Array(LEVELS);
      wake();
    };

    const frame = () => {
      frameId = 0;
      let change = 0;
      bucketCounts.fill(0);

      for (let row = 0; row < rows; row++) {
        const cy = (row + 0.5) * GRID;
        for (let col = 0; col < cols; col++) {
          const cx = (col + 0.5) * GRID;
          const index = row * cols + col;
          let target = 0;

          if (active) {
            const dx = cx - pointerX;
            const dy = cy - pointerY;
            if (Math.abs(dx) < RADIUS && Math.abs(dy) < RADIUS) {
              target = falloff(Math.hypot(dx, dy));
              if (target > 0) {
                const turn = angleDelta(
                  angle[index],
                  dipoleAngle(dx, dy, momentX, momentY),
                );
                // a resting dot snaps to the field; a live needle swings
                angle[index] += strength[index] < 0.02 ? turn : turn * 0.2;
                change = Math.max(change, Math.abs(turn) * strength[index]);
              }
            }
          }

          const current = strength[index];
          // quick attack, slow release: moving leaves a fading wake
          let next =
            current + (target - current) * (target > current ? 0.25 : 0.06);
          if (next < 0.01 && target === 0) next = 0;
          strength[index] = next;
          change = Math.max(change, Math.abs(next - current));

          if (next > 0) {
            const level = Math.min(LEVELS - 1, Math.floor(next * LEVELS));
            buckets[level][bucketCounts[level]++] = index;
          }
        }
      }

      const hotspotTarget = active ? 1 : 0;
      const hotspotNext = hotspot + (hotspotTarget - hotspot) * 0.2;
      change = Math.max(change, Math.abs(hotspotNext - hotspot));
      hotspot =
        Math.abs(hotspotNext - hotspotTarget) < 0.01
          ? hotspotTarget
          : hotspotNext;

      ctx.clearRect(0, 0, width, height);
      for (let level = 0; level < LEVELS; level++) {
        const count = bucketCounts[level];
        if (count === 0) continue;
        ctx.beginPath();
        for (let i = 0; i < count; i++) {
          const index = buckets[level][i];
          const cx = ((index % cols) + 0.5) * GRID;
          const cy = (Math.floor(index / cols) + 0.5) * GRID;
          const half = Math.max(1, GRID * 0.42 * strength[index]);
          const ux = Math.cos(angle[index]) * half;
          const uy = Math.sin(angle[index]) * half;
          ctx.moveTo(cx - ux, cy - uy);
          ctx.lineTo(cx + ux, cy + uy);
        }
        ctx.strokeStyle = strokeColors[level];
        ctx.stroke();
      }

      if (hotspot > 0) {
        ctx.globalAlpha = hotspot;
        ctx.fillStyle = signal;
        ctx.beginPath();
        ctx.arc(pointerX, pointerY, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      // settled: leave the last frame on the canvas and stop the loop
      if (change > 0.002) {
        frameId = requestAnimationFrame(frame);
      } else {
        running = false;
      }
    };

    function wake() {
      if (running || document.hidden) return;
      running = true;
      frameId = requestAnimationFrame(frame);
    }

    let pointerKnown = false;

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') {
        // switching to touch on a hybrid device: clear the mouse's field
        pointerKnown = false;
        deactivate();
        return;
      }
      pointerKnown = true;
      const dx = event.clientX - pointerX;
      const dy = event.clientY - pointerY;
      const speed = Math.hypot(dx, dy);
      if (speed > 1 && speed < 400) {
        const mx = momentX * 0.85 + (dx / speed) * 0.15;
        const my = momentY * 0.85 + (dy / speed) * 0.15;
        const length = Math.hypot(mx, my) || 1;
        momentX = mx / length;
        momentY = my / length;
      }
      pointerX = event.clientX;
      pointerY = event.clientY;
      const target = event.target as Element | null;
      active = !target?.closest?.(CONTENT_SELECTOR);
      wake();
    };

    function deactivate() {
      active = false;
      wake();
    }

    // scrolling moves panels under a still mouse: re-check what's under it
    const handleScroll = () => {
      if (!pointerKnown) return;
      const under = document.elementFromPoint(pointerX, pointerY);
      const next = !under?.closest?.(CONTENT_SELECTOR);
      if (next !== active) {
        active = next;
        wake();
      }
    };

    const handleMouseOut = (event: MouseEvent) => {
      // relatedTarget is null when the pointer leaves the window
      if (!event.relatedTarget) {
        pointerKnown = false;
        deactivate();
      }
    };

    const handleVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(frameId);
        frameId = 0;
        running = false;
        active = false;
        // come back to a calm grid rather than a frozen mid-swing frame
        strength.fill(0);
        hotspot = 0;
        ctx.clearRect(0, 0, width, height);
      }
    };

    let resizeFrame = 0;
    const handleResize = () => {
      cancelAnimationFrame(resizeFrame);
      resizeFrame = requestAnimationFrame(resize);
    };

    resize();
    document.addEventListener('pointermove', handlePointerMove, {
      passive: true,
    });
    document.addEventListener('mouseout', handleMouseOut);
    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('blur', deactivate);
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(frameId);
      cancelAnimationFrame(resizeFrame);
      document.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseout', handleMouseOut);
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('blur', deactivate);
      window.removeEventListener('resize', handleResize);
    };
  }, [enabled]);

  return (
    <div
      aria-hidden
      data-testid='cursor-field'
      className='pointer-events-none fixed inset-0 -z-10'
    >
      <div
        className='field-dots absolute inset-0'
        style={{
          maskSize: `${GRID}px ${GRID}px`,
          WebkitMaskSize: `${GRID}px ${GRID}px`,
        }}
      />
      {enabled && (
        <canvas ref={canvasRef} className='absolute inset-0 h-full w-full' />
      )}
    </div>
  );
}
