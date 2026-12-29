import React, { useEffect, useRef } from 'react';

interface Trail {
  lane: number;
  z: number;
  length: number;
  speed: number;
  color: string;
  height: number;
}

const FAR = 60;
const NEAR = 0.9;
const HEADLIGHTS = ['255,244,220', '255,214,140', '255,196,61'];
const TAILLIGHTS = ['255,86,58', '232,58,44'];

const makeTrail = (z: number): Trail => {
  const oncoming = Math.random() < 0.6;
  const lanes = oncoming ? [-9.5, -6.6, -3.7] : [3.7, 6.6, 9.5];
  const palette = oncoming ? HEADLIGHTS : TAILLIGHTS;
  return {
    lane: lanes[Math.floor(Math.random() * lanes.length)] + (Math.random() - 0.5) * 1.5,
    z,
    length: 3 + Math.random() * 11,
    speed: (oncoming ? 1 : -0.7) * (9 + Math.random() * 9),
    color: palette[Math.floor(Math.random() * palette.length)],
    height: 1.35 + Math.random() * 0.75,
  };
};

/** Long-exposure night highway. Scrolling makes the traffic run faster. */
export const NightRoad: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let frame = 0;
    let last = 0;
    let visible = true;
    let boost = 0;
    let lastScroll = window.scrollY;
    let dash = 0;
    let pointer = 0;
    let pointerEased = 0;
    const trails = Array.from({ length: 84 }, () => makeTrail(NEAR + Math.random() * FAR));

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const wide = width >= 1024;
      const vx = width * (wide ? 0.72 : 0.6) + pointerEased * 26;
      const vy = height * (wide ? 0.42 : 0.56);
      const focal = Math.max(width, 900) * 0.17;
      const px = (x: number, z: number) => vx + (x * focal) / z;
      const py = (h: number, z: number) => vy + (h * focal) / z;
      ctx.lineCap = 'round';

      const line = (x: number, h: number, z0: number, z1: number, rgb: string, alpha: number, w: number) => {
        const a = Math.max(NEAR, z0);
        const b = Math.min(FAR, z1);
        if (b <= a) return;
        const x0 = px(x, a);
        const y0 = py(h, a);
        const x1 = px(x, b);
        const y1 = py(h, b);
        const g = ctx.createLinearGradient(x0, y0, x1, y1);
        g.addColorStop(0, `rgba(${rgb},${alpha})`);
        // Most of a near trail is off screen, so keep it bright until close to its far end.
        g.addColorStop(0.8, `rgba(${rgb},${alpha * 0.85})`);
        g.addColorStop(1, `rgba(${rgb},0)`);
        ctx.strokeStyle = g;
        ctx.lineWidth = Math.min(6, Math.max(0.6, (w * focal) / a / 60));
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
        ctx.stroke();
      };

      // Road edges and the amber centre line
      line(-12, 2.4, NEAR, FAR, '238,240,242', 0.22, 2);
      line(12, 2.4, NEAR, FAR, '238,240,242', 0.22, 2);
      for (let z = NEAR - dash; z < FAR; z += 5) line(0, 2.4, z, z + 2.6, '255,196,61', 0.85, 4);

      for (const t of trails) {
        const fade = Math.min(1, (FAR - t.z) / 18);
        line(t.lane, t.height, t.z, t.z + t.length, t.color, 0.72 * fade, 2.2);
        line(t.lane + 0.75, t.height, t.z, t.z + t.length, t.color, 0.5 * fade, 2.2);
      }
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const scroll = window.scrollY;
      boost += (Math.min(5, Math.abs(scroll - lastScroll) / 9) - boost) * 0.08;
      lastScroll = scroll;
      pointerEased += (pointer - pointerEased) * 0.05;
      const pace = 1 + boost;
      dash = (dash + dt * 9 * pace) % 5;
      for (const t of trails) {
        t.z -= t.speed * dt * pace;
        if (t.z + t.length < NEAR) Object.assign(t, makeTrail(FAR));
        else if (t.z > FAR) Object.assign(t, makeTrail(FAR), { z: t.speed < 0 ? NEAR - 4 : FAR });
      }
      draw();
      frame = requestAnimationFrame(tick);
    };

    const start = () => {
      cancelAnimationFrame(frame);
      if (reduce || !visible || document.hidden) return;
      last = performance.now();
      lastScroll = window.scrollY;
      frame = requestAnimationFrame(tick);
    };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.75);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw();
    };

    const onPointer = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') pointer = -(e.clientX / window.innerWidth - 0.5) * 2;
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    const viewObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      start();
    });
    viewObserver.observe(canvas);
    window.addEventListener('pointermove', onPointer, { passive: true });
    document.addEventListener('visibilitychange', start);

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      viewObserver.disconnect();
      window.removeEventListener('pointermove', onPointer);
      document.removeEventListener('visibilitychange', start);
    };
  }, []);

  return <canvas ref={canvasRef} className="k-road" aria-hidden="true" />;
};
