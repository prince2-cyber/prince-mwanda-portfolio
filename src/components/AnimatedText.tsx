import { motion, useScroll, useTransform } from 'framer-motion';
import type { MotionValue } from 'framer-motion';
import { useRef } from 'react';
import type { CSSProperties } from 'react';

type AnimatedTextProps = {
  text: string;
  className?: string;
  style?: CSSProperties;
};

type CharProps = {
  char: string;
  progress: MotionValue<number>;
  range: [number, number];
};

function Char({ char, progress, range }: CharProps) {
  const opacity = useTransform(progress, range, [0.2, 1]);

  return (
    <span className="relative inline-block">
      <span aria-hidden="true" className="opacity-0">
        {char}
      </span>
      <motion.span
        aria-hidden="true"
        className="absolute inset-0"
        style={{ opacity }}
      >
        {char}
      </motion.span>
    </span>
  );
}

/**
 * Character-by-character scroll reveal. Words are kept unbroken so the
 * paragraph still wraps naturally while each glyph brightens as it is read.
 */
export default function AnimatedText({
  text,
  className,
  style,
}: AnimatedTextProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.8', 'end 0.2'],
  });

  const words: { word: string; start: number }[] = [];
  let cursor = 0;
  for (const word of text.split(' ')) {
    words.push({ word, start: cursor });
    cursor += word.length + 1;
  }
  const totalChars = Math.max(text.length, 1);

  return (
    <p ref={ref} aria-label={text} className={className} style={style}>
      {words.map(({ word, start }, wordIndex) => (
        <span key={`${word}-${wordIndex}`} className="inline-block whitespace-nowrap">
          {word.split('').map((char, charIndex) => {
            const index = start + charIndex;
            return (
              <Char
                key={`${char}-${charIndex}`}
                char={char}
                progress={scrollYProgress}
                range={[index / totalChars, (index + 2) / totalChars]}
              />
            );
          })}
          {wordIndex < words.length - 1 ? (
            <span aria-hidden="true" className="inline-block">
              &nbsp;
            </span>
          ) : null}
        </span>
      ))}
    </p>
  );
}
