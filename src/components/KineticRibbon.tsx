import { motion, useScroll, useVelocity, useTransform, useSpring } from 'framer-motion';

const ITEMS = [
  'BIOMETRIC ANTI-FRAUD',
  'DVR/NVR FORENSICS',
  'MULTI-KEY AI PIPELINES',
  'PASSIVE OSINT',
  'KALI LINUX LAB',
  'FASTAPI + WEBSOCKETS',
  'CROSS-PLATFORM APK & EXE',
  'IDS / DPI SECURITY',
];

const KineticRibbon = () => {
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smoothVel = useSpring(velocity, { stiffness: 120, damping: 24 });
  const skewX = useTransform(smoothVel, [-1800, 0, 1800], [-6, 0, 6]);
  const xShift = useTransform(scrollY, [0, 5000], [0, -480]);

  return (
    <div className="relative z-10 overflow-hidden border-y border-line bg-surface/65 py-4 backdrop-blur-md">
      <motion.div
        style={{ x: xShift, skewX }}
        className="flex w-max items-center gap-8 whitespace-nowrap will-change-transform"
      >
        {[...ITEMS, ...ITEMS, ...ITEMS].map((item, idx) => (
          <span key={`${item}-${idx}`} className="inline-flex items-center gap-8">
            <span className="font-display text-sm font-bold uppercase tracking-[0.2em] text-ink-2 sm:text-base">
              {item}
            </span>
            <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
          </span>
        ))}
      </motion.div>
    </div>
  );
};

export default KineticRibbon;
