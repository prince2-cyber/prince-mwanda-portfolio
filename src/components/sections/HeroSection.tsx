import { navLinks, profile } from '../../data/profile';
import ContactButton from '../ContactButton';
import FadeIn from '../FadeIn';
import Magnet from '../Magnet';

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative flex h-screen flex-col"
      style={{ overflowX: 'clip' }}
    >
      <div className="relative z-30">
        <FadeIn delay={0} y={-20}>
          <nav
            aria-label="Primary"
            className="flex items-center justify-between px-6 pt-6 md:px-10 md:pt-8"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium uppercase tracking-wider text-[#D7E2EA] transition-opacity duration-200 hover:opacity-70 md:text-lg lg:text-[1.4rem]"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </FadeIn>
      </div>

      <div className="mt-6 overflow-hidden sm:mt-4 md:-mt-5">
        <FadeIn delay={0.15} y={40}>
          <h1 className="hero-heading w-full whitespace-nowrap text-center text-[12vw] font-black uppercase leading-none tracking-tight sm:text-[12.8vw] md:text-[13.2vw] lg:text-[13.8vw]">
            Hi, i&apos;m prince
          </h1>
        </FadeIn>
      </div>

      <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 w-[280px] -translate-x-1/2 -translate-y-1/2 sm:bottom-0 sm:top-auto sm:w-[360px] sm:translate-y-0 md:w-[440px] lg:w-[520px]">
        <Magnet
          padding={150}
          strength={3}
          activeTransition="transform 0.3s ease-out"
          inactiveTransition="transform 0.6s ease-in-out"
        >
          <FadeIn delay={0.6} y={30}>
            <img
              src="/images/hero-portrait.webp"
              alt="3D-rendered character art used as a placeholder for Prince's portrait"
              className="w-full select-none"
            />
          </FadeIn>
        </Magnet>
      </div>

      <div className="relative z-20 mt-auto flex items-end justify-between gap-4 px-6 pb-7 sm:px-8 sm:pb-8 md:px-10 md:pb-10">
        <FadeIn delay={0.35} y={20} className="min-w-0">
          <p
            className="max-w-[160px] font-light uppercase leading-snug tracking-wide text-[#D7E2EA] sm:max-w-[220px] md:max-w-[260px]"
            style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.5rem)' }}
          >
            {profile.heroLine}
          </p>
        </FadeIn>
        <FadeIn delay={0.5} y={20}>
          <ContactButton />
        </FadeIn>
      </div>
    </section>
  );
}
