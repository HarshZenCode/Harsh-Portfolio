const MARQUEE_ITEMS = [
  'Java',
  'Spring Boot',
  'Spring Security',
  'JWT Auth',
  'React.js',
  'PostgreSQL',
  'MySQL',
  'Hibernate',
  'Spring Data JPA',
  'REST APIs',
  'Docker',
  'Redis',
  'Tailwind CSS',
  'Spring AI',
];

export default function TechMarquee() {
  return (
    <div
      aria-label="Core technology stack marquee"
      className="marquee-wrapper relative overflow-hidden border-y border-white/[0.06] bg-[#08080c]/80 py-5 backdrop-blur"
    >
      {/* Side edge fades */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[#050508] to-transparent sm:w-32"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[#050508] to-transparent sm:w-32"
      />

      <div className="animate-marquee items-center">
        {[0, 1].map((copy) => (
          <div
            key={copy}
            aria-hidden={copy === 1}
            className="flex shrink-0 items-center gap-8 pr-8 sm:gap-12 sm:pr-12"
          >
            {MARQUEE_ITEMS.map((item) => (
              <span
                key={`${copy}-${item}`}
                className="flex items-center gap-8 font-mono text-xs font-medium tracking-[0.16em] text-zinc-400 uppercase transition-colors hover:text-white sm:gap-12 sm:text-[13px]"
              >
                <span>{item}</span>
                <span className="h-1 w-1 rounded-full bg-sky-400/50" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
