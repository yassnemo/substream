import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Github, Twitter, Mail } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const links = [
    { label: 'Open Source', href: 'https://github.com/yerradouani/substream', icon: Github },
    { label: 'Twitter', href: 'https://twitter.com/yerradouani', icon: Twitter },
    { label: 'Contact', href: 'mailto:hello@substream.app', icon: Mail },
  ];

  // Reusable animated underline link style
  const AnimatedLink = ({ href, external = false, children, className = '' }: { 
    href: string; 
    external?: boolean; 
    children: React.ReactNode;
    className?: string;
  }) => {
    const linkClasses = `relative inline-flex w-fit text-sm text-muted-foreground hover:text-foreground transition-colors group ${className}`;
    const underlineClasses = "absolute left-0 -bottom-px h-[1px] bg-primary/70 w-0 group-hover:w-full transition-all duration-300 ease-out group-hover:origin-left origin-right";
    
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={linkClasses}
        >
          {children}
          <span className={underlineClasses} />
        </a>
      );
    }
    
    return (
      <Link to={href} className={linkClasses}>
        {children}
        <span className={underlineClasses} />
      </Link>
    );
  };

  return (
    <footer className="relative py-16 px-4 sm:px-6 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent pointer-events-none" />
      
      {/* Top border with gradient */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="max-w-6xl mx-auto relative">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mb-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-4 text-center md:text-left"
          >
            <div className="flex items-center gap-3 justify-center md:justify-start">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">S</span>
              </div>
              <span className="text-xl font-bold">
                Sub<span className="text-primary">Stream</span>
              </span>
            </div>
            <p className="text-muted-foreground text-sm max-w-xs mx-auto md:mx-0">
              Take control of your subscriptions. Track, manage, and save money on recurring payments.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="space-y-4 text-center md:text-left"
          >
            <h4 className="font-semibold text-foreground">Quick Links</h4>
            <div className="flex flex-row md:flex-col gap-4 md:gap-2 justify-center md:justify-start">
              {links.map((link) => (
                <AnimatedLink key={link.label} href={link.href} external className="flex items-center gap-2">
                  <link.icon size={14} className="text-muted-foreground group-hover:text-primary transition-colors" />
                  <span className="hidden sm:inline">{link.label}</span>
                </AnimatedLink>
              ))}
            </div>
          </motion.div>

          {/* Made by */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="space-y-4 text-center md:text-left"
          >
            <h4 className="font-semibold text-foreground">Built & Designed by</h4>
            <AnimatedLink href="https://yerradouani.me" external>
              Yassine Erradouani
            </AnimatedLink>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="pt-8 border-t border-border/50"
        >
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
            <p>© {currentYear} SubStream. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <AnimatedLink href="/privacy">Privacy</AnimatedLink>
              <AnimatedLink href="/terms">Terms</AnimatedLink>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;