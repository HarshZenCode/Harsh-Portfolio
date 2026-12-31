import { motion } from 'framer-motion';
import {
  BookOpen,
  Briefcase,
  CheckCircle2,
  GraduationCap,
  Layout,
  MapPin,
  Server,
  Sparkles,
  User,
} from 'lucide-react';
import { ABOUT_CONTENT } from '../data/skills';
import { PROFILE } from '../data/profile';
import SectionHeader from './SectionHeader';
import SpotlightCard from './SpotlightCard';
import profilePhoto from '../assets/harsh-profile.jpg';

const ICON_MAP = {
  User,
  Briefcase,
  GraduationCap,
  MapPin,
  Server,
  Layout,
  Sparkles,
};

export default function About() {
  return (
    <section id="about" className="relative py-20 sm:py-24 lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-32 -left-40 h-96 w-96 rounded-full bg-indigo-500/8 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={ABOUT_CONTENT.eyebrow}
          title={ABOUT_CONTENT.title}
          subtitle={ABOUT_CONTENT.subtitle}
        />

        {/* Bento Grid Layout */}
        <div className="mt-14 grid gap-4 lg:grid-cols-12">
          {/* Narrative Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <SpotlightCard className="h-full rounded-3xl border border-white/[0.09] bg-[#0b0c11]/90 p-7 shadow-xl shadow-black/40 sm:p-9">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
              />
              <p className="font-mono text-[11px] font-medium tracking-[0.16em] text-zinc-500 uppercase">
                Background
              </p>
              <div className="mt-5 space-y-4 text-[15px] leading-[1.75] text-zinc-300 sm:text-base">
                {ABOUT_CONTENT.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Profile Snapshot Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <SpotlightCard className="h-full rounded-3xl border border-white/[0.09] bg-[#0b0c11]/90 p-7 shadow-xl shadow-black/40">
              <div className="flex items-center gap-4 border-b border-white/[0.07] pb-6">
                <div className="shrink-0 rounded-full bg-gradient-to-tr from-white/50 via-sky-300/60 to-indigo-400/60 p-[2px]">
                  <img
                    src={profilePhoto}
                    alt={PROFILE.name}
                    className="h-14 w-14 rounded-full bg-white object-cover object-top"
                  />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] font-medium tracking-[0.18em] text-sky-300 uppercase">
                    Snapshot
                  </p>
                  <p className="mt-0.5 truncate font-display text-lg font-bold text-white">
                    {PROFILE.name}
                  </p>
                  <p className="truncate text-xs text-zinc-400">{PROFILE.role}</p>
                </div>
              </div>

              <dl className="mt-5 divide-y divide-white/[0.06]">
                {ABOUT_CONTENT.quickFacts.map((fact) => {
                  const Icon = ICON_MAP[fact.icon] ?? User;
                  return (
                    <div
                      key={fact.label}
                      className="flex items-center gap-3.5 py-3.5 first:pt-0 last:pb-0"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-zinc-300">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <dt className="text-[10px] font-medium tracking-[0.14em] text-zinc-500 uppercase">
                          {fact.label}
                        </dt>
                        <dd className="truncate text-sm font-medium text-zinc-100">
                          {fact.value}
                        </dd>
                      </div>
                    </div>
                  );
                })}
              </dl>
            </SpotlightCard>
          </motion.div>

          {/* 3 Focus Pillar Bento Cards */}
          {ABOUT_CONTENT.pillars.map((pillar, index) => {
            const Icon = ICON_MAP[pillar.icon] ?? Server;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -3 }}
                className="lg:col-span-4"
              >
                <SpotlightCard className="h-full rounded-3xl border border-white/[0.08] bg-[#0b0c11]/85 p-6 transition-[border-color] duration-300 hover:border-white/20">
                  <div
                    className={`mb-4 inline-flex h-10 w-10 items-center justify-center rounded-2xl border ${pillar.accent}`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="text-base font-semibold text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {pillar.description}
                  </p>
                </SpotlightCard>
              </motion.div>
            );
          })}

          {/* Full-width Core Foundations strip */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-12"
          >
            <SpotlightCard className="rounded-3xl border border-white/[0.08] bg-[#0b0c11]/85 px-6 py-5 sm:px-7">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex shrink-0 items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-400/25 bg-emerald-500/10 text-emerald-300">
                    <BookOpen className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white">
                      Core CS Foundations
                    </h3>
                    <p className="text-xs text-zinc-500">
                      Architecture &amp; fundamentals
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {ABOUT_CONTENT.foundations.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.03] px-3.5 py-1.5 text-xs font-medium text-zinc-200 transition hover:border-emerald-400/35 hover:text-white"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
