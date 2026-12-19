import { useRef, useState } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Github, Instagram, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/siteData';

const KineticChar = ({ ch }: { ch: string }) => {
  if (ch === ' ') return <span className="inline-block w-[0.28em]">&nbsp;</span>;
  return (
    <motion.span
      whileHover={{ y: -10, scale: 1.14, color: '#2CE0B0' }}
      transition={{ type: 'spring', stiffness: 420, damping: 16 }}
      className="inline-block cursor-default will-change-transform"
    >
      {ch}
    </motion.span>
  );
};

const Magnetic = ({ children }: { children: React.ReactNode }) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18 });
  const sy = useSpring(y, { stiffness: 220, damping: 18 });

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.25);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.25);
  };

  return (
    <motion.div
      ref={ref}
      style={{ x: sx, y: sy }}
      onMouseMove={onMove}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
};

const CHANNELS = [
  { icon: Mail, label: 'Email', value: PROFILE.email, href: `mailto:${PROFILE.email}` },
  { icon: Linkedin, label: 'LinkedIn', value: 'in/sujay-lokhande', href: PROFILE.linkedin },
  { icon: Github, label: 'GitHub', value: PROFILE.handle, href: PROFILE.github },
  { icon: Instagram, label: 'Instagram', value: '@serene.echoes.of.silence', href: PROFILE.instagram },
];

