import { useEffect, useRef, useState } from 'react';
import { marqueeImages } from '../../data/profile';
import type { MarqueeImage } from '../../data/profile';

const ROW_ONE = marqueeImages.slice(0, 7);
const ROW_TWO = marqueeImages.slice(7);

function triple(images: MarqueeImage[]) {
  return [...images, ...images, ...images];
}

/**
 * Scroll-driven marquee: the first row drifts right, the second drifts left.
 * Content is tripled and anchored one copy to the left so it never runs out.
 */
export default function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      const node = sectionRef.current;
      if (!node) return;
      const sectionTop = node.getBoundingClientRect().top + window.scrollY;
      setOffset((window.scrollY - sectionTop + window.innerHeight) * 0.3);
    };

    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const shift = offset - 200;

  return (
    <section
      ref={sectionRef}
      aria-hidden="true"
      className="relative overflow-hidden pb-10 pt-24 sm:pt-32 md:pt-40"
    >
      <div className="flex flex-col gap-3">
        <div
          className="flex w-max gap-3"
          style={{
            transform: `translateX(calc(-33.3333% + ${shift}px))`,
            willChange: 'transform',
          }}
        >
          {triple(ROW_ONE).map((image, index) => (
            <img
              key={`${image.src}-${index}`}
              src={image.src}
              alt=""
              width={420}
              height={270}
              loading="lazy"
              decoding="async"
              className="h-[270px] w-[420px] shrink-0 rounded-2xl object-cover"
            />
          ))}
        </div>
        <div
          className="flex w-max gap-3"
          style={{
            transform: `translateX(calc(-33.3333% - ${shift}px))`,
            willChange: 'transform',
          }}
        >
          {triple(ROW_TWO).map((image, index) => (
            <img
              key={`${image.src}-${index}`}
              src={image.src}
              alt=""
              width={420}
              height={270}
              loading="lazy"
              decoding="async"
              className="h-[270px] w-[420px] shrink-0 rounded-2xl object-cover"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
