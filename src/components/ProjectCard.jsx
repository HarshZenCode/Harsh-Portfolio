import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { GitHubIcon } from './SocialIcons';
import ProjectThumbnail from './ProjectThumbnail';
import SpotlightCard from './SpotlightCard';

export default function ProjectCard({ project, index }) {
  const hasLiveUrl = Boolean(project.liveUrl);
  const projectNumber = String(index + 1).padStart(2, '0');

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.52,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -6 }}
      className="h-full"
    >
      <SpotlightCard
        as="article"
        className="group flex h-full flex-col rounded-3xl border border-white/[0.09] bg-[#0b0c11]/95 shadow-2xl shadow-black/50 transition-[border-color,box-shadow] duration-300 hover:border-white/22"
      >
        {/* Top subtle edge sheen */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent ${project.accent.topLine} to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-100`}
        />

        {/* Visual Thumbnail */}
        <div className="relative h-48 w-full overflow-hidden border-b border-white/[0.07] sm:h-52">
          <div className="h-full w-full transition-transform duration-500 group-hover:scale-[1.04]">
            <ProjectThumbnail type={project.thumbnail} />
          </div>
          <span className="absolute top-3 right-3 rounded-full border border-white/15 bg-black/60 px-2.5 py-0.5 font-mono text-[10px] font-medium text-zinc-200 backdrop-blur-md">
            {projectNumber}
          </span>
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col p-6">
          <span
            className={`inline-flex w-fit items-center rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-wide uppercase ${project.accent.badge}`}
          >
            {project.category}
          </span>

          <h3 className="mt-3 text-xl font-bold tracking-tight text-white">
            {project.title}
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
            {project.description}
          </p>

          {/* Tech Stack */}
          <div className="mt-4 flex flex-wrap gap-1.5" aria-label={`${project.title} tech stack`}>
            {project.techStack.map((tech) => (
              <span
                key={`${project.id}-${tech}`}
                className="rounded-full border border-white/[0.09] bg-white/[0.03] px-2.5 py-1 font-mono text-[10.5px] font-medium text-zinc-200"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Key Features */}
          <div className="mt-5 border-t border-white/[0.07] pt-4">
            <p className="mb-2.5 font-mono text-[10.5px] font-medium tracking-[0.14em] text-zinc-500 uppercase">
              Key Features
            </p>
            <ul className="space-y-1.5">
              {project.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2 text-xs leading-relaxed text-zinc-300"
                >
                  <CheckCircle2
                    className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${project.accent.check}`}
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Actions pinned bottom */}
          <div
            className={`mt-auto pt-6 ${
              hasLiveUrl ? 'grid grid-cols-1 gap-2.5 sm:grid-cols-2' : 'flex'
            }`}
          >
            {hasLiveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-white px-4 py-2.5 text-xs font-semibold text-zinc-950 transition duration-200 hover:bg-zinc-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                Live Demo
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center justify-center gap-2 rounded-full border border-white/14 bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-zinc-100 transition duration-200 hover:border-white/30 hover:bg-white/[0.09] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                hasLiveUrl ? '' : 'w-full'
              }`}
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              View GitHub
            </a>
          </div>
        </div>
      </SpotlightCard>
    </motion.div>
  );
}