const ContactFinale = () => {
  const ref = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'center center'],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 115, damping: 24 });
  const vaultScale = useTransform(smooth, [0, 1], [0.92, 1]);
  const vaultY = useTransform(smooth, [0, 1], [44, 0]);

  const handleCopy = () => {
    navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section id="contact" ref={ref} className="relative z-10 w-full px-4 pb-28 pt-10 sm:px-8 sm:pb-32">
      <motion.div
        style={{ scale: vaultScale, y: vaultY }}
        className="relative mx-auto max-w-6xl overflow-hidden rounded-[36px] border border-white/10 bg-[#070D10] p-8 text-[#F4F1EA] shadow-luminous sm:p-14 lg:p-16 will-change-transform"
      >
        {/* Warm Emerald & Molten Gold Atmospheric Glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute -top-28 left-1/2 h-[420px] w-[660px] -translate-x-1/2 rounded-full opacity-45 blur-[120px]"
          style={{
            background:
              'radial-gradient(circle, rgba(44,224,176,0.35) 0%, rgba(232,189,112,0.22) 50%, transparent 74%)',
          }}
        />

        <div className="relative z-10 flex flex-col items-center text-center">
          {/* Custom Animated Shadow-Mapping Beacon & Lit Sentinel Core SVG */}
          <svg viewBox="0 0 220 118" className="h-24 w-44 overflow-visible" aria-hidden>
            <defs>
              <linearGradient id="jadeBeaconSweep" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#2CE0B0" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#E8BD70" stopOpacity="0.03" />
              </linearGradient>
            </defs>
            <line x1="6" y1="59" x2="54" y2="59" stroke="rgba(244,241,234,0.14)" strokeDasharray="3 5" />
            <line x1="166" y1="59" x2="214" y2="59" stroke="rgba(244,241,234,0.14)" strokeDasharray="3 5" />
            <circle cx="110" cy="59" r="44" fill="none" stroke="rgba(244,241,234,0.22)" strokeWidth="1" strokeDasharray="4 5" />
            <circle cx="110" cy="59" r="28" fill="none" stroke="rgba(244,241,234,0.1)" strokeWidth="1" />
            <g transform="translate(110, 59)">
              <path d="M 0 0 L 0 -44 A 44 44 0 0 1 38.1 -22 Z" fill="url(#jadeBeaconSweep)">
                <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="5.2s" repeatCount="indefinite" />
              </path>
            </g>
            <circle cx="110" cy="59" r="10" fill="none" stroke="#E8BD70" strokeWidth="1.4">
              <animate attributeName="r" values="10;40" dur="3.1s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.7;0" dur="3.1s" repeatCount="indefinite" />
            </circle>
            <polygon
              points="110,43 123.8,51 123.8,67 110,75 96.2,67 96.2,51"
              fill="#0B1317"
              stroke="#2CE0B0"
              strokeWidth="1.8"
            />
            <circle cx="110" cy="59" r="5.5" fill="#E8BD70">
              <animate attributeName="r" values="4.8;6.8;4.8" dur="2.5s" repeatCount="indefinite" />
            </circle>
          </svg>

          <span className="mt-2 font-mono text-[10.5px] font-bold uppercase tracking-[0.28em] text-[#E8BD70]">
            05 // OPEN SIGNAL
          </span>

          {/* Interactive Pointer-Reactive Kinetic Character Headline */}
          <h2
            className="mt-4 max-w-4xl font-display font-extrabold leading-[0.95] tracking-[-0.035em] text-[#F4F1EA]"
            style={{ fontSize: 'clamp(2.2rem, 6vw, 4.9rem)' }}
          >
            {'Let’s build'.split('').map((ch, i) => (
              <KineticChar key={`a-${i}`} ch={ch} />
            ))}
            <br />
            <span className="text-[#2CE0B0]">
              {'something hardened.'.split('').map((ch, i) => (
                <KineticChar key={`b-${i}`} ch={ch} />
              ))}
            </span>
          </h2>

          <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#A4B0BD] sm:text-base">
            Open to cybersecurity engineering roles, AI security systems, digital forensics tooling, and high-velocity hackathons. Based in {PROFILE.location} — available remote &amp; hybrid.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Magnetic>
              <a
                href={`mailto:${PROFILE.email}`}
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#2CE0B0] px-7 py-4 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#06090E] shadow-[0_18px_50px_-12px_rgba(44,224,176,0.5)] transition-transform hover:scale-[1.03]"
              >
                <Mail size={15} />
                <span>Start Conversation</span>
                <ArrowUpRight
                  size={15}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </Magnetic>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-4 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#F4F1EA] transition-colors hover:border-[#E8BD70] hover:bg-white/[0.08]"
            >
              {copied ? <Check size={15} className="text-[#2CE0B0]" /> : <Copy size={15} />}
              <span>{copied ? 'Email Copied' : 'Copy Email'}</span>
            </button>
          </div>
        </div>

        {/* Direct Links Grid */}
        <div className="relative z-10 mt-12 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {CHANNELS.map((item) => {
            const Icon = item.icon;
            const external = item.href.startsWith('http');
            return (
              <a
                key={item.label}
                href={item.href}
                target={external ? '_blank' : undefined}
                rel={external ? 'noopener noreferrer' : undefined}
                className="group flex flex-col justify-between gap-6 rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#2CE0B0]/60 hover:bg-white/[0.06]"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-[#F4F1EA] transition-colors group-hover:border-[#2CE0B0] group-hover:bg-[#2CE0B0] group-hover:text-[#06090E]">
                    <Icon size={17} />
                  </span>
                  <ArrowUpRight
                    size={16}
                    className="text-white/40 transition-transform duration-300 group-hover:rotate-45 group-hover:text-[#E8BD70]"
                  />
                </div>
                <div>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-white/45">
                    {item.label}
                  </span>
                  <p className="mt-1 break-all text-xs font-semibold text-[#F4F1EA] sm:text-sm">
                    {item.value}
                  </p>
                </div>
              </a>
            );
          })}
        </div>

        <footer className="relative z-10 mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 font-mono text-[10.5px] uppercase tracking-[0.18em] text-white/45 sm:flex-row">
          <span>{PROFILE.tagline}</span>
          <span>© 2026 {PROFILE.name} ({PROFILE.handle})</span>
        </footer>
      </motion.div>
    </section>
  );
};

export default ContactFinale;
