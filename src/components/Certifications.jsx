import { motion } from 'framer-motion';
import { Award, BadgeCheck, Trophy } from 'lucide-react';
import { ACHIEVEMENTS, CERTIFICATIONS } from '../data/credentials';
import SectionHeader from './SectionHeader';
import SpotlightCard from './SpotlightCard';

export default function Certifications() {
  return (
    <section id="certifications" className="relative py-20 sm:py-24 lg:py-28">
      <div aria-hidden="true" className="section-beam mx-auto mb-20 max-w-6xl sm:mb-24" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Certifications & Achievements"
          title="Verified Credentials & Milestones"
          subtitle="Technical certifications and academic milestones supporting my foundation in Java, cloud computing, problem solving, and Generative AI."
        />

        {/* Certifications */}
        <div className="mt-14">
          <div className="mb-5 flex items-center gap-2.5">
            <BadgeCheck className="h-4 w-4 text-sky-400" />
            <h3 className="font-mono text-[11px] font-medium tracking-[0.16em] text-zinc-400 uppercase">
              Certifications
            </h3>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {CERTIFICATIONS.map((cert, index) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.48,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -4 }}
              >
                <SpotlightCard
                  as="article"
                  className="group h-full rounded-3xl border border-white/[0.09] bg-[#0b0c11]/90 p-6 shadow-xl shadow-black/35 transition-[border-color] duration-300 hover:border-white/22 sm:p-7"
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border transition-transform duration-300 group-hover:scale-105 ${cert.accent.iconBox}`}
                    >
                      <Award className="h-6 w-6" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <span
                        className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-wide uppercase ${cert.accent.pill}`}
                      >
                        Certification
                      </span>
                      <h4 className="mt-2.5 text-lg font-semibold leading-snug text-white">
                        {cert.title}
                      </h4>
                      <p className="mt-1.5 text-sm text-zinc-400">
                        Issued by{' '}
                        <span className="font-medium text-zinc-200">{cert.issuer}</span>
                      </p>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div className="mt-12">
          <div className="mb-5 flex items-center gap-2.5">
            <Trophy className="h-4 w-4 text-amber-400" />
            <h3 className="font-mono text-[11px] font-medium tracking-[0.16em] text-zinc-400 uppercase">
              Achievements
            </h3>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {ACHIEVEMENTS.map((achievement, index) => (
              <motion.div
                key={achievement.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.48,
                  delay: (index + 2) * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -4 }}
              >
                <SpotlightCard
                  spotlightColor="rgba(251, 191, 36, 0.1)"
                  className="flex h-full items-start gap-4 rounded-3xl border border-white/[0.08] bg-[#0b0c11]/85 p-6 transition-[border-color] duration-300 hover:border-amber-400/30"
                >
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border ${achievement.accent}`}
                  >
                    <Trophy className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <span className="font-mono text-[10px] font-medium tracking-[0.14em] text-zinc-500 uppercase">
                      {achievement.category}
                    </span>
                    <p className="mt-1.5 text-base font-medium leading-snug text-zinc-100">
                      {achievement.title}
                    </p>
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
