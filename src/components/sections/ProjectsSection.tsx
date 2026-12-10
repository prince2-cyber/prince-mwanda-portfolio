import { useRef } from 'react';
import { useScroll } from 'framer-motion';
import { profile, projects } from '../../data/profile';
import ContactButton from '../ContactButton';
import FadeIn from '../FadeIn';
import ProjectCard from '../ProjectCard';

export default function ProjectsSection() {
  const cardsRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardsRef,
    offset: ['start start', 'end end'],
  });

  return (
    <section
      id="projects"
      className="relative z-10 -mt-10 rounded-t-[40px] bg-[#0C0C0C] px-5 pb-16 pt-20 sm:-mt-12 sm:rounded-t-[50px] sm:px-8 md:-mt-14 md:rounded-t-[60px] md:px-10 md:pt-24"
    >
      <FadeIn delay={0} y={40} className="text-center">
        <h2
          className="hero-heading font-black uppercase leading-none tracking-tight"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Project
        </h2>
      </FadeIn>

      <div className="mx-auto mt-6 max-w-3xl text-center">
        <p
          className="font-light leading-relaxed text-[#D7E2EA]/45"
          style={{ fontSize: 'clamp(0.78rem, 1.2vw, 0.95rem)' }}
        >
          Selected work  -  case studies, product concepts and brand systems.
          Card imagery uses real project assets where available; interface
          exports are still pending for ZimParks and Chicco&apos;s Tours.
        </p>
      </div>

      <div
        ref={cardsRef}
        className="mt-16 flex flex-col sm:mt-20 md:mt-28"
        style={{ overflowX: 'clip' }}
      >
        {projects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index}
            total={projects.length}
            progress={scrollYProgress}
          />
        ))}
      </div>

      <div
        id="contact"
        className="mx-auto mt-20 max-w-5xl border-t border-[#D7E2EA]/15 pt-10 sm:mt-24"
      >
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-end">
          <div>
            <p className="text-[0.6rem] uppercase tracking-[0.3em] text-[#D7E2EA]/45">
              Let&apos;s work together
            </p>
            <h3
              className="hero-heading mt-3 font-black uppercase leading-none tracking-tight"
              style={{ fontSize: 'clamp(1.8rem, 4.6vw, 3.4rem)' }}
            >
              Have an idea in mind?
            </h3>
            <p className="mt-4 max-w-md font-light leading-relaxed text-[#D7E2EA]/60">
              Open to remote roles, internships and collaborations in product
              design, UI/UX and brand design. {profile.tagline}
            </p>
            <p className="mt-5 text-xs uppercase tracking-[0.25em] text-[#D7E2EA]/40">
              {profile.name} · {profile.location}
            </p>
          </div>
          <ContactButton href={`mailto:${profile.email}`} />
        </div>

        <p className="mt-12 text-[0.6rem] uppercase tracking-[0.25em] text-[#D7E2EA]/25">
          © {new Date().getFullYear()} {profile.name}  -  {profile.role}
        </p>
      </div>
    </section>
  );
}
