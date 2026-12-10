import { motion } from 'framer-motion';
import type { ComponentType, CSSProperties, ElementType, ReactNode } from 'react';

type FadeInProps = {
  children: ReactNode;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  as?: ElementType;
  className?: string;
  style?: CSSProperties;
};

const motionCache = new Map<ElementType, ComponentType<any>>();

function getMotionComponent(tag: ElementType): ComponentType<any> {
  const cached = motionCache.get(tag);
  if (cached) return cached;
  const created = motion.create(tag as any) as ComponentType<any>;
  motionCache.set(tag, created);
  return created;
}

/**
 * Scroll-triggered fade/slide wrapper. Element type is dynamic (motion.create)
 * so it can wrap headings, navs, list rows or decorative blocks.
 */
export default function FadeIn({
  children,
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
  as = 'div',
  className,
  style,
}: FadeInProps) {
  const MotionTag = getMotionComponent(as);

  return (
    <MotionTag
      className={className}
      style={style}
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '50px', amount: 0 }}
      transition={{ duration, delay, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {children}
    </MotionTag>
  );
}
