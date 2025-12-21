import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ExternalLink } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user, signOut } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const isAuthPage = location.pathname === '/auth';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Hide navbar on auth page and when user is logged in (dashboard view)
  if (isAuthPage || user) return null;

  return (
    <>
      {/* Mobile Header - Minimal floating design with scroll blur */}
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-4 left-0 right-0 z-50 md:hidden px-5 py-4 transition-all duration-300 ${
          scrolled ? 'bg-background/80 backdrop-blur-xl' : ''
        }`}
      >
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <motion.span 
              className="text-2xl font-bold text-foreground"
              whileTap={{ scale: 0.95 }}
            >
              S
            </motion.span>
          </Link>

          {/* Burger Menu Button - animated staggered lines */}
          <motion.button
            onClick={() => setIsOpen(!isOpen)}
            className="relative w-8 h-8 flex items-center justify-center p-1"
            aria-label="Toggle menu"
            whileTap={{ scale: 0.9 }}
          >
            <div className="relative w-6 h-4 flex flex-col justify-between items-end">
              <motion.span 
                className="absolute top-0 right-0 w-6 h-0.5 bg-foreground rounded-full"
                animate={isOpen ? { rotate: 45, y: 7, x: 0 } : { rotate: 0, y: 0, x: 0 }}
                style={{ originX: 0.5, originY: 0.5 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
              />
              <motion.span 
                className="absolute top-1/2 right-0 -translate-y-1/2 h-0.5 bg-foreground rounded-full"
                animate={isOpen ? { opacity: 0, width: 0 } : { opacity: 1, width: 16 }}
                transition={{ duration: 0.2 }}
              />
              <motion.span 
                className="absolute bottom-0 right-0 w-6 h-0.5 bg-foreground rounded-full"
                animate={isOpen ? { rotate: -45, y: -7, x: 0 } : { rotate: 0, y: 0, x: 0 }}
                style={{ originX: 0.5, originY: 0.5 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
              />
            </div>
          </motion.button>
        </div>
      </motion.nav>

      {/* Desktop Navbar */}
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="fixed top-0 left-0 right-0 z-40 px-4 sm:px-6 py-4 hidden md:block"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between backdrop-blur-xl bg-card/50 border border-border/50 rounded-2xl px-4 sm:px-6 py-3">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2">
              <motion.div
                className="relative"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-lg">S</span>
                </div>
                <div className="absolute -inset-1 bg-primary/20 rounded-xl blur-sm -z-10" />
              </motion.div>
              <span className="text-xl font-bold">
                Sub<span className="text-primary">Stream</span>
              </span>
            </Link>

            {/* Desktop Nav Links */}
            <div className="flex items-center gap-6">
              <a 
                href="https://github.com/yerradouani/substream" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Open Source
              </a>
              <a 
                href="https://yerradouani.me" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                By Yassine <ExternalLink size={12} />
              </a>
            </div>

            {/* Auth Buttons - Desktop */}
            <div className="flex items-center gap-3">
              {user ? (
                <motion.button
                  onClick={async () => {
                    await signOut();
                    navigate('/');
                  }}
                  className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Sign Out
                </motion.button>
              ) : (
                <>
                  <Link to="/auth">
                    <motion.button
                      className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      Sign In
                    </motion.button>
                  </Link>
                  <Link to="/auth">
                    <motion.button
                      className="px-5 py-2.5 bg-primary text-primary-foreground rounded-xl text-sm font-medium"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Get Started
                    </motion.button>
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu - Fullscreen */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-background md:hidden flex flex-col"
          >
            {/* Menu Content */}
            <div className="flex-1 flex flex-col justify-center items-center px-8 pt-20">
              <motion.div 
                className="flex flex-col items-center gap-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ delay: 0.1, duration: 0.3 }}
              >
                <motion.a 
                  href="https://github.com/yerradouani/substream" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-3xl font-medium text-foreground hover:text-primary transition-colors"
                  onClick={() => setIsOpen(false)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Open Source
                </motion.a>
                <motion.a 
                  href="https://yerradouani.me" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-xl text-muted-foreground hover:text-foreground transition-colors"
                  onClick={() => setIsOpen(false)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  By Yassine <ExternalLink size={16} />
                </motion.a>
              </motion.div>
              
              {/* Auth Buttons */}
              <motion.div 
                className="mt-16 flex flex-col gap-4 w-full max-w-xs"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ delay: 0.2, duration: 0.3 }}
              >
                {user ? (
                  <button
                    onClick={async () => {
                      await signOut();
                      setIsOpen(false);
                      navigate('/');
                    }}
                    className="py-4 text-center text-destructive hover:text-destructive/80 transition-colors text-lg"
                  >
                    Sign Out
                  </button>
                ) : (
                  <>
                    <Link to="/auth" onClick={() => setIsOpen(false)}>
                      <motion.button 
                        className="w-full py-4 text-center text-foreground border border-border rounded-2xl hover:bg-muted/50 transition-colors text-lg"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        Sign In
                      </motion.button>
                    </Link>
                    <Link to="/auth" onClick={() => setIsOpen(false)}>
                      <motion.button 
                        className="w-full py-4 text-center bg-primary text-primary-foreground rounded-2xl font-medium text-lg"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        Get Started
                      </motion.button>
                    </Link>
                  </>
                )}
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;