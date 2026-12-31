import { ArrowUp, Mail } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/profile';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (event, href) => {
    event.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="relative border-t border-white/[0.08] bg-[#040406]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <a
              href="#home"
              onClick={(e) => handleLinkClick(e, '#home')}
              className="inline-flex items-center gap-2.5 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-white via-zinc-200 to-sky-200 font-mono text-[11px] font-bold tracking-wider text-zinc-950">
                HS
              </span>
              <span className="font-display text-sm font-bold tracking-[0.2em] text-white">
                {PROFILE.logoText}
              </span>
            </a>
            <p className="mt-2.5 text-sm text-zinc-400">{PROFILE.role}</p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2.5"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="rounded-md text-sm text-zinc-400 transition hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-zinc-300 transition hover:border-white/25 hover:bg-white/[0.08] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-zinc-300 transition hover:border-white/25 hover:bg-white/[0.08] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label={`Email ${PROFILE.email}`}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-zinc-300 transition hover:border-white/25 hover:bg-white/[0.08] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href="#home"
              onClick={(e) => handleLinkClick(e, '#home')}
              aria-label="Back to top"
              className="ml-2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-zinc-300 transition hover:border-white/25 hover:bg-white/[0.1] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <ArrowUp className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/[0.07] pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {currentYear} {PROFILE.name}. All rights reserved.
          </p>
          <a
            href={`mailto:${PROFILE.email}`}
            className="font-mono transition hover:text-zinc-200"
          >
            {PROFILE.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
