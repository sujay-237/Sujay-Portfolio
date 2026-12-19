import { useEffect, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';

interface StarNode {
  x: number;
  y: number;
  z: number; // depth 0.3..1.0 for scroll parallax
  vx: number;
  vy: number;
  r: number;
  gold: boolean;
}

const AmbientFieldCanvas = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    let width = 0;
    let height = 0;
    let nodes: StarNode[] = [];
    const pointer = { x: -9999, y: -9999, tx: -9999, ty: -9999 };
    let scrollY = window.scrollY;

    const seed = () => {
      const count = width < 768 ? 36 : 72;
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        z: 0.35 + Math.random() * 0.65,
        vx: (Math.random() - 0.5) * 0.22,
        vy: -0.08 - Math.random() * 0.16,
        r: 1.1 + Math.random() * 1.9,
        gold: Math.random() > 0.58,
      }));
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
    };

    const onMove = (e: MouseEvent) => {
      pointer.tx = e.clientX;
      pointer.ty = e.clientY;
    };
    const onScroll = () => {
      scrollY = window.scrollY;
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    const isDark = theme === 'dark';
    const jadeRGB = isDark ? '44, 224, 176' : '11, 110, 91';
    const goldRGB = isDark ? '232, 189, 112' : '182, 129, 45';

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      if (pointer.tx > -5000) {
        if (pointer.x < -5000) {
          pointer.x = pointer.tx;
          pointer.y = pointer.ty;
        } else {
          pointer.x += (pointer.tx - pointer.x) * 0.08;
          pointer.y += (pointer.ty - pointer.y) * 0.08;
        }

        // Soft ambient cursor bloom
        const bloom = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 260);
        bloom.addColorStop(0, `rgba(${jadeRGB}, ${isDark ? 0.1 : 0.075})`);
        bloom.addColorStop(0.55, `rgba(${goldRGB}, ${isDark ? 0.045 : 0.035})`);
        bloom.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = bloom;
        ctx.fillRect(0, 0, width, height);
      }

      // Compute parallax-shifted coordinates and draw subtle living constellation
      const rendered: { px: number; py: number; n: StarNode }[] = [];
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (!reduced) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < -20) n.x = width + 20;
          if (n.x > width + 20) n.x = -20;
          if (n.y < -20) n.y = height + 20;
          if (n.y > height + 20) n.y = -20;
        }
        // Smooth scroll parallax wrap so particles glide with scroll depth
        const py = (((n.y - scrollY * 0.14 * n.z) % (height + 40)) + (height + 40)) % (height + 40) - 20;
        rendered.push({ px: n.x, py, n });
      }

      // Connect nearby particles softly
      for (let i = 0; i < rendered.length; i++) {
        const a = rendered[i];
        const ptrDist = Math.hypot(a.px - pointer.x, a.py - pointer.y);
        const nearPtr = ptrDist < 200 ? 1 - ptrDist / 200 : 0;

        for (let j = i + 1; j < rendered.length; j++) {
          const b = rendered[j];
          const d = Math.hypot(a.px - b.px, a.py - b.py);
          if (d < 135) {
            const alpha = (1 - d / 135) * ((isDark ? 0.12 : 0.09) + nearPtr * 0.22);
            ctx.beginPath();
            ctx.moveTo(a.px, a.py);
            ctx.lineTo(b.px, b.py);
            ctx.strokeStyle = a.n.gold
              ? `rgba(${goldRGB}, ${alpha.toFixed(3)})`
              : `rgba(${jadeRGB}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }

        ctx.beginPath();
        ctx.arc(a.px, a.py, a.n.r + nearPtr * 1.8, 0, Math.PI * 2);
        const dotAlpha = (isDark ? 0.26 : 0.22) + a.n.z * 0.25 + nearPtr * 0.45;
        ctx.fillStyle = a.n.gold
          ? `rgba(${goldRGB}, ${Math.min(1, dotAlpha).toFixed(3)})`
          : `rgba(${jadeRGB}, ${Math.min(1, dotAlpha).toFixed(3)})`;
        ctx.fill();
      }

      if (!reduced) {
        raf = window.requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('scroll', onScroll);
    };
  }, [theme]);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Drifting Luxury Mesh Aurora Orbs */}
      <div
        className="aurora-orb-a absolute -left-32 -top-28 h-[560px] w-[560px] rounded-full opacity-55 blur-[120px] dark:opacity-40"
        style={{
          background:
            'radial-gradient(circle, var(--accent-jade-soft) 0%, var(--accent-gold-soft) 48%, transparent 74%)',
        }}
      />
      <div
        className="aurora-orb-b absolute -bottom-36 -right-24 h-[620px] w-[620px] rounded-full opacity-55 blur-[130px] dark:opacity-35"
        style={{
          background:
            'radial-gradient(circle, var(--accent-gold-soft) 0%, var(--accent-jade-soft) 52%, transparent 74%)',
        }}
      />
      <div className="noise-layer absolute inset-0 opacity-70" />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
};

export default AmbientFieldCanvas;
