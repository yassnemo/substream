import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useEffect, useState } from 'react';

interface ServiceIcon {
  name: string;
  color: string;
  icon: React.ReactNode;
  size: number;
  initialX: number;
  initialY: number;
  delay: number;
}

const serviceIcons: ServiceIcon[] = [
  {
    name: 'Netflix',
    color: '#E50914',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
        <path d="M5.398 0v.006c3.028 8.556 5.37 15.175 8.348 23.596 2.344.058 4.85.398 4.854.398-2.8-7.924-5.923-16.747-8.487-24zm8.489 0v9.63L18.6 22.951c-.043-7.86-.004-15.913.002-22.95zM5.398 1.05V24c1.873-.225 2.81-.312 4.715-.398v-9.22z"/>
      </svg>
    ),
    size: 80,
    initialX: 15,
    initialY: 20,
    delay: 0,
  },
  {
    name: 'Spotify',
    color: '#1DB954',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
        <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>
      </svg>
    ),
    size: 70,
    initialX: 75,
    initialY: 15,
    delay: 0.2,
  },
  {
    name: 'YouTube',
    color: '#FF0000',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
      </svg>
    ),
    size: 60,
    initialX: 85,
    initialY: 60,
    delay: 0.4,
  },
  {
    name: 'Apple',
    color: '#A2AAAD',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
      </svg>
    ),
    size: 55,
    initialX: 10,
    initialY: 70,
    delay: 0.6,
  },
  {
    name: 'Prime',
    color: '#00A8E1',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
        <path d="M.045 18.02c.072-.116.187-.124.348-.022 3.636 2.11 7.594 3.166 11.87 3.166 2.852 0 5.668-.533 8.447-1.595l.315-.14c.138-.06.234-.1.293-.13.226-.088.39-.046.525.13.12.174.09.336-.12.48-.256.19-.6.41-1.006.654-1.244.743-2.64 1.316-4.185 1.726a17.617 17.617 0 01-10.951-.577 17.88 17.88 0 01-5.43-3.395c-.089-.087-.106-.17-.106-.297zm6.137-7.018c0 1.16.39 2.15 1.163 2.967.776.82 1.718 1.228 2.824 1.228 1.19 0 2.17-.41 2.94-1.227.77-.817 1.153-1.81 1.153-2.967 0-1.188-.39-2.187-1.163-2.996-.773-.807-1.738-1.21-2.895-1.21-1.168 0-2.13.4-2.885 1.202-.77.84-1.137 1.83-1.137 3.003zm9.42.088c0 .96.19 1.86.566 2.702.38.84.876 1.578 1.487 2.213.612.635 1.32 1.126 2.13 1.472.61.26 1.24.43 1.88.507.26.032.32.108.32.378v3.126c0 .167-.06.268-.175.268-.09 0-.21-.018-.36-.054a11.576 11.576 0 01-5.19-2.62 11.22 11.22 0 01-3.12-4.47 12.44 12.44 0 01-.816-3.25 14.162 14.162 0 01-.15-2.028c0-1.903.43-3.674 1.287-5.312a10.854 10.854 0 013.443-3.97c1.457-1.05 3.12-1.77 4.99-2.16.14-.028.26-.052.35-.068.095-.018.167-.026.218-.026.132 0 .2.1.2.3v3.178c0 .27-.06.35-.175.35a8.77 8.77 0 00-3.43 1.283 8.103 8.103 0 00-2.642 2.596c-.67 1.08-1.003 2.29-1.003 3.63z"/>
      </svg>
    ),
    size: 65,
    initialX: 60,
    initialY: 75,
    delay: 0.3,
  },
  {
    name: 'Discord',
    color: '#5865F2',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
        <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
      </svg>
    ),
    size: 50,
    initialX: 30,
    initialY: 45,
    delay: 0.5,
  },
];

const FloatingIcons = () => {
  const [isMobile, setIsMobile] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', checkMobile);
    };
  }, [mouseX, mouseY]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {serviceIcons.map((service, index) => (
        <FloatingIcon
          key={service.name}
          service={service}
          mouseX={mouseX}
          mouseY={mouseY}
          isMobile={isMobile}
        />
      ))}
      
      {/* Gradient orbs for atmosphere */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-secondary/10 rounded-full blur-3xl" />
    </div>
  );
};

interface FloatingIconProps {
  service: ServiceIcon;
  mouseX: ReturnType<typeof useMotionValue>;
  mouseY: ReturnType<typeof useMotionValue>;
  isMobile: boolean;
}

const FloatingIcon = ({ service, mouseX, mouseY, isMobile }: FloatingIconProps) => {
  const springConfig = { damping: 50, stiffness: 100 };
  
  const x = useSpring(useMotionValue(0), springConfig);
  const y = useSpring(useMotionValue(0), springConfig);

  useEffect(() => {
    if (isMobile) return;

    const unsubX = mouseX.on('change', (latest: number) => {
      const centerX = (service.initialX / 100) * window.innerWidth;
      const distance = (latest - centerX) * 0.02;
      x.set(distance);
    });

    const unsubY = mouseY.on('change', (latest: number) => {
      const centerY = (service.initialY / 100) * window.innerHeight;
      const distance = (latest - centerY) * 0.02;
      y.set(distance);
    });

    return () => {
      unsubX();
      unsubY();
    };
  }, [mouseX, mouseY, service.initialX, service.initialY, x, y, isMobile]);

  const floatAnimation = {
    y: [0, -15, 0, 15, 0],
    rotate: [0, 3, 0, -3, 0],
  };

  return (
    <motion.div
      className="absolute"
      style={{
        left: `${service.initialX}%`,
        top: `${service.initialY}%`,
        x: isMobile ? 0 : x,
        y: isMobile ? 0 : y,
        width: isMobile ? service.size * 0.6 : service.size,
        height: isMobile ? service.size * 0.6 : service.size,
      }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ 
        opacity: 0.6, 
        scale: 1,
        ...floatAnimation,
      }}
      transition={{
        opacity: { duration: 0.8, delay: service.delay },
        scale: { duration: 0.8, delay: service.delay, type: 'spring' },
        y: { duration: 6, repeat: Infinity, ease: 'easeInOut', delay: service.delay },
        rotate: { duration: 8, repeat: Infinity, ease: 'easeInOut', delay: service.delay + 1 },
      }}
    >
      <div 
        className="w-full h-full rounded-2xl p-4 backdrop-blur-sm border border-border/30"
        style={{ 
          color: service.color,
          backgroundColor: `${service.color}10`,
          boxShadow: `0 0 40px ${service.color}20`,
        }}
      >
        {service.icon}
      </div>
    </motion.div>
  );
};

export default FloatingIcons;
