import { motion } from 'framer-motion';
import {
  BadgeCheck,
  Building2,
  GraduationCap,
  Megaphone,
  Sparkles,
  Users,
} from 'lucide-react';
import { LEADERSHIP } from '../data/credentials';
import SectionHeader from './SectionHeader';
import SpotlightCard from './SpotlightCard';

const META_ITEMS = [
  {
    label: 'Role',
    value: 'Campus Ambassador',
    icon: Megaphone,
    accent: 'text-sky-300 bg-sky-500/10 border-sky-400/25',
  },
  {
    label: 'Organization',
    value: 'SkillSpardha',
    icon: Building2,
    accent: 'text-indigo-300 bg-indigo-500/10 border-indigo-400/25',
  },
  {
    label: 'Academic Context',
    value: 'MCA · NIET, Greater Noida',
    icon: GraduationCap,
    accent: 'text-emerald-300 bg-emerald-500/10 border-emerald-400/25',
  },
];

export default function Leadership() {
  return (
    <section id="leadership" className="relative py-20 sm:py-24 lg:py-28">
      <div aria-hidden="true" className="section-beam mx-auto mb-20 max-w-6xl sm:mb-24" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-500/8 blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Leadership & Responsibilities"
          title="Campus Representation"
          subtitle="Leadership experience alongside my computer applications studies and full-stack software development."
        />

        <div className="mt-14 space-y-5">
          {LEADERSHIP.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="grid gap-4 lg:grid-cols-12"
            >
              {/* Primary Feature Card */}
              <SpotlightCard
                as="article"
                spotlightColor="rgba(56, 189, 248, 0.16)"
                className="group relative flex flex-col justify-between rounded-3xl border border-white/[0.1] bg-gradient-to-br from-[#0f131c] via-[#0b0c11] to-[#09121a] p-7 shadow-2xl shadow-black/50 transition-[border-color] duration-300 hover:border-sky-400/35 sm:p-9 lg:col-span-7"
              >
                {/* Decorative dot matrix backdrop */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-dot-matrix opacity-40 [mask-image:radial-gradient(ellipse_75%_65%_at_90%_15%,black_15%,transparent_100%)]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-sky-300/50 to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-sky-500/12 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                />

                <div className="relative">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/25 bg-sky-500/10 px-3 py-1 font-mono text-[10px] font-medium tracking-[0.14em] text-sky-300 uppercase">
                      <Sparkles className="h-3 w-3" />
                      {item.category}
                    </span>

                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[10px] text-zinc-300">
                      <BadgeCheck className="h-3.5 w-3.5 text-emerald-400" />
                      Campus Role
                    </span>
                  </div>

                  <div className="mt-7 flex items-center gap-5">
                    {/* Stylized icon medallion */}
                    <div className="relative shrink-0">
                      <div
                        aria-hidden="true"
                        className="absolute -inset-2 rounded-2xl bg-sky-500/20 blur-xl"
                      />
                      <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-sky-400/35 bg-gradient-to-br from-sky-500/20 to-indigo-500/15 text-sky-300 shadow-inner transition-transform duration-300 group-hover:scale-105">
                        <Megaphone className="h-7 w-7" />
                      </div>
                    </div>

                    <div className="min-w-0">
                      <h3 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                        {item.role}
                      </h3>
                      <p className="mt-1 inline-flex items-center gap-2 text-base font-medium text-sky-300">
                        <Users className="h-4 w-4 shrink-0" />
                        <span>{item.organization}</span>
                      </p>
                    </div>
                  </div>

                  <p className="mt-6 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-[15px]">
                    Served as a <span className="font-medium text-zinc-200">{item.role}</span> for{' '}
                    <span className="font-medium text-zinc-200">{item.organization}</span>, representing the organization within the campus community alongside my MCA studies and software development focus.
                  </p>
                </div>

                {/* Decorative tag bar */}
                <div className="relative mt-8 flex flex-wrap items-center gap-2 border-t border-white/[0.08] pt-5">
                  {['Leadership', 'Campus Representation', 'Student Initiative'].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/[0.09] bg-white/[0.03] px-3 py-1 font-mono text-[10.5px] text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </SpotlightCard>

              {/* Right Details Bento Stack */}
              <div className="grid gap-4 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1">
                {META_ITEMS.map((meta) => {
                  const Icon = meta.icon;
                  return (
                    <motion.div key={meta.label} whileHover={{ x: 4 }}>
                      <SpotlightCard className="flex h-full items-center gap-4 rounded-3xl border border-white/[0.08] bg-[#0b0c11]/90 p-5 shadow-xl shadow-black/35 transition-[border-color] duration-300 hover:border-white/20">
                        <div
                          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border ${meta.accent}`}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        <div className="min-w-0">
                          <p className="font-mono text-[10px] font-medium tracking-[0.14em] text-zinc-500 uppercase">
                            {meta.label}
                          </p>
                          <p className="mt-0.5 truncate text-sm font-semibold text-white sm:text-[15px]">
                            {meta.value}
                          </p>
                        </div>
                      </SpotlightCard>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
