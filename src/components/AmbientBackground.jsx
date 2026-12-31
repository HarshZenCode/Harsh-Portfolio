import { motion } from 'framer-motion';

export default function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Slowly drifting indigo orb */}
      <motion.div
        animate={{
          x: [0, 60, -30, 0],
          y: [0, -40, 30, 0],
          scale: [1, 1.08, 0.96, 1],
        }}
        transition={{
          duration: 24,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute -top-32 left-[15%] h-[30rem] w-[30rem] rounded-full bg-indigo-500/10 blur-[140px]"
      />

      {/* Slowly drifting sky orb */}
      <motion.div
        animate={{
          x: [0, -55, 35, 0],
          y: [0, 50, -25, 0],
          scale: [1, 0.94, 1.07, 1],
        }}
        transition={{
          duration: 28,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-[38%] -right-28 h-[28rem] w-[28rem] rounded-full bg-sky-400/9 blur-[140px]"
      />

      {/* Slowly drifting emerald orb */}
      <motion.div
        animate={{
          x: [0, 45, -40, 0],
          y: [0, -35, 25, 0],
          scale: [1, 1.06, 0.95, 1],
        }}
        transition={{
          duration: 32,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute bottom-[8%] left-[10%] h-[26rem] w-[26rem] rounded-full bg-emerald-400/7 blur-[140px]"
      />
    </div>
  );
}
