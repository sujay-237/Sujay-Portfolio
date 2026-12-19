import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, Monitor, Terminal } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import {
  CAPABILITY_PILLARS,
  KALI_WORKBENCH,
  WINDOWS_WORKBENCH,
} from '../data/siteData';

const SignalOscilloscope = ({ seed }: { seed: number }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    let t = seed * 1.7;

    const isDark = theme === 'dark';
    const jade = isDark ? '#2CE0B0' : '#0B6E5B';
    const gold = isDark ? '#E8BD70' : '#B6812D';

    const draw = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }

      ctx.clearRect(0, 0, w, h);

      // Baseline grid
      ctx.strokeStyle = isDark ? 'rgba(244,241,234,0.08)' : 'rgba(16,21,24,0.08)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, h / 2);
      ctx.lineTo(w, h / 2);
      ctx.stroke();

      // Secondary harmonic gold trace
      ctx.beginPath();
      const freqB = 0.022 + (seed % 4) * 0.004;
      for (let x = 0; x <= w; x += 3) {
        const env = Math.sin((x / w) * Math.PI);
        const y = h / 2 + Math.sin(x * freqB - t * 2.1) * (h * 0.24) * env;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = gold;
      ctx.globalAlpha = 0.45;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Primary jade signal trace
      ctx.beginPath();
      const freqA = 0.032 + (seed % 5) * 0.005;
      for (let x = 0; x <= w; x += 2) {
        const env = Math.sin((x / w) * Math.PI);
        const pulse =
          Math.sin(x * freqA + t * 3.1) * 0.65 +
          Math.sin(x * freqA * 2.4 - t * 4.2) * 0.35;
        const y = h / 2 + pulse * (h * 0.34) * env;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = jade;
      ctx.globalAlpha = 0.95;
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.globalAlpha = 1;

      if (!reduced) {
        t += 0.025;
        raf = window.requestAnimationFrame(draw);
      }
    };

    draw();
    return () => window.cancelAnimationFrame(raf);
  }, [seed, theme]);

  return <canvas ref={canvasRef} className="h-20 w-full" aria-hidden />;
};

