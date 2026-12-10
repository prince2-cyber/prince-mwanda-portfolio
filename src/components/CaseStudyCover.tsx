import type { Project } from '../data/profile';

type CaseStudyCoverProps = {
  project: Project;
};

/**
 * Designed stand-in for projects whose interface exports are not available
 * yet. It is deliberately typographic (no invented screenshots).
 */
export default function CaseStudyCover({ project }: CaseStudyCoverProps) {
  const accent = project.cover?.accent ?? '#B600A8';

  return (
    <div
      className="relative flex flex-col justify-between overflow-hidden rounded-[40px] border border-[#D7E2EA]/15 p-6 sm:rounded-[50px] sm:p-8 md:rounded-[60px] md:p-10"
      style={{
        height: 'clamp(230px, 40vw, 480px)',
        background: `radial-gradient(130% 120% at 12% 0%, ${accent}55 0%, #121212 46%, #0A0A0A 100%)`,
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.16]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #D7E2EA 1px, transparent 1px), linear-gradient(to bottom, #D7E2EA 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          WebkitMaskImage:
            'radial-gradient(75% 75% at 25% 15%, black, transparent)',
          maskImage: 'radial-gradient(75% 75% at 25% 15%, black, transparent)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full blur-3xl"
        style={{ background: accent, opacity: 0.25 }}
      />

      <div className="relative flex items-start justify-between gap-4">
        <p className="text-[0.6rem] uppercase tracking-[0.3em] text-[#D7E2EA]/50">
          Case study
        </p>
        <p className="text-[0.6rem] uppercase tracking-[0.3em] text-[#D7E2EA]/35">
          {project.number}
        </p>
      </div>

      <div className="relative">
        <h4
          className="hero-heading font-black uppercase leading-[0.92] tracking-tight"
          style={{ fontSize: 'clamp(1.6rem, 4.4vw, 3.2rem)' }}
        >
          {project.name}
        </h4>
        <ul className="mt-4 flex flex-wrap gap-2">
          {project.cover?.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-[#D7E2EA]/20 px-3 py-1 text-[0.58rem] uppercase tracking-[0.18em] text-[#D7E2EA]/60"
            >
              {tag}
            </li>
          ))}
        </ul>
      </div>

      <p className="relative flex items-center gap-2 text-[0.58rem] uppercase tracking-[0.25em] text-[#D7E2EA]/35">
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 rounded-full"
          style={{ background: accent }}
        />
        Interface exports pending
      </p>
    </div>
  );
}
