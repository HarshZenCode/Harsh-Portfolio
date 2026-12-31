import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { PROJECTS } from '../data/projects';
import SectionHeader from './SectionHeader';
import ProjectCard from './ProjectCard';
import { GitHubIcon } from './SocialIcons';

export default function Projects() {
  return (
    <section id="projects" className="relative py-20 sm:py-24 lg:py-28">
      <div aria-hidden="true" className="section-beam mx-auto mb-20 max-w-6xl sm:mb-24" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-28 left-1/3 h-96 w-96 -translate-x-1/2 rounded-full bg-indigo-500/8 blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Featured Projects"
          title="Selected Work & Applications"
          subtitle="Full-stack web platforms and core Java applications built with secure authentication, relational databases, and clean layered architecture."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, index) => (
            <div
              key={project.id}
              className={
                PROJECTS.length === 3 && index === 2
                  ? 'md:col-span-2 lg:col-span-1'
                  : ''
              }
            >
              <ProjectCard project={project} index={index} />
            </div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 flex justify-center"
        >
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.03] px-5 py-2.5 text-sm font-medium text-zinc-200 backdrop-blur transition hover:border-white/25 hover:bg-white/[0.07] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            <GitHubIcon className="h-4 w-4 text-zinc-300" />
            <span>Explore more on GitHub</span>
            <ArrowUpRight className="h-4 w-4 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
