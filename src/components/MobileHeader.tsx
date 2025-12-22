import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, ExternalLink } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

const MobileHeader = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { signOut } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    setIsOpen(false);
    navigate('/');
  };

  return (
    <>
      {/* Mobile Header */}
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="fixed top-0 left-0 right-0 z-50 md:hidden px-5 py-4 bg-background/80 backdrop-blur-xl"
      >
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <motion.img 
              src="/logo.svg"
              alt="SubStream Logo"
              className="h-10 w-10"
              whileTap={{ scale: 0.95 }}
            />
            <span className="text-lg font-bold">
              Sub<span className="text-primary">Stream</span>
            </span>
          </Link>

          {/* Burger Menu Button */}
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
                <motion.button
                  onClick={() => {
                    navigate('/');
                    setIsOpen(false);
                  }}
                  className="flex items-center gap-3 text-3xl font-medium text-foreground hover:text-primary transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Home size={28} />
                  Home
                </motion.button>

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
                  Built by Yassine Erradouani <ExternalLink size={16} />
                </motion.a>
              </motion.div>

              {/* Sign Out Button */}
              <motion.div 
                className="mt-16"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ delay: 0.2, duration: 0.3 }}
              >
                <motion.button
                  onClick={handleSignOut}
                  className="px-8 py-3 rounded-xl bg-destructive/10 text-destructive border border-destructive/30 font-medium"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Sign Out
                </motion.button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default MobileHeader;
