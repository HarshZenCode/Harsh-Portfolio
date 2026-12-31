import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Check, Copy, FileText, Mail, MapPin } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';
import HeroVisual from './HeroVisual';

const ROLE_HIGHLIGHTS = [
  'Java Full Stack Developer',
  'Spring Boot & REST APIs',
  'Spring Security & JWT',
  'React.js & Modern UI',
  'PostgreSQL & MySQL',
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.04,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Hero({ onResumeClick }) {
  const [copied, setCopied] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLE_HIGHLIGHTS.length);
    }, 2800);
    return () => window.clearInterval(interval);
  }, []);

  const scrollToSection = (event, selector) => {
    event.preventDefault();
    const target = document.querySelector(selector);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-5rem)] items-center overflow-hidden pt-10 pb-16 sm:pt-14 sm:pb-20 lg:py-20"
    >
      {/* Subtle architectural grid & studio lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-tech-grid [mask-image:radial-gradient(ellipse_75%_60%_at_50%_30%,black_25%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/3 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-indigo-500/12 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -right-24 h-[28rem] w-[28rem] rounded-full bg-sky-400/10 blur-[130px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Left Column — Editorial Copy */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7"
          >
            {/* Eyebrow badge */}
            <motion.div
              variants={itemVariants}
              className="mb-6 flex flex-wrap items-center gap-3"
            >
              <span className="inline-flex min-w-[205px] items-center gap-2 overflow-hidden rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-zinc-200 backdrop-blur">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={ROLE_HIGHLIGHTS[roleIndex]}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="whitespace-nowrap"
                  >
                    {ROLE_HIGHLIGHTS[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-400">
                <MapPin className="h-3.5 w-3.5 text-zinc-500" />
                {PROFILE.location}
              </span>
            </motion.div>

            {/* Name */}
            <motion.p
              variants={itemVariants}
              className="font-mono text-sm font-medium tracking-[0.14em] text-sky-300 uppercase"
            >
              Hello, I&apos;m {PROFILE.name}
            </motion.p>

            {/* Bold Editorial Headline */}
            <motion.h1
              variants={itemVariants}
              className="mt-3 text-[2.35rem] leading-[1.07] font-extrabold tracking-[-0.035em] text-gradient-accent sm:text-5xl lg:text-[3.55rem]"
            >
              {PROFILE.headline}
            </motion.h1>

            {/* Intro */}
            <motion.p
              variants={itemVariants}
              className="mt-6 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-[17px]"
            >
              {PROFILE.intro}
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              variants={itemVariants}
              className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
            >
              <motion.a
                href="#projects"
                onClick={(e) => scrollToSection(e, '#projects')}
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-zinc-950 shadow-[0_0_32px_-8px_rgba(255,255,255,0.5)] transition-colors duration-200 hover:bg-zinc-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                View My Projects
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </motion.a>

              <motion.a
                href="#contact"
                onClick={(e) => scrollToSection(e, '#contact')}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/14 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-white backdrop-blur transition-colors duration-200 hover:border-white/30 hover:bg-white/[0.09] focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <Mail className="h-4 w-4 text-zinc-300" />
                Contact Me
              </motion.a>

              <motion.button
                type="button"
                onClick={onResumeClick}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/14 bg-transparent px-6 py-3 text-sm font-semibold text-zinc-300 transition-colors duration-200 hover:border-sky-400/45 hover:bg-sky-400/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <FileText className="h-4 w-4 text-sky-300 transition-transform group-hover:-translate-y-0.5" />
                Resume
              </motion.button>
            </motion.div>

            {/* Minimal Social Row */}
            <motion.div
              variants={itemVariants}
              className="mt-10 flex flex-wrap items-center gap-4 border-t border-white/[0.08] pt-6"
            >
              <div className="flex items-center gap-2">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-zinc-300 transition duration-200 hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/[0.08] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  <GitHubIcon className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-zinc-300 transition duration-200 hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/[0.08] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  <LinkedInIcon className="h-4 w-4" />
                </a>
              </div>

              <span className="h-4 w-px bg-white/10" aria-hidden="true" />

              <div className="flex items-center gap-2">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="font-mono text-xs text-zinc-400 transition hover:text-white hover:underline underline-offset-4"
                >
                  {PROFILE.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label={copied ? 'Email copied' : 'Copy email address'}
                  title={copied ? 'Copied!' : 'Copy email'}
                  className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-zinc-400 transition hover:border-white/25 hover:bg-white/[0.08] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  {copied ? (
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column — Editorial Portrait Showcase */}
          <div className="lg:col-span-5">
            <HeroVisual />
          </div>
        </div>

        {/* Scroll Cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.85, duration: 0.6 }}
          className="mt-14 hidden justify-center lg:flex"
        >
          <a
            href="#about"
            onClick={(e) => scrollToSection(e, '#about')}
            aria-label="Scroll to About section"
            className="inline-flex flex-col items-center gap-1.5 font-mono text-[10px] tracking-[0.22em] text-zinc-500 uppercase transition hover:text-zinc-200"
          >
            <span>Scroll</span>
            <motion.span
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ArrowDown className="h-3.5 w-3.5" />
            </motion.span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
