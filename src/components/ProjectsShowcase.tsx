import { useRef, useState } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ArrowUpRight,
  Cpu,
  ExternalLink,
  Github,
  Minus,
  Plus,
  Shield,
  Sliders,
} from 'lucide-react';
import {
  ARCHIVE_PROJECTS,
  FLAGSHIP_PROJECTS,
  type ProjectCase,
} from '../data/siteData';

/* ---------- Custom Live Interactive Stages ---------- */

const SentinelStage = () => (
  <div className="flex h-full min-h-[310px] w-full flex-col justify-between bg-elevated/85 p-6 sm:p-7">
    <div className="flex items-center justify-between font-mono text-[10px] font-bold uppercase tracking-[0.16em]">
      <span className="text-jade">SENTINEL KIOSK // LIVE HANDSHAKE</span>
      <span className="inline-flex items-center gap-1.5 text-gold">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-jade" />
        RISK 0.04 · SAFE
      </span>
    </div>

    <div className="my-5 grid grid-cols-3 items-center gap-4">
      <div className="relative mx-auto flex h-24 w-24 items-center justify-center rounded-2xl border border-jade/40 bg-[var(--bg-surface-solid)] p-3 shadow-luxury">
        <div className="grid h-full w-full grid-cols-3 gap-1.5">
          <span className="rounded-sm bg-ink" />
          <span className="rounded-sm bg-jade/25" />
          <span className="rounded-sm bg-ink" />
          <span className="rounded-sm bg-ink/20" />
          <span className="rounded-sm bg-jade" />
          <span className="rounded-sm bg-ink/25" />
          <span className="rounded-sm bg-ink" />
          <span className="rounded-sm bg-gold/75" />
          <span className="rounded-sm bg-ink/35" />
        </div>
        <motion.div
          animate={{ y: [-34, 34, -34] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute inset-x-1.5 h-0.5 rounded-full bg-jade shadow-[0_0_12px_var(--accent-jade)]"
        />
      </div>

      <div className="flex flex-col items-center gap-2">
        <div className="relative flex h-20 w-20 items-center justify-center rounded-full border border-line-strong bg-[var(--bg-surface-solid)]">
          <motion.span
            animate={{ scale: [1, 1.38], opacity: [0.7, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute inset-0 rounded-full border border-jade"
          />
          <Shield size={25} className="text-jade" strokeWidth={1.7} />
        </div>
        <span className="font-mono text-[9.5px] font-bold uppercase tracking-wider text-ink-3">
          BIO + SELFIE AI
        </span>
      </div>

      <div className="flex flex-col items-center gap-2">
        <div className="relative flex h-20 w-20 items-center justify-center">
          <svg viewBox="0 0 80 80" className="h-full w-full -rotate-90">
            <circle cx="40" cy="40" r="32" fill="none" stroke="var(--border-line)" strokeWidth="6" />
            <motion.circle
              cx="40"
              cy="40"
              r="32"
              fill="none"
              stroke="var(--accent-gold)"
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={201}
              animate={{ strokeDashoffset: [201, 24, 24, 201] }}
              transition={{ duration: 4.2, repeat: Infinity, times: [0, 0.5, 0.85, 1] }}
            />
          </svg>
          <div className="absolute flex flex-col items-center leading-none">
            <span className="font-mono text-sm font-extrabold text-ink">10s</span>
            <span className="mt-0.5 font-mono text-[8px] font-bold text-gold">FAST</span>
          </div>
        </div>
        <span className="font-mono text-[9.5px] font-bold uppercase tracking-wider text-ink-3">
          PRE-STAGED
        </span>
      </div>
    </div>

    <div className="flex flex-wrap justify-between gap-2 border-t border-line pt-3.5 font-mono text-[10px] text-ink-3">
      <span>● Shoulder-Surf Guard: ACTIVE</span>
      <span>● Admin Kill Switch &amp; Duress: READY</span>
    </div>
  </div>
);

const OmniSurvStage = () => (
  <div className="flex h-full min-h-[310px] w-full flex-col justify-between bg-elevated/85 p-6 sm:p-7">
    <div className="flex items-center justify-between font-mono text-[10px] font-bold uppercase tracking-[0.16em]">
      <span className="text-jade">OMNISURV // DVR SECTOR CARVER</span>
      <span className="text-gold">SIH26150 PROTOTYPE</span>
    </div>

    <div className="my-5 grid grid-cols-1 items-center gap-6 sm:grid-cols-[1.2fr_0.8fr]">
      <div>
        <div className="grid grid-cols-6 gap-2">
          {Array.from({ length: 18 }).map((_, i) => (
            <motion.span
              key={i}
              animate={{ opacity: [0.2, 1, 0.2] }}
              transition={{ duration: 2.1, delay: i * 0.1, repeat: Infinity }}
              className={`h-5 rounded-md ${i % 4 === 0 ? 'bg-gold' : i % 2 === 0 ? 'bg-jade' : 'bg-ink/55'}`}
            />
          ))}
        </div>
        <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-[var(--bg-surface-solid)]">
          <motion.div
            animate={{ width: ['14%', '96%', '14%'] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            className="h-full rounded-full bg-gradient-to-r from-[var(--accent-jade)] to-[var(--accent-gold)]"
          />
        </div>
        <p className="mt-2 font-mono text-[10px] font-semibold text-jade">
          MULTI-VENDOR RAW H.264 SECTORS CARVED
        </p>
      </div>

      <div className="relative mx-auto flex h-32 w-32 items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 7.5, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-0 rounded-full border border-dashed border-line-strong"
        >
          <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-jade" />
          <span className="absolute -bottom-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-gold" />
        </motion.div>
        <div className="rounded-2xl border border-line bg-[var(--bg-surface-solid)] px-5 py-3.5 text-center shadow-luxury">
          <span className="block font-mono text-xl font-extrabold text-ink">15×</span>
          <span className="font-mono text-[9px] font-bold uppercase text-jade">KEY POOL</span>
        </div>
      </div>
    </div>

    <div className="flex flex-wrap justify-between gap-2 border-t border-line pt-3.5 font-mono text-[10px] text-ink-3">
      <span>10× Groq + 5× Gemini Round-Robin</span>
      <span>Zero-429 Failover Active</span>
    </div>
  </div>
);

const DeskDeckStage = () => (
  <div className="flex h-full min-h-[310px] w-full flex-col justify-between bg-elevated/85 p-6 sm:p-7">
    <div className="flex items-center justify-between font-mono text-[10px] font-bold uppercase tracking-[0.16em]">
      <span className="text-gold">DESKDECK // HARDWARE SURFACE</span>
      <span className="text-jade">WIN EXE ↔ ANDROID APK</span>
    </div>

    <div className="my-5 grid grid-cols-3 items-center gap-3.5">
      <div className="flex items-end justify-center gap-3 rounded-2xl border border-line bg-[var(--bg-surface-solid)] p-4 shadow-luxury">
        {[
          { label: 'YT', cls: 'bg-jade', vals: ['22%', '80%', '40%', '22%'], dur: 3.3 },
          { label: 'SYS', cls: 'bg-ink', vals: ['72%', '28%', '64%', '72%'], dur: 2.9 },
          { label: 'MIC', cls: 'bg-gold', vals: ['45%', '82%', '24%', '45%'], dur: 3.8 },
        ].map((f) => (
          <div key={f.label} className="flex flex-col items-center gap-2">
            <div className="relative h-20 w-1.5 rounded-full bg-elevated">
              <motion.span
                animate={{ bottom: f.vals }}
                transition={{ duration: f.dur, repeat: Infinity, ease: 'easeInOut' }}
                className={`absolute -left-1.5 h-3.5 w-4 rounded ${f.cls}`}
              />
            </div>
            <span className="font-mono text-[9px] font-bold text-ink-3">{f.label}</span>
          </div>
        ))}
      </div>

      <div className="flex flex-col items-center justify-center rounded-2xl border border-line bg-[var(--bg-surface-solid)] p-4 shadow-luxury">
        <svg viewBox="0 0 64 76" className="h-20 w-14">
          <path
            d="M 12 8 L 52 8 L 35 38 L 52 68 L 12 68 L 29 38 Z"
            fill="none"
            stroke="var(--border-strong)"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <polygon points="19,12 45,12 34,32 30,32" fill="var(--accent-gold)" opacity="0.55" />
          <polygon points="18,64 46,64 38,52 26,52" fill="var(--accent-gold)" opacity="0.95" />
          <line x1="32" y1="38" x2="32" y2="62" stroke="var(--accent-gold)" strokeWidth="2" strokeDasharray="3 3">
            <animate attributeName="stroke-dashoffset" from="12" to="0" dur="0.8s" repeatCount="indefinite" />
          </line>
        </svg>
        <span className="mt-1 font-mono text-[9px] font-bold text-gold">25:00 FOCUS</span>
      </div>

      <div className="flex flex-col justify-between rounded-2xl border border-line bg-[var(--bg-surface-solid)] p-4 shadow-luxury">
        <div className="flex justify-between font-mono text-[9.5px] font-bold">
          <span className="text-ink-3">CPU</span>
          <span className="text-jade">24%</span>
        </div>
        <svg viewBox="0 0 90 46" className="my-2 h-12 w-full">
          <motion.polyline
            points="2,38 16,28 30,33 44,14 58,24 72,10 88,18"
            fill="none"
            stroke="var(--accent-jade)"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="160"
            animate={{ strokeDashoffset: [160, 0, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
          />
        </svg>
        <span className="font-mono text-[8.5px] text-ink-3">YT MUSIC · WI-FI · BT</span>
      </div>
    </div>

    <div className="flex flex-wrap justify-between gap-2 border-t border-line pt-3.5 font-mono text-[10px] text-ink-3">
      <span className="inline-flex items-center gap-1"><Sliders size={11} /> Per-App Audio Mixer</span>
      <span className="inline-flex items-center gap-1"><Cpu size={11} /> Local WebSocket</span>
    </div>
  </div>
);

const ScreenshotStage = ({
  images,
  title,
  imageFit = 'cover',
}: {
  images: string[];
  title: string;
  imageFit?: 'cover' | 'contain';
}) => {
  const [frame, setFrame] = useState(0);
  return (
    <div className="flex h-full min-h-[310px] w-full flex-col bg-elevated/85 p-4 sm:p-5">
      <div className="relative aspect-[16/10] w-full flex-1 overflow-hidden rounded-2xl border border-line bg-[var(--bg-surface-solid)]">
        <AnimatePresence mode="wait">
          <motion.img
            key={images[frame]}
            src={images[frame]}
            alt={`${title} preview ${frame + 1}`}
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className={`h-full w-full ${imageFit === 'contain' ? 'object-contain p-2.5' : 'object-cover'}`}
            loading="lazy"
          />
        </AnimatePresence>
      </div>
      <div className="mt-3 flex items-center justify-between gap-2">
        <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-ink-3">
          Screen 0{frame + 1} / 0{images.length}
        </span>
        <div className="flex gap-1.5">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setFrame(i)}
              aria-label={`View ${title} frame ${i + 1}`}
              className={`h-8 w-12 overflow-hidden rounded-lg border transition-all ${
                frame === i ? 'border-jade ring-2 ring-jade/30' : 'border-line opacity-60 hover:opacity-100'
              }`}
            >
              <img src={src} alt="" className="h-full w-full object-cover" loading="lazy" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ---------- Scroll-Driven Aperture Iris + 3D Hover Project Card ---------- */

const FlagshipCard = ({
  project,
  reversed,
}: {
  project: ProjectCase;
  reversed: boolean;
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'center center'],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 115, damping: 24 });

  // Scroll-scrubbed aperture iris opens smoothly as card enters center viewport
  const irisClip = useTransform(smooth, [0, 1], [
    'inset(8% 5% 8% 5% round 28px)',
    'inset(0% 0% 0% 0% round 22px)',
  ]);
  const cardY = useTransform(smooth, [0, 1], [42, 0]);
  const cardScale = useTransform(smooth, [0, 1], [0.95, 1]);

  // Subtle cursor-tracking specular sheen
  const [spot, setSpot] = useState({ x: 50, y: 50, on: false });
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotY = useSpring(useTransform(mx, [-0.5, 0.5], [-3, 3]), { stiffness: 220, damping: 24 });
  const rotX = useSpring(useTransform(my, [-0.5, 0.5], [3, -3]), { stiffness: 220, damping: 24 });

  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
    setSpot({
      x: ((e.clientX - r.left) / r.width) * 100,
      y: ((e.clientY - r.top) / r.height) * 100,
      on: true,
    });
  };

  return (
    <div ref={cardRef} style={{ perspective: '1400px' }}>
      <motion.article
        style={{ y: cardY, scale: cardScale, rotateX: rotX, rotateY: rotY }}
        onMouseMove={onMove}
        onMouseLeave={() => {
          mx.set(0);
          my.set(0);
          setSpot((s) => ({ ...s, on: false }));
        }}
        className="luxury-glass specular-edge relative overflow-hidden rounded-[32px] p-5 sm:p-8 lg:p-9 will-change-transform"
      >
        {/* Cursor-tracking champagne/jade light sheen */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: spot.on ? 1 : 0,
            background: `radial-gradient(380px circle at ${spot.x}% ${spot.y}%, var(--accent-gold-soft), transparent 68%)`,
          }}
        />

        <div
          className={`relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10 ${
            reversed ? 'lg:[&>*:first-child]:order-2' : ''
          }`}
        >
          {/* Visual Column with Scroll-Scrubbed Aperture Iris */}
          <motion.div
            style={{ clipPath: irisClip }}
            className="overflow-hidden border border-line lg:col-span-6 will-change-transform"
          >
            {project.visual === 'sentinel' && <SentinelStage />}
            {project.visual === 'omnisurv' && <OmniSurvStage />}
            {project.visual === 'deskdeck' && <DeskDeckStage />}
            {project.screenshots && (
              <ScreenshotStage
                images={project.screenshots}
                title={project.title}
                imageFit={project.imageFit}
              />
            )}
          </motion.div>

          {/* Narrative Column */}
          <div className="flex flex-col lg:col-span-6">
            <div className="flex items-center gap-3">
              <span className="rounded-full bg-jade-soft px-3 py-1 font-mono text-[10.5px] font-bold text-jade">
                {project.index}
              </span>
              <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-ink-3">
                {project.domain}
              </span>
            </div>

            <h3 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
              {project.title}
            </h3>
            <p className="mt-1 font-mono text-xs font-semibold text-gold">{project.subtitle}</p>

            <p className="mt-4 text-sm leading-relaxed text-ink-2 sm:text-base">
              {project.summary}
            </p>

            {/* 3 Micro Metrics */}
            <div className="mt-5 grid grid-cols-3 gap-2.5">
              {project.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-2xl border border-line bg-[var(--bg-surface-solid)]/80 px-3 py-2.5"
                >
                  <span className="block font-mono text-[9px] uppercase tracking-wider text-ink-3">
                    {m.label}
                  </span>
                  <span className="mt-0.5 block font-display text-sm font-bold text-ink">
                    {m.value}
                  </span>
                </div>
              ))}
            </div>

            <ul className="mt-5 space-y-2">
              {project.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5 text-sm text-ink-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-jade" />
                  <span className="leading-relaxed">{h}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-line bg-elevated px-3 py-1 font-mono text-[10.5px] font-medium text-ink"
                >
                  {tech}
                </span>
              ))}
            </div>

            {(project.liveUrl || project.repoUrl) && (
              <div className="mt-6 flex flex-wrap gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-jade px-5 py-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-white dark:text-[#06090E] transition-transform hover:scale-[1.03]"
                  >
                    <ExternalLink size={14} />
                    <span>Live Deployment</span>
                  </a>
                )}
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-[var(--bg-surface-solid)] px-5 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:border-jade hover:text-jade"
                  >
                    <Github size={14} />
                    <span>Source Code</span>
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </motion.article>
    </div>
  );
};

/* ---------- Main Projects Showcase + Expandable Systems Archive ---------- */

const ProjectsShowcase = () => {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section id="projects" className="relative z-10 w-full py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.65 }}
          className="mb-14 flex items-center gap-4"
        >
          <span className="font-mono text-xs font-bold tracking-[0.26em] text-jade">02</span>
          <div className="h-px flex-1 bg-line-strong" />
          <span className="font-mono text-xs uppercase tracking-[0.26em] text-ink-3">
            Flagship Engineering Builds
          </span>
        </motion.div>

        <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 className="font-display text-4xl font-extrabold leading-[1.02] tracking-[-0.03em] text-ink sm:text-5xl lg:text-6xl">
            Systems built for{' '}
            <span className="font-serif font-normal italic text-gold">real-world</span>{' '}
            <span className="text-jade">pressure</span>.
          </h2>
          <p className="max-w-md text-sm leading-relaxed text-ink-2 sm:text-base">
            From biometric anti-fraud ATMs and DVR forensic carvers to live cybersecurity suites and cross-platform hardware controllers.
          </p>
        </div>

        {/* 6 Flagship Projects */}
        <div className="flex flex-col gap-10">
          {FLAGSHIP_PROJECTS.map((project, idx) => (
            <FlagshipCard key={project.id} project={project} reversed={idx % 2 === 1} />
          ))}
        </div>

        {/* Complete Engineering Ledger (Remaining 6 Shipped Projects) */}
        <div className="mt-24 pt-12">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.24em] text-gold">
                MORE SHIPPED SYSTEMS · 07—12
              </span>
              <h3 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
                Additional Engineering Archive
              </h3>
            </div>
            <p className="max-w-xs text-sm text-ink-2">
              Click any build to inspect architectural highlights, stack, and repository links.
            </p>
          </div>

          <div className="luxury-glass overflow-hidden rounded-3xl">
            {ARCHIVE_PROJECTS.map((item, idx) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id} className={idx > 0 ? 'border-t border-line' : ''}>
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    aria-expanded={isOpen}
                    className="group grid w-full grid-cols-12 items-center gap-3 px-5 py-5 text-left transition-colors hover:bg-elevated/60 sm:px-7 sm:py-6"
                  >
                    <span className="col-span-3 font-mono text-xs font-bold text-jade sm:col-span-2">
                      {item.code}
                    </span>
                    <div className="col-span-7 sm:col-span-5">
                      <span className="inline-block font-display text-lg font-bold text-ink transition-transform duration-300 group-hover:translate-x-1 sm:text-xl">
                        {item.title}
                      </span>
                      <p className="mt-0.5 text-xs text-ink-3 sm:hidden">{item.category}</p>
                    </div>
                    <span className="hidden font-mono text-xs uppercase tracking-[0.14em] text-ink-2 sm:col-span-3 sm:block">
                      {item.category}
                    </span>
                    <span className="hidden font-mono text-xs text-ink-3 sm:col-span-1 sm:block">
                      {item.year}
                    </span>
                    <div className="col-span-2 flex justify-end sm:col-span-1">
                      <span
                        className={`flex h-8 w-8 items-center justify-center rounded-full border transition-colors ${
                          isOpen
                            ? 'border-jade bg-jade text-white dark:text-[#06090E]'
                            : 'border-line text-ink-2 group-hover:border-jade group-hover:text-jade'
                        }`}
                      >
                        {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                      </span>
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="grid grid-cols-1 gap-6 border-t border-line/60 bg-elevated/35 px-5 py-6 sm:grid-cols-12 sm:px-7">
                          <div className="sm:col-span-2" />
                          <div className="sm:col-span-6">
                            <p className="text-sm leading-relaxed text-ink-2">{item.summary}</p>
                            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                              {item.highlights.map((h) => (
                                <span
                                  key={h}
                                  className="inline-flex items-center gap-2 font-mono text-[11px] text-ink"
                                >
                                  <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                                  {h}
                                </span>
                              ))}
                            </div>
                          </div>
                          <div className="flex flex-col justify-between gap-4 sm:col-span-4 sm:items-end">
                            <div className="flex flex-wrap gap-1.5 sm:justify-end">
                              {item.stack.map((t) => (
                                <span
                                  key={t}
                                  className="rounded-full border border-line bg-[var(--bg-surface-solid)] px-2.5 py-1 font-mono text-[10px] font-medium text-ink"
                                >
                                  {t}
                                </span>
                              ))}
                            </div>
                            {item.repoUrl && (
                              <a
                                href={item.repoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-jade hover:underline"
                              >
                                <span>Inspect Repository</span>
                                <ArrowUpRight size={14} />
                              </a>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsShowcase;
