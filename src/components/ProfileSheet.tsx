import { motion, AnimatePresence } from 'framer-motion';
import { X, LogOut, User, Mail, Calendar } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';

interface ProfileSheetProps {
  isOpen: boolean;
  onClose: () => void;
}

const ProfileSheet = ({ isOpen, onClose }: ProfileSheetProps) => {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    onClose();
    navigate('/');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Sheet - slides from bottom on mobile, right on desktop */}
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border rounded-t-3xl max-h-[85vh] overflow-hidden md:hidden"
          >
            {/* Handle */}
            <div className="flex justify-center py-3">
              <div className="w-12 h-1 bg-muted-foreground/30 rounded-full" />
            </div>

            {/* Content */}
            <div className="px-6 pb-24">
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-foreground">Profile</h2>
                <motion.button
                  onClick={onClose}
                  className="p-2 rounded-xl hover:bg-muted/50 text-muted-foreground"
                  whileTap={{ scale: 0.9 }}
                >
                  <X size={20} />
                </motion.button>
              </div>

              {/* User Info */}
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
                  <User className="text-primary" size={32} />
                </div>
                <div>
                  <p className="font-semibold text-foreground text-lg">
                    {user?.displayName || user?.email?.split('@')[0] || 'User'}
                  </p>
                  <p className="text-muted-foreground text-sm">{user?.email}</p>
                </div>
              </div>

              {/* Stats */}
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-3 p-3 rounded-xl bg-muted/30">
                  <Mail className="text-muted-foreground" size={18} />
                  <div>
                    <p className="text-xs text-muted-foreground">Email</p>
                    <p className="text-sm text-foreground">{user?.email}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3 p-3 rounded-xl bg-muted/30">
                  <Calendar className="text-muted-foreground" size={18} />
                  <div>
                    <p className="text-xs text-muted-foreground">Account</p>
                    <p className="text-sm text-foreground">Active</p>
                  </div>
                </div>
              </div>

              {/* Sign Out Button */}
              <motion.button
                onClick={handleSignOut}
                className="w-full flex items-center justify-center gap-2 p-4 rounded-xl bg-destructive text-destructive-foreground hover:bg-destructive/90 transition-colors font-medium"
                whileTap={{ scale: 0.98 }}
              >
                <LogOut size={18} />
                Sign Out
              </motion.button>
            </div>
          </motion.div>

          {/* Desktop version - sidebar */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed top-0 right-0 bottom-0 w-80 z-50 bg-card border-l border-border hidden md:block"
          >
            <div className="p-6">
              {/* Header */}
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-xl font-bold text-foreground">Profile</h2>
                <motion.button
                  onClick={onClose}
                  className="p-2 rounded-xl hover:bg-muted/50 text-muted-foreground"
                  whileTap={{ scale: 0.9 }}
                >
                  <X size={20} />
                </motion.button>
              </div>

              {/* User Info */}
              <div className="flex flex-col items-center text-center mb-8">
                <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center mb-4">
                  <User className="text-primary" size={40} />
                </div>
                <p className="font-semibold text-foreground text-xl">
                  {user?.displayName || user?.email?.split('@')[0] || 'User'}
                </p>
                <p className="text-muted-foreground text-sm">{user?.email}</p>
              </div>

              {/* Stats */}
              <div className="space-y-3 mb-8">
                <div className="flex items-center gap-3 p-4 rounded-xl bg-muted/30">
                  <Mail className="text-muted-foreground" size={18} />
                  <div>
                    <p className="text-xs text-muted-foreground">Email</p>
                    <p className="text-sm text-foreground">{user?.email}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3 p-4 rounded-xl bg-muted/30">
                  <Calendar className="text-muted-foreground" size={18} />
                  <div>
                    <p className="text-xs text-muted-foreground">Account</p>
                    <p className="text-sm text-foreground">Active</p>
                  </div>
                </div>
              </div>

              {/* Sign Out Button */}
              <motion.button
                onClick={handleSignOut}
                className="w-full flex items-center justify-center gap-2 p-4 rounded-xl bg-destructive text-destructive-foreground hover:bg-destructive/90 transition-colors font-medium"
                whileTap={{ scale: 0.98 }}
              >
                <LogOut size={18} />
                Sign Out
              </motion.button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ProfileSheet;
