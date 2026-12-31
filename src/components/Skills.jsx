import { motion } from 'framer-motion';
import {
  BookOpen,
  Boxes,
  Braces,
  Brain,
  Cloud,
  Code2,
  Cpu,
  Database,
  FileCode2,
  FlaskConical,
  GitBranch,
  Globe,
  HardDrive,
  Kanban,
  KeyRound,
  Layers,
  Layout,
  MessageSquare,
  Server,
  ShieldCheck,
  Sparkles,
  Terminal,
  Workflow,
  Wrench,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/skills';
import SectionHeader from './SectionHeader';
import SpotlightCard from './SpotlightCard';
import { GitHubIcon } from './SocialIcons';

const ICON_MAP = {
  BookOpen,
  Boxes,
  Braces,
  Brain,
  Cloud,
  Code2,
  Cpu,
  Database,
  FileCode2,
  FlaskConical,
  GitBranch,
  GitHub: GitHubIcon,
  Globe,
  HardDrive,
  Kanban,
  KeyRound,
  Layers,
  Layout,
  MessageSquare,
  Server,
  ShieldCheck,
  Sparkles,
  Terminal,
  Workflow,
  Wrench,
};

export default function Skills() {
  return (
    <section id="skills" className="relative py-20 sm:py-24 lg:py-28">
      <div aria-hidden="true" className="section-beam mx-auto mb-20 max-w-6xl sm:mb-24" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-0 h-96 w-96 -translate-y-1/2 rounded-full bg-sky-500/7 blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Technical Skills"
          title="My Engineering Toolkit"
          subtitle="A focused stack spanning backend Java systems, modern React interfaces, relational databases, developer tooling, and Generative AI."
        />

        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, index) => {
            const CategoryIcon = ICON_MAP[category.icon] ?? Code2;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.48,
                  delay: index * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -4 }}
              >
                <SpotlightCard className="group flex h-full flex-col rounded-3xl border border-white/[0.08] bg-[#0b0c11]/90 p-6 shadow-xl shadow-black/35 transition-[border-color] duration-300 hover:border-white/20">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-60 transition-opacity group-hover:opacity-100"
                  />

                  <div className="flex items-start justify-between gap-3">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border transition-transform duration-300 group-hover:scale-105 ${category.accent.iconBox}`}
                    >
                      <CategoryIcon className="h-5 w-5" />
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-zinc-400">
                      <span className={`h-1.5 w-1.5 rounded-full ${category.accent.dot}`} />
                      {category.skills.length}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-semibold text-white">
                    {category.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
                    {category.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {category.skills.map((skill, skillIndex) => {
                      const SkillIcon = ICON_MAP[skill.icon] ?? Code2;
                      return (
                        <motion.span
                          key={`${category.id}-${skill.name}`}
                          initial={{ opacity: 0, scale: 0.88 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true, amount: 0.2 }}
                          transition={{
                            duration: 0.3,
                            delay: Math.min(skillIndex * 0.035, 0.35),
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          whileHover={{ y: -2, scale: 1.04 }}
                          className="inline-flex cursor-default items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-zinc-200 transition-colors duration-200 hover:border-white/25 hover:bg-white/[0.09] hover:text-white"
                        >
                          <SkillIcon className="h-3.5 w-3.5 shrink-0 text-zinc-400" />
                          <span>{skill.name}</span>
                        </motion.span>
                      );
                    })}
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
