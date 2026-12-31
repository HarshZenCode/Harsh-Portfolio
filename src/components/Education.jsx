import { motion } from 'framer-motion';
import { Building2, GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/credentials';
import SectionHeader from './SectionHeader';
import SpotlightCard from './SpotlightCard';

export default function Education() {
  return (
    <section id="education" className="relative py-20 sm:py-24 lg:py-28">
      <div aria-hidden="true" className="section-beam mx-auto mb-20 max-w-6xl sm:mb-24" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Education"
          title="Academic Background"
          subtitle="Degree qualifications building my foundation in computer applications and software engineering."
        />

        <div className="relative mx-auto mt-14 max-w-3xl">
          <motion.div
            aria-hidden="true"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute top-6 bottom-6 left-5 hidden w-px origin-top bg-gradient-to-b from-sky-400/60 via-indigo-400/40 to-transparent sm:block"
          />

          <div className="space-y-5">
            {EDUCATION.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.55,
                  delay: 0.15 + index * 0.15,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ x: 6 }}
                className="relative sm:pl-14"
              >
                <motion.span
                  aria-hidden="true"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    type: 'spring',
                    stiffness: 380,
                    damping: 20,
                    delay: 0.2 + index * 0.15,
                  }}
                  className={`absolute top-8 left-[0.95rem] hidden h-3 w-3 rounded-full ring-4 ring-[#050508] sm:block ${item.accent.dot}`}
                />

                <SpotlightCard
                  as="article"
                  className="group rounded-3xl border border-white/[0.09] bg-[#0b0c11]/90 p-6 shadow-xl shadow-black/35 transition-[border-color] duration-300 hover:border-white/22 sm:p-7"
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border transition-transform duration-300 group-hover:scale-105 ${item.accent.iconBox}`}
                    >
                      <GraduationCap className="h-6 w-6" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <span
                        className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider uppercase ${item.accent.badge}`}
                      >
                        {item.shortLabel}
                      </span>

                      <h3 className="mt-2.5 text-xl font-semibold text-white">
                        {item.degree}
                      </h3>

                      <p className="mt-2 inline-flex items-center gap-2 text-sm text-zinc-300">
                        <Building2 className="h-4 w-4 shrink-0 text-zinc-500" />
                        <span>{item.institution}</span>
                      </p>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
