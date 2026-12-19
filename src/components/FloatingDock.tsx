import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Command,
  Copy,
  Github,
  Linkedin,
  Moon,
  Sun,
  X,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { NAV_CHAPTERS, PROFILE } from '../data/siteData';

const FloatingDock = () => {
  const { theme, toggleTheme } = useTheme();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 140, damping: 26 });

  const [pct, setPct] = useState(0);
  const [activeId, setActiveId] = useState('hero');
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const unsub = scrollYProgress.on('change', (v) => setPct(Math.round(v * 100)));
    return () => unsub();
  }, [scrollYProgress]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      } else if (e.key === 'Escape') {
        setPaletteOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    NAV_CHAPTERS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActiveId(id);
          });
        },
        { rootMargin: '-32% 0px -52% 0px', threshold: 0 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const jumpTo = (id: string) => {
    setPaletteOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const copyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const ringCirc = 2 * Math.PI * 11;

  return (
    <>
      {/* Subtle Top Progress Hairline */}
      <motion.div
        aria-hidden
        style={{ scaleX: smoothProgress }}
        className="fixed left-0 right-0 top-0 z-[80] h-[2px] origin-left bg-gradient-to-r from-[var(--accent-jade)] via-[var(--accent-gold)] to-[var(--accent-jade)]"
      />

      {/* Minimal Floating Top Corners */}
      <div className="pointer-events-none fixed left-0 right-0 top-0 z-40 flex items-center justify-between px-4 py-4 sm:px-8 sm:py-5">
        <a
          href="#hero"
          className="pointer-events-auto luxury-glass inline-flex items-center gap-2.5 rounded-full px-4 py-2"
        >
          <span className="h-2 w-2 rounded-full bg-jade" />
          <span className="font-display text-xs font-bold tracking-tight text-ink">
            SUJAY LOKHANDE
          </span>
          <span className="hidden font-mono text-[10px] text-ink-3 sm:inline">
            · {PROFILE.coords}
          </span>
        </a>

        <div className="pointer-events-auto flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPaletteOpen(true)}
            className="luxury-glass hidden items-center gap-2 rounded-full px-3.5 py-2 font-mono text-[10.5px] font-medium text-ink-2 transition-colors hover:text-ink sm:inline-flex"
            aria-label="Open command index"
          >
            <Command size={12} className="text-gold" />
            <span>Index</span>
            <kbd className="rounded bg-elevated px-1.5 py-0.5 text-[9px] text-ink-3">⌘K</kbd>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            className="luxury-glass flex h-9 w-9 items-center justify-center rounded-full text-ink transition-colors hover:text-jade"
          >
            <AnimatePresence mode="wait" initial={false}>
              {theme === 'light' ? (
                <motion.span
                  key="moon"
                  initial={{ rotate: -50, opacity: 0, scale: 0.7 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 50, opacity: 0, scale: 0.7 }}
                  transition={{ duration: 0.2 }}
                >
                  <Moon size={15} />
                </motion.span>
              ) : (
                <motion.span
                  key="sun"
                  initial={{ rotate: -50, opacity: 0, scale: 0.7 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 50, opacity: 0, scale: 0.7 }}
                  transition={{ duration: 0.2 }}
                >
                  <Sun size={15} />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* Bottom Floating Spatial Pill Dock with Radial Scroll Gauge */}
      <motion.nav
        aria-label="Section navigation"
        initial={{ y: 36, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.35, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="fixed bottom-4 left-1/2 z-50 -translate-x-1/2 px-3"
      >
        <div className="luxury-glass flex items-center gap-1 rounded-full px-2 py-1.5">
          <button
            type="button"
            onClick={() => jumpTo('hero')}
            title={`Scroll depth ${pct}% — Back to top`}
            className="relative mr-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-elevated"
          >
            <svg viewBox="0 0 28 28" className="h-7 w-7 -rotate-90">
              <circle cx="14" cy="14" r="11" fill="none" stroke="var(--border-line)" strokeWidth="2" />
              <motion.circle
                cx="14"
                cy="14"
                r="11"
                fill="none"
                stroke="var(--accent-jade)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray={ringCirc}
                style={{ pathLength: smoothProgress }}
              />
            </svg>
            <span className="absolute font-mono text-[8px] font-bold text-ink">{pct}</span>
          </button>

          {NAV_CHAPTERS.map((ch) => {
            const active = activeId === ch.id;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => jumpTo(ch.id)}
                className={`relative rounded-full px-2.5 py-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] transition-colors sm:px-3.5 ${
                  active ? 'text-white dark:text-[#06090E]' : 'text-ink-2 hover:text-ink'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="luxury-dock-pill"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full bg-jade"
                  />
                )}
                <span className="hidden sm:inline">{ch.label}</span>
                <span className="sm:hidden">{ch.code}</span>
              </button>
            );
          })}
        </div>
      </motion.nav>

      {/* Command Palette Modal */}
      <AnimatePresence>
        {paletteOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPaletteOpen(false)}
            className="fixed inset-0 z-[90] flex items-start justify-center bg-black/50 px-4 pt-24 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, y: -16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -16, scale: 0.96 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg overflow-hidden rounded-3xl border border-line-strong bg-[var(--bg-surface-solid)] shadow-luminous"
            >
              <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
                <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.2em] text-jade">
                  Quick Index · {PROFILE.handle}
                </span>
                <button
                  type="button"
                  onClick={() => setPaletteOpen(false)}
                  className="rounded-full p-1 text-ink-3 hover:bg-elevated hover:text-ink"
                >
                  <X size={15} />
                </button>
              </div>
              <div className="p-3">
                <div className="grid grid-cols-2 gap-1.5">
                  {NAV_CHAPTERS.map((ch) => (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => jumpTo(ch.id)}
                      className="flex items-center justify-between rounded-2xl px-3.5 py-2.5 text-left text-sm font-medium text-ink transition-colors hover:bg-elevated"
                    >
                      <span>{ch.label}</span>
                      <span className="font-mono text-[10px] text-gold">{ch.code}</span>
                    </button>
                  ))}
                </div>
                <div className="mt-3 space-y-1 border-t border-line pt-3">
                  <button
                    type="button"
                    onClick={() => {
                      toggleTheme();
                      setPaletteOpen(false);
                    }}
                    className="flex w-full items-center justify-between rounded-2xl px-3.5 py-2.5 text-sm text-ink transition-colors hover:bg-elevated"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      {theme === 'light' ? <Moon size={15} /> : <Sun size={15} />}
                      Switch to {theme === 'light' ? 'Dark Mode (Obsidian)' : 'Light Mode (Silk Ivory)'}
                    </span>
                    <span className="font-mono text-[10px] text-jade">THEME</span>
                  </button>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="flex w-full items-center justify-between rounded-2xl px-3.5 py-2.5 text-sm text-ink transition-colors hover:bg-elevated"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      {copied ? <Check size={15} className="text-jade" /> : <Copy size={15} />}
                      {copied ? 'Email Copied' : PROFILE.email}
                    </span>
                    <span className="font-mono text-[10px] text-ink-3">COPY</span>
                  </button>
                  <div className="grid grid-cols-2 gap-1.5 pt-1">
                    <a
                      href={PROFILE.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-2xl px-3.5 py-2.5 text-sm text-ink transition-colors hover:bg-elevated"
                    >
                      <span className="inline-flex items-center gap-2"><Github size={15} /> GitHub</span>
                      <ArrowUpRight size={14} className="text-ink-3" />
                    </a>
                    <a
                      href={PROFILE.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-2xl px-3.5 py-2.5 text-sm text-ink transition-colors hover:bg-elevated"
                    >
                      <span className="inline-flex items-center gap-2"><Linkedin size={15} /> LinkedIn</span>
                      <ArrowUpRight size={14} className="text-ink-3" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default FloatingDock;
