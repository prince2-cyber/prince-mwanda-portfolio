import { motion, useTransform } from 'framer-motion';
import type { MotionValue } from 'framer-motion';
import type { Project } from '../data/profile';
import CaseStudyCover from './CaseStudyCover';
import LiveProjectButton from './LiveProjectButton';

type ProjectCardProps = {
  project: Project;
  index: number;
  total: number;
  progress: MotionValue<number>;
};

export default function ProjectCard({
  project,
  index,
  total,
  progress,
}: ProjectCardProps) {
  const targetScale = 1 - (total - 1 - index) * 0.03;
  const scale = useTransform(progress, [index / total, 1], [1, targetScale]);

  return (
    <div className="sticky top-24 flex h-[85vh] items-start justify-center md:top-32">
      <motion.article
        style={{
          scale,
          transformOrigin: 'top center',
          marginTop: index * 28,
        }}
        className="flex w-full max-w-6xl flex-col gap-4 rounded-[40px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 will-change-transform sm:gap-5 sm:rounded-[50px] sm:p-6 md:rounded-[60px] md:p-8"
      >
        <div className="flex items-start justify-between gap-3 sm:items-center sm:gap-6">
          <div className="flex min-w-0 items-center gap-3 sm:gap-6">
            <span
              className="hero-heading shrink-0 font-black leading-none tracking-tight"
              style={{ fontSize: 'clamp(2.5rem, 8vw, 130px)' }}
            >
              {project.number}
            </span>
            <div className="min-w-0">
              <p className="text-[0.55rem] uppercase tracking-[0.28em] text-[#D7E2EA]/45 sm:text-xs">
                {project.category}
              </p>
              <h3
                className="mt-1 font-medium uppercase leading-tight tracking-tight text-[#D7E2EA]"
                style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
              >
                {project.name}
              </h3>
              <p
                className="mt-2 hidden max-w-md font-light leading-relaxed text-[#D7E2EA]/55 sm:block"
                style={{ fontSize: 'clamp(0.75rem, 1.05vw, 0.95rem)' }}
              >
                {project.summary}
              </p>
            </div>
          </div>
          <div className="hidden md:block">
            <LiveProjectButton label={project.status} />
          </div>
        </div>

        {project.images.length === 3 ? (
          <div className="grid grid-cols-[40%_60%] gap-3">
            <div className="flex flex-col gap-3">
              <img
                src={project.images[0].src}
                alt={project.images[0].alt}
                loading="lazy"
                decoding="async"
                className="w-full rounded-[40px] object-cover sm:rounded-[50px] md:rounded-[60px]"
                style={{ height: 'clamp(130px, 16vw, 230px)' }}
              />
              <img
                src={project.images[1].src}
                alt={project.images[1].alt}
                loading="lazy"
                decoding="async"
                className="w-full rounded-[40px] object-cover sm:rounded-[50px] md:rounded-[60px]"
                style={{ height: 'clamp(160px, 22vw, 340px)' }}
              />
            </div>
            <img
              src={project.images[2].src}
              alt={project.images[2].alt}
              loading="lazy"
              decoding="async"
              className="h-full w-full rounded-[40px] object-cover sm:rounded-[50px] md:rounded-[60px]"
            />
          </div>
        ) : project.images.length === 1 ? (
          <img
            src={project.images[0].src}
            alt={project.images[0].alt}
            loading="lazy"
            decoding="async"
            className="w-full rounded-[40px] object-cover sm:rounded-[50px] md:rounded-[60px]"
            style={{ height: 'clamp(200px, 38vw, 470px)' }}
          />
        ) : (
          <CaseStudyCover project={project} />
        )}
      </motion.article>
    </div>
  );
}