const ArsenalSection = () => {
  const [osMode, setOsMode] = useState<'kali' | 'windows'>('kali');
  const [selectedIdx, setSelectedIdx] = useState(0);

  const tools = osMode === 'kali' ? KALI_WORKBENCH : WINDOWS_WORKBENCH;
  const activeTool = tools[selectedIdx] ?? tools[0];

  const handleOsSwitch = (next: 'kali' | 'windows') => {
    setOsMode(next);
    setSelectedIdx(0);
  };

  return (
    <section id="arsenal" className="relative z-10 w-full py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.65 }}
          className="mb-14 flex items-center gap-4"
        >
          <span className="font-mono text-xs font-bold tracking-[0.26em] text-jade">03</span>
          <div className="h-px flex-1 bg-line-strong" />
          <span className="font-mono text-xs uppercase tracking-[0.26em] text-ink-3">
            Dual-OS Command Workbench &amp; Arsenal
          </span>
        </motion.div>

        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <h2 className="font-display text-4xl font-extrabold leading-[1.02] tracking-[-0.03em] text-ink sm:text-5xl">
              Interactive <span className="font-serif font-normal italic text-gold">Dual-OS</span>{' '}
              <span className="text-jade">Workbench</span>.
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-ink-2 sm:text-base">
              Switch between my Kali Linux security lab and Windows production build stack—click any tool to inspect live simulated telemetry.
            </p>
          </div>

          {/* Tactile Dual-OS Segmented Toggle */}
          <div className="inline-flex w-fit rounded-full border border-line-strong bg-surface p-1.5 backdrop-blur-md shadow-luxury">
            {(
              [
                { id: 'kali', label: 'Kali Linux Lab', icon: Terminal },
                { id: 'windows', label: 'Windows Stack', icon: Monitor },
              ] as const
            ).map((opt) => {
              const Icon = opt.icon;
              const active = osMode === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleOsSwitch(opt.id)}
                  className={`relative inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.12em] transition-colors ${
                    active ? 'text-white dark:text-[#06090E]' : 'text-ink-2 hover:text-ink'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="os-workbench-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-full bg-jade"
                    />
                  )}
                  <Icon size={13} />
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Hardware Command Center */}
        <div className="luxury-glass specular-edge overflow-hidden rounded-[32px]">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Tool Selector Grid (8 Tools per OS) */}
            <div className="border-b border-line p-5 sm:p-7 lg:col-span-6 lg:border-b-0 lg:border-r">
              <div className="mb-4 flex items-center justify-between font-mono text-[10px] font-bold uppercase tracking-[0.18em]">
                <span className="text-jade">
                  {osMode === 'kali' ? 'KALI // OFFENSIVE & AUDIT TOOLS' : 'WINDOWS // BUILD & SHIP STACK'}
                </span>
                <span className="text-ink-3">SELECT MODULE</span>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                {tools.map((tool, idx) => {
                  const active = idx === selectedIdx;
                  return (
                    <button
                      key={tool.id}
                      type="button"
                      onClick={() => setSelectedIdx(idx)}
                      className={`group relative rounded-2xl border p-3.5 text-left transition-all duration-200 ${
                        active
                          ? 'border-jade bg-jade-soft shadow-luxury'
                          : 'border-line bg-[var(--bg-surface-solid)]/60 hover:border-line-strong hover:bg-elevated/60'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-bold text-ink">{tool.name}</span>
                        <span
                          className={`h-2 w-2 rounded-full transition-colors ${
                            active ? 'bg-jade' : 'bg-line-strong group-hover:bg-gold'
                          }`}
                        />
                      </div>
                      <p className="mt-1 text-[11px] leading-snug text-ink-3">{tool.role}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Live Telemetry Console + Signal Oscilloscope */}
            <div className="flex flex-col justify-between bg-elevated/45 p-5 sm:p-7 lg:col-span-6">
              <div>
                <div className="flex items-center justify-between border-b border-line pb-4">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-jade" />
                    <span className="h-2.5 w-2.5 rounded-full bg-gold" />
                    <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.16em] text-ink-2">
                      {activeTool.name} · LIVE INSPECTOR
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-jade-soft px-2.5 py-0.5 font-mono text-[10px] font-bold text-jade">
                    <Activity size={11} />
                    {activeTool.latency}
                  </span>
                </div>

                {/* Live Animated Signal Oscilloscope */}
                <div className="mt-4 overflow-hidden rounded-2xl border border-line bg-[var(--bg-surface-solid)]/80 px-3 py-2">
                  <SignalOscilloscope seed={selectedIdx + (osMode === 'kali' ? 1 : 9)} />
                </div>

                {/* Live Command Output */}
                <div className="mt-4 min-h-[168px] rounded-2xl border border-line bg-[var(--bg-surface-solid)]/90 p-4 font-mono text-xs leading-relaxed">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`${osMode}-${activeTool.id}`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.22 }}
                    >
                      <p className="break-all font-bold text-jade">{activeTool.cmd}</p>
                      <div className="mt-3 space-y-1.5 text-[11.5px] text-ink-2">
                        {activeTool.output.map((line, i) => (
                          <motion.p
                            key={line}
                            initial={{ opacity: 0, x: -6 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.06, duration: 0.25 }}
                          >
                            {line}
                          </motion.p>
                        ))}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-ink-3">
                <span>Role: {activeTool.role}</span>
                <span className="text-gold">Dual-OS Synced</span>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Architectural Capability Pillars */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CAPABILITY_PILLARS.map((pillar, idx) => (
            <motion.article
              key={pillar.index}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: idx * 0.08, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -6 }}
              className="luxury-glass specular-edge flex flex-col justify-between rounded-3xl p-6"
            >
              <div>
                <span className="font-mono text-xs font-bold tracking-[0.2em] text-gold">
                  {pillar.index}
                </span>
                <h3 className="mt-3 font-display text-lg font-bold leading-snug text-ink">
                  {pillar.title}
                </h3>
                <p className="mt-1 font-mono text-[10.5px] font-semibold text-jade">
                  {pillar.subtitle}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-ink-2 sm:text-sm">
                  {pillar.description}
                </p>
              </div>
              <div className="mt-5 flex flex-wrap gap-1.5 border-t border-line pt-4">
                {pillar.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-elevated px-2 py-0.5 font-mono text-[9.5px] font-medium text-ink-2"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ArsenalSection;
