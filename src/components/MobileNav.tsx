import { motion } from 'framer-motion';
import { PlusCircle, Bell, Settings, LayoutDashboard, User } from 'lucide-react';
import { useNotifications } from '@/hooks/useNotifications';
import { useNavigate } from 'react-router-dom';

interface MobileNavProps {
  currentView: 'landing' | 'dashboard';
  onNavigate: (view: 'landing' | 'dashboard') => void;
  onAddNew: () => void;
  onOpenNotifications: () => void;
  onOpenProfile: () => void;
  isAuthenticated: boolean;
}

const MobileNav = ({
  currentView,
  onNavigate,
  onAddNew,
  onOpenNotifications,
  onOpenProfile,
  isAuthenticated,
}: MobileNavProps) => {
  const { unreadCount } = useNotifications();
  const navigate = useNavigate();

  if (!isAuthenticated) return null;

  const navItems = [
    {
      id: 'dashboard',
      icon: LayoutDashboard,
      label: 'Home',
      onClick: () => onNavigate('dashboard'),
      active: currentView === 'dashboard',
    },
    {
      id: 'notifications',
      icon: Bell,
      label: 'Alerts',
      onClick: onOpenNotifications,
      badge: unreadCount,
    },
    {
      id: 'add',
      icon: PlusCircle,
      label: 'Add',
      onClick: onAddNew,
      isSpecial: true,
    },
    {
      id: 'settings',
      icon: Settings,
      label: 'Settings',
      onClick: () => navigate('/settings'),
    },
    {
      id: 'profile',
      icon: User,
      label: 'Profile',
      onClick: onOpenProfile,
    },
  ];

  return (
    <motion.nav
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.3, type: 'spring', damping: 25 }}
      className="fixed bottom-0 left-0 right-0 z-50 md:hidden"
    >
      {/* Glass background */}
      <div className="absolute inset-0 bg-card/90 backdrop-blur-xl border-t border-border/30 shadow-[0_-4px_30px_rgba(0,0,0,0.1)]" />
      
      {/* Safe area padding for iOS */}
      <div className="relative pb-safe">
        <div className="flex items-center justify-around py-1.5 px-1">
          {navItems.map((item) => (
            <motion.button
              key={item.id}
              onClick={item.onClick}
              className={`relative flex flex-col items-center justify-center py-1.5 px-3 rounded-xl transition-colors ${
                item.isSpecial 
                  ? '' 
                  : item.active 
                    ? 'text-primary' 
                    : 'text-muted-foreground'
              }`}
              whileTap={{ scale: 0.92 }}
            >
              {item.isSpecial ? (
                <motion.div
                  className="w-11 h-11 rounded-full bg-gradient-to-br from-primary to-primary/80 text-primary-foreground flex items-center justify-center shadow-lg -mt-5"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  style={{ boxShadow: '0 4px 20px hsl(var(--primary) / 0.4)' }}
                >
                  <item.icon size={22} strokeWidth={2.5} />
                </motion.div>
              ) : (
                <>
                  <div className="relative w-5 h-5 flex items-center justify-center">
                    <item.icon size={20} strokeWidth={item.active ? 2.5 : 2} />
                    {item.badge > 0 && (
                      <span className="absolute -top-1.5 -right-2.5 min-w-4 h-4 px-1 bg-destructive text-destructive-foreground text-[9px] font-bold rounded-full flex items-center justify-center">
                        {item.badge > 9 ? '9+' : item.badge}
                      </span>
                    )}
                  </div>
                  <span className={`text-[10px] mt-0.5 whitespace-nowrap ${item.active ? 'font-semibold' : 'font-medium'}`}>
                    {item.label}
                  </span>
                </>
              )}
              
              {/* Active indicator dot */}
              {item.active && !item.isSpecial && (
                <motion.div
                  layoutId="mobileActiveTab"
                  className="absolute -bottom-0.5 w-1 h-1 bg-primary rounded-full"
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              )}
            </motion.button>
          ))}
        </div>
      </div>
    </motion.nav>
  );
};

export default MobileNav;
