import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Code2, Database, MapPin, ShieldCheck } from 'lucide-react';
import profilePhoto from '../assets/harsh-profile.jpg';
import { PROFILE } from '../data/profile';

const FLOATING_CHIPS = [
  {
    label: 'Java · Spring Boot',
    icon: Code2,
    position: 'top-6 -left-3 sm:-left-6',
    delay: 0.45,
    floatY: [0, -7, 0],
    floatDuration: 4.8,
    accent: 'text-sky-300',
  },
  {
    label: 'Security · JWT',
    icon: ShieldCheck,
    position: 'top-1/2 -right-3 sm:-right-6 -translate-y-1/2',
    delay: 0.55,
    floatY: [0, 8, 0],
    floatDuration: 5.5,
    accent: 'text-emerald-300',
  },
  {
    label: 'PostgreSQL · MySQL',
    icon: Database,
    position: 'bottom-24 -left-3 sm:-left-6',
    delay: 0.65,
    floatY: [0, -6, 0],
    floatDuration: 6.2,
    accent: 'text-indigo-300',
  },
];

export default function HeroVisual() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, 42]);
  const parallaxScale = useTransform(scrollYProgress, [0, 1], [1, 0.96]);

  return (
    <motion.div
      ref={containerRef}
      style={{ y: parallaxY, scale: parallaxScale }}
      initial={{ opacity: 0, scale: 0.93, y: 26 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-full max-w-[23rem] sm:max-w-[25rem]"
    >
      {/* Breathing ambient studio halo behind portrait frame */}
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.7, 1, 0.7], scale: [1, 1.05, 1] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -inset-8 rounded-[3rem] bg-gradient-to-tr from-indigo-500/22 via-sky-400/16 to-emerald-400/12 blur-3xl"
      />

      {/* Subtle rotating accent ring */}
      <motion.div
        aria-hidden="true"
        animate={{ rotate: 360 }}
        transition={{ duration: 55, repeat: Infinity, ease: 'linear' }}
        className="pointer-events-none absolute -inset-5 hidden rounded-[2.6rem] border border-dashed border-white/[0.08] sm:block"
      />

      {/* Editorial Portrait Card */}
      <motion.div
        whileHover={{ y: -5 }}
        transition={{ type: 'spring', stiffness: 280, damping: 24 }}
        className="relative overflow-hidden rounded-[2rem] border border-white/12 bg-[#0c0d12] p-2.5 shadow-[0_32px_90px_-24px_rgba(0,0,0,0.95)]"
      >
        {/* Top light sheen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent"
        />

        {/* Inner Portrait Container */}
        <div className="relative aspect-[4/4.6] w-full overflow-hidden rounded-[1.5rem] bg-gradient-to-b from-[#f1f3f6] via-[#e9ecf2] to-[#d9dee8]">
          <img
            src={profilePhoto}
            alt={`${PROFILE.name} - ${PROFILE.role}`}
            className="h-full w-full object-cover object-top contrast-[1.04] saturate-[0.96] transition-transform duration-700 hover:scale-[1.04]"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 shadow-[inset_0_0_55px_rgba(5,5,8,0.22)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#08090e] via-[#08090e]/75 to-transparent"
          />

          <div className="absolute inset-x-0 bottom-0 p-5">
            <div className="flex items-end justify-between gap-3">
              <div>
                <p className="font-display text-lg font-bold tracking-tight text-white">
                  {PROFILE.name}
                </p>
                <p className="mt-0.5 text-xs font-medium text-sky-300">
                  {PROFILE.role}
                </p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-white/15 bg-black/50 px-2.5 py-1 font-mono text-[10px] text-zinc-200 backdrop-blur-md">
                <MapPin className="h-3 w-3 text-sky-300" />
                Noida
              </span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Staggered Floating Stack Badges */}
      {FLOATING_CHIPS.map((chip) => {
        const Icon = chip.icon;
        return (
          <motion.div
            key={chip.label}
            initial={{ opacity: 0, scale: 0.85, y: 12 }}
            animate={{
              opacity: 1,
              scale: 1,
              y: chip.floatY,
            }}
            transition={{
              opacity: { duration: 0.5, delay: chip.delay },
              scale: { duration: 0.5, delay: chip.delay },
              y: {
                duration: chip.floatDuration,
                delay: chip.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              },
            }}
            whileHover={{ scale: 1.07 }}
            className={`absolute z-10 hidden cursor-default items-center gap-2 rounded-full border border-white/14 bg-[#0c0d14]/92 px-3.5 py-2 text-[11px] font-medium text-zinc-100 shadow-xl shadow-black/60 backdrop-blur-xl sm:inline-flex ${chip.position}`}
          >
            <Icon className={`h-3.5 w-3.5 ${chip.accent}`} />
            <span className="whitespace-nowrap font-mono">{chip.label}</span>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
