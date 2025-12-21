import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useRef, useState, ReactNode } from 'react';

interface MagneticButtonProps {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: 'primary' | 'secondary' | 'ghost';
}

const MagneticButton = ({ 
  children, 
  onClick, 
  className = '',
  variant = 'primary'
}: MagneticButtonProps) => {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { stiffness: 150, damping: 15 };
  const xSpring = useSpring(x, springConfig);
  const ySpring = useSpring(y, springConfig);

  // Scale transform for the inner content
  const scale = useSpring(1, { stiffness: 400, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!buttonRef.current) return;

    const rect = buttonRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const distanceX = (e.clientX - centerX) * 0.3;
    const distanceY = (e.clientY - centerY) * 0.3;

    x.set(distanceX);
    y.set(distanceY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setIsHovered(false);
    scale.set(1);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
    scale.set(1.02);
  };

  const handleMouseDown = () => {
    scale.set(0.95);
  };

  const handleMouseUp = () => {
    scale.set(1.02);
  };

  const baseStyles = "relative overflow-hidden px-8 py-4 rounded-full font-display font-semibold text-lg transition-colors duration-300";
  
  const variantStyles = {
    primary: "bg-primary text-primary-foreground hover:bg-primary-glow",
    secondary: "bg-secondary text-secondary-foreground hover:bg-secondary-glow",
    ghost: "bg-transparent border-2 border-foreground/20 text-foreground hover:border-primary hover:text-primary",
  };

  return (
    <motion.button
      ref={buttonRef}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
      style={{
        x: xSpring,
        y: ySpring,
        scale,
      }}
      whileTap={{ scale: 0.95 }}
    >
      {/* Glow effect on hover */}
      <motion.div
        className="absolute inset-0 rounded-full"
        initial={{ opacity: 0 }}
        animate={{ 
          opacity: isHovered ? 1 : 0,
          boxShadow: isHovered 
            ? variant === 'primary'
              ? '0 0 40px hsl(82 100% 55% / 0.5), inset 0 0 20px hsl(82 100% 55% / 0.2)'
              : '0 0 40px hsl(270 100% 65% / 0.5), inset 0 0 20px hsl(270 100% 65% / 0.2)'
            : 'none',
        }}
        transition={{ duration: 0.3 }}
      />

      {/* Shimmer effect */}
      <motion.div
        className="absolute inset-0 -translate-x-full"
        style={{
          background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)',
        }}
        animate={isHovered ? { x: ['0%', '200%'] } : {}}
        transition={{ duration: 0.6, ease: 'easeInOut' }}
      />

      {/* Button content */}
      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
      </span>
    </motion.button>
  );
};

export default MagneticButton;
