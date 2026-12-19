import { useRef } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Shield, Terminal } from 'lucide-react';
import ScrambleText from './ScrambleText';
import { PROFILE } from '../data/siteData';

const HeroStage = () => {
  const heroRef = useRef<HTMLElement>(null);

  // Subtle scroll-linked parallax as the hero exits upward (zero overlap/clash!)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const smoothScroll = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const textY = useTransform(smoothScroll, [0, 1], [0, -64]);
  const portraitY = useTransform(smoothScroll, [0, 1], [0, -34]);
  const portraitScale = useTransform(smoothScroll, [0, 1], [1, 0.94]);

  // 3D pointer-tilt on the prominent portrait frame
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotY = useSpring(useTransform(mx, [-0.5, 0.5], [-7, 7]), { stiffness: 200, damping: 22 });
  const rotX = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), { stiffness: 200, damping: 22 });

  const onPortraitMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative z-10 flex min-h-screen w-full flex-col justify-between px-5 pb-12 pt-24 sm:px-8 sm:pt-28"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-1 items-center">
        <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Monumental Editorial Copy */}
          <motion.div style={{ y: textY }} className="flex flex-col lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-6 inline-flex w-fit items-center gap-2.5 rounded-full border border-line-strong bg-surface px-4 py-1.5 backdrop-blur-md shadow-luxury"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-jade opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-jade" />
              </span>
              <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.18em] text-ink-2">
                <ScrambleText text="ONLINE · CYBERSECURITY & AI SYSTEMS" delayMs={150} />
              </span>
            </motion.div>

            <h1 className="font-display font-extrabold leading-[0.94] tracking-[-0.04em] text-ink">
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: '105%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                  className="block"
                  style={{ fontSize: 'clamp(3rem, 7.6vw, 6.2rem)' }}
                >
                  Sujay Lokhande<span className="text-jade">.</span>
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 font-serif text-2xl italic leading-snug text-ink-2 sm:text-4xl"
            >
              “Mapping the <span className="jade-gold-text font-display font-bold not-italic">Shadows</span> So the System Stays{' '}
              <span className="text-gold">Lit</span>.”
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.28 }}
              className="mt-6 max-w-xl text-base leading-relaxed text-ink-2 sm:text-lg"
            >
              {PROFILE.heroLead}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.38 }}
              className="mt-9 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2.5 rounded-full bg-jade px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.16em] text-white dark:text-[#06090E] shadow-luminous transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98]"
              >
                <span>Explore Flagship Builds</span>
                <ArrowUpRight
                  size={15}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
              <a
                href="#arsenal"
                className="luxury-glass inline-flex items-center gap-2.5 rounded-full px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:text-jade"
              >
                <Terminal size={14} className="text-gold" />
                <span>Interactive Dual-OS Lab</span>
              </a>
            </motion.div>

            {/* Quick Credential Bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.55, duration: 0.7 }}
              className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line pt-5 font-mono text-[11px] text-ink-3"
            >
              <span className="inline-flex items-center gap-1.5">
                <Shield size={12} className="text-jade" />
                IIT Patna Foundation (Completed)
              </span>
              <span>·</span>
              <span>B.Tech Cybersecurity @ SSPU</span>
              <span>·</span>
              <span>Ex-Intern @ Mesmerise Soft-Tech</span>
            </motion.div>
          </motion.div>

          {/* Right Prominent 3D-Tilt Editorial Portrait Showcase */}
          <motion.div
            style={{ y: portraitY, scale: portraitScale, perspective: '1200px' }}
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.95, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="relative mx-auto w-full max-w-[430px] lg:col-span-5"
          >
            <motion.div
              onMouseMove={onPortraitMove}
              onMouseLeave={() => {
                mx.set(0);
                my.set(0);
              }}
              style={{ rotateX: rotX, rotateY: rotY }}
              className="luxury-glass specular-edge relative overflow-hidden rounded-[34px] p-4 sm:p-5 will-change-transform"
            >
              {/* Sculpted Backlit Aura behind Sujay's crisp transparent portrait */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-4 rounded-[26px]"
                style={{
                  background:
                    'radial-gradient(circle at 50% 38%, var(--accent-jade-soft) 0%, var(--accent-gold-soft) 45%, var(--bg-elevated) 100%)',
                }}
              />

              {/* Rotating Architectural Reticle Rings Behind Portrait */}
              <svg
                viewBox="0 0 360 360"
                aria-hidden
                className="pointer-events-none absolute left-1/2 top-1/2 h-[330px] w-[330px] -translate-x-1/2 -translate-y-1/2 opacity-60"
              >
                <g transform="translate(180,180)">
                  <circle
                    r="158"
                    fill="none"
                    stroke="var(--border-strong)"
                    strokeWidth="1"
                    strokeDasharray="4 9"
                  >
                    <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="36s" repeatCount="indefinite" />
                  </circle>
                  <circle
                    r="128"
                    fill="none"
                    stroke="var(--accent-gold)"
                    strokeWidth="1.2"
                    strokeDasharray="44 26 10 26"
                    opacity="0.7"
                  >
                    <animateTransform attributeName="transform" type="rotate" from="360" to="0" dur="28s" repeatCount="indefinite" />
                  </circle>
                </g>
              </svg>

              {/* Prominent Full Portrait */}
              <div className="relative z-10 flex h-[390px] w-full items-end justify-center overflow-hidden rounded-[26px] sm:h-[450px]">
                <motion.img
                  src="/portrait-full.png"
                  alt="Sujay Lokhande — Cybersecurity Engineer & AI Builder"
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                  className="h-[96%] w-auto max-w-full object-contain object-bottom drop-shadow-[0_22px_36px_rgba(0,0,0,0.28)]"
                />
                {/* Soft bottom glass caption overlay */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[var(--bg-surface-solid)] via-[var(--bg-surface-solid)]/60 to-transparent" />
                <div className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-2xl border border-line bg-[var(--bg-surface-solid)]/85 px-4 py-2.5 backdrop-blur-md">
                  <div>
                    <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-jade">
                      {PROFILE.handle}
                    </p>
                    <p className="text-xs font-semibold text-ink">{PROFILE.location}</p>
                  </div>
                  <span className="rounded-full bg-gold-soft px-2.5 py-1 font-mono text-[9.5px] font-bold uppercase tracking-wider text-gold">
                    WIN × KALI
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Scroll Hint */}
      <div className="mx-auto mt-8 flex w-full max-w-6xl items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-3">
          Scroll-choreographed showcase
        </span>
        <a
          href="#story"
          className="inline-flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-ink-2 transition-colors hover:text-jade"
        >
          <span>Read My Story</span>
          <motion.span animate={{ y: [0, 4, 0] }} transition={{ duration: 1.6, repeat: Infinity }}>
            <ArrowDown size={13} className="text-jade" />
          </motion.span>
        </a>
      </div>
    </section>
  );
};

export default HeroStage;
