import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { MapPin, ShieldCheck, Check } from 'lucide-react';
import { PRINCIPLES, PROFILE, STORY_METRICS } from '../data/siteData';

const StorySection = () => {
  const fanRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: fanRef,
    offset: ['start end', 'center center'],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 110, damping: 24 });

  // Clean scroll-driven 3D perspective fan opening into a crisp row
  const leftCardRotate = useTransform(smooth, [0, 1], [12, 0]);
  const rightCardRotate = useTransform(smooth, [0, 1], [-12, 0]);
  const cardLift = useTransform(smooth, [0, 1], [38, 0]);
  const cardScale = useTransform(smooth, [0, 1], [0.93, 1]);

  return (
    <section id="story" className="relative z-10 w-full py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.65 }}
          className="mb-14 flex items-center gap-4"
        >
          <span className="font-mono text-xs font-bold tracking-[0.26em] text-jade">01</span>
          <div className="h-px flex-1 bg-line-strong" />
          <span className="font-mono text-xs uppercase tracking-[0.26em] text-ink-3">
            About Me &amp; Philosophy
          </span>
        </motion.div>

        {/* Main Split: Large Prominent Editorial Portrait Card + Rich 3-Paragraph Story */}
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Prominent Portrait Column */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:sticky lg:top-24 lg:col-span-5"
          >
            <div className="luxury-glass specular-edge overflow-hidden rounded-[30px] p-5">
              {/* Large High-Visibility Framed Headshot */}
              <div
                className="relative aspect-[4/4.3] w-full overflow-hidden rounded-[22px] border border-line"
                style={{
                  background:
                    'radial-gradient(circle at 50% 30%, var(--accent-gold-soft) 0%, var(--accent-jade-soft) 55%, var(--bg-elevated) 100%)',
                }}
              >
                <img
                  src="/avatar.png"
                  alt="Sujay Lokhande"
                  className="h-full w-full object-contain object-bottom pt-4 drop-shadow-[0_18px_28px_rgba(0,0,0,0.22)]"
                />
                {/* Subtle biometric sheen line */}
                <motion.div
                  aria-hidden
                  animate={{ y: ['-20%', '520%'] }}
                  transition={{ duration: 5.5, repeat: Infinity, ease: 'linear' }}
                  className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-transparent via-[var(--accent-jade)]/20 to-transparent"
                />
                <div className="absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full border border-line bg-[var(--bg-surface-solid)]/85 px-3 py-1 font-mono text-[9.5px] font-bold uppercase tracking-wider text-jade backdrop-blur-md">
                  <ShieldCheck size={12} />
                  <span>Verified Profile</span>
                </div>
              </div>

              <div className="mt-5 flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-display text-2xl font-extrabold tracking-tight text-ink">
                    {PROFILE.name}
                  </h3>
                  <p className="mt-0.5 text-xs font-medium text-ink-2">{PROFILE.role}</p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-jade-soft px-2.5 py-1 font-mono text-[10px] font-bold text-jade">
                  <Check size={11} />
                  IIT Patna
                </span>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-4 font-mono text-[11px] text-ink-3">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={12} className="text-gold" />
                  {PROFILE.location}
                </span>
                <span className="font-semibold text-ink">Open to Sec &amp; AI Roles</span>
              </div>
            </div>
          </motion.div>

          {/* Right Rich Multi-Paragraph Engineering Bio + 4 Metrics */}
          <div className="flex flex-col lg:col-span-7">
            <motion.h2
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-3xl font-extrabold leading-[1.06] tracking-[-0.03em] text-ink sm:text-5xl"
            >
              Understanding how systems{' '}
              <span className="font-serif font-normal italic text-gold">break</span> so the ones I build{' '}
              <span className="text-jade">don&apos;t</span>.
            </motion.h2>

            <div className="mt-7 space-y-5 text-base leading-[1.82] text-ink-2">
              {PROFILE.storyParagraphs.map((para, idx) => (
                <motion.p
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.65, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                >
                  {para}
                </motion.p>
              ))}
            </div>

            {/* 4 Key Figures Grid */}
            <div className="mt-9 grid grid-cols-2 gap-3.5 sm:grid-cols-4">
              {STORY_METRICS.map((m, idx) => (
                <motion.div
                  key={m.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ delay: idx * 0.07, duration: 0.6 }}
                  whileHover={{ y: -4 }}
                  className="luxury-glass rounded-2xl p-4"
                >
                  <p className="font-display text-2xl font-extrabold tracking-tight text-ink">
                    {m.value}
                  </p>
                  <p className="mt-1 font-mono text-[10px] font-bold uppercase tracking-wider text-jade">
                    {m.label}
                  </p>
                  <p className="mt-1 text-[11px] text-ink-3">{m.note}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll-Scrubbed 3D Fanning Engineering Principles */}
        <div ref={fanRef} className="mt-20" style={{ perspective: '1300px' }}>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {PRINCIPLES.map((p, idx) => {
              const rotY = idx === 0 ? leftCardRotate : idx === 2 ? rightCardRotate : 0;
              return (
                <motion.div
                  key={p.code}
                  style={{ rotateY: rotY, y: cardLift, scale: cardScale }}
                  whileHover={{ y: -6 }}
                  className="luxury-glass specular-edge rounded-3xl p-6 will-change-transform"
                >
                  <span className="font-mono text-xs font-bold tracking-[0.2em] text-gold">
                    {p.code} // PRINCIPLE
                  </span>
                  <h3 className="mt-3 font-display text-xl font-bold text-ink">{p.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-2">{p.body}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default StorySection;
