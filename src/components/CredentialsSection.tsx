import { useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Award, Briefcase, Check, GraduationCap } from 'lucide-react';
import { CERTIFICATIONS, TRAJECTORY_ITEMS, type CertRecord } from '../data/siteData';

const CERT_FILTERS = ['All', 'Red Team & Recon', 'AI Security', 'Defense & GRC'] as const;
type CertFilter = (typeof CERT_FILTERS)[number];

const SpotlightCert = ({ cert, idx }: { cert: CertRecord; idx: number }) => {
  const [spot, setSpot] = useState({ x: 50, y: 50, on: false });

  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setSpot({
      x: ((e.clientX - r.left) / r.width) * 100,
      y: ((e.clientY - r.top) / r.height) * 100,
      on: true,
    });
  };

  const badgeTone =
    cert.category === 'AI Security'
      ? 'bg-jade-soft text-jade'
      : cert.category === 'Red Team & Recon'
      ? 'bg-gold-soft text-gold'
      : 'bg-elevated text-ink-2';

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24, rotateX: 12 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      exit={{ opacity: 0, scale: 0.94 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -5 }}
      onMouseMove={onMove}
      onMouseLeave={() => setSpot((s) => ({ ...s, on: false }))}
      className="luxury-glass relative flex min-h-[168px] flex-col justify-between overflow-hidden rounded-3xl p-5"
      style={{ transformPerspective: 900 }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spot.on ? 1 : 0,
          background: `radial-gradient(240px circle at ${spot.x}% ${spot.y}%, var(--accent-jade-soft), transparent 72%)`,
        }}
      />
      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className={`rounded-full px-2.5 py-1 font-mono text-[9.5px] font-bold uppercase tracking-wider ${badgeTone}`}>
          {cert.tag}
        </span>
        <span className="font-mono text-[10px] text-ink-3">{cert.issued}</span>
      </div>
      <div className="relative z-10 mt-5">
        <h4 className="font-display text-base font-bold leading-snug text-ink">{cert.name}</h4>
        <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-ink-2">
          <Award size={12} className="text-gold" />
          <span>{cert.issuer}</span>
        </p>
      </div>
    </motion.article>
  );
};

const CredentialsSection = () => {
  const [filter, setFilter] = useState<CertFilter>('All');
  const railRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: railRef,
    offset: ['start 0.78', 'end 0.55'],
  });
  const smoothRail = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  const filteredCerts =
    filter === 'All' ? CERTIFICATIONS : CERTIFICATIONS.filter((c) => c.category === filter);

  return (
    <section id="credentials" className="relative z-10 w-full py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.65 }}
          className="mb-14 flex items-center gap-4"
        >
          <span className="font-mono text-xs font-bold tracking-[0.26em] text-jade">04</span>
          <div className="h-px flex-1 bg-line-strong" />
          <span className="font-mono text-xs uppercase tracking-[0.26em] text-ink-3">
            Journey &amp; Verified Credentials
          </span>
        </motion.div>

        <div className="mb-14 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2 className="font-display text-4xl font-extrabold leading-[1.02] tracking-[-0.03em] text-ink sm:text-5xl">
            Education, Experience &amp;{' '}
            <span className="font-serif font-normal italic text-gold">Credentials</span>.
          </h2>
          <p className="max-w-sm text-sm text-ink-2">
            Applying cybersecurity principles across university studies, completed IIT Patna training, and past industry internships.
          </p>
        </div>

        {/* Scroll-Drawn Trajectory Timeline */}
        <div ref={railRef} className="relative pl-8 sm:pl-12">
          <div className="absolute bottom-2 left-3 top-2 w-[2px] rounded-full bg-line sm:left-4" />
          <motion.div
            style={{ scaleY: smoothRail }}
            className="absolute bottom-2 left-3 top-2 w-[2px] origin-top rounded-full bg-gradient-to-b from-[var(--accent-jade)] via-[var(--accent-gold)] to-[var(--accent-jade)] sm:left-4"
          />

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {TRAJECTORY_ITEMS.map((item, idx) => {
              const Icon = item.type === 'Education' ? GraduationCap : Briefcase;
              const badgeCls =
                item.status === 'In Progress'
                  ? 'bg-jade-soft text-jade border-jade/25'
                  : item.status === 'Completed'
                  ? 'bg-gold-soft text-gold border-gold/25'
                  : 'bg-elevated text-ink-2 border-line';
              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ delay: idx * 0.08, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ y: -4 }}
                  className="luxury-glass specular-edge flex flex-col justify-between rounded-3xl p-6"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-elevated text-ink">
                        <Icon size={16} />
                      </span>
                      <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-ink-3">
                        {item.type}
                      </span>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[9.5px] font-bold uppercase tracking-wider ${badgeCls}`}
                    >
                      {item.active && <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-jade" />}
                      {item.status === 'Completed' && <Check size={10} strokeWidth={2.5} />}
                      {item.status}
                    </span>
                  </div>

                  <div className="mt-5">
                    <h3 className="font-display text-xl font-bold leading-snug text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-ink-2">{item.org}</p>
                    <p className="mt-3 text-sm leading-relaxed text-ink-2">{item.detail}</p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-4 font-mono text-[11px] text-ink-3">
                    <span>{item.period}</span>
                    {item.location && <span>{item.location}</span>}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* 8 Verified Certifications */}
        <div className="mt-20">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-gold">
                SECURITY CERTIFICATIONS · 08 VERIFIED
              </span>
              <h3 className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
                Red Teaming, AI Security &amp; Defense
              </h3>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {CERT_FILTERS.map((cat) => {
                const active = filter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setFilter(cat)}
                    className={`relative rounded-full px-3.5 py-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] transition-colors ${
                      active
                        ? 'text-white dark:text-[#06090E]'
                        : 'border border-line bg-surface text-ink-2 hover:text-ink'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="cert-tab-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        className="absolute inset-0 -z-10 rounded-full bg-jade"
                      />
                    )}
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div layout className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <AnimatePresence mode="popLayout">
              {filteredCerts.map((cert, idx) => (
                <SpotlightCert key={`${cert.name}-${cert.issuer}`} cert={cert} idx={idx} />
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CredentialsSection;
