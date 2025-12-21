import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

interface KineticTextProps {
  children: string;
  className?: string;
}

const KineticText = ({ children, className = '' }: KineticTextProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  // Transform scroll position to color hue
  const hue = useTransform(scrollYProgress, [0, 0.5, 1], [82, 270, 82]);

  const words = children.split(' ');

  return (
    <div ref={containerRef} className={className}>
      <motion.h1 
        className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold leading-[0.9] tracking-tight text-balance"
      >
        {words.map((word, wordIndex) => (
          <span key={wordIndex} className="inline-block mr-[0.25em]">
            {word.split('').map((char, charIndex) => (
              <motion.span
                key={`${wordIndex}-${charIndex}`}
                className="inline-block"
                style={{
                  color: wordIndex === 1 ? undefined : 'hsl(var(--foreground))',
                }}
                initial={{ 
                  opacity: 0, 
                  y: 100,
                  rotateX: -90,
                }}
                animate={{ 
                  opacity: 1, 
                  y: 0,
                  rotateX: 0,
                }}
                transition={{
                  duration: 0.8,
                  delay: (wordIndex * word.length + charIndex) * 0.03,
                  ease: [0.215, 0.61, 0.355, 1],
                }}
              >
                {wordIndex === 1 ? (
                  <motion.span
                    className="text-gradient-primary text-glow-primary"
                    animate={{
                      textShadow: [
                        '0 0 20px hsl(82 100% 55% / 0.5)',
                        '0 0 40px hsl(82 100% 55% / 0.8)',
                        '0 0 20px hsl(82 100% 55% / 0.5)',
                      ],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  >
                    {char}
                  </motion.span>
                ) : (
                  char
                )}
              </motion.span>
            ))}
          </span>
        ))}
      </motion.h1>
    </div>
  );
};

export default KineticText;
