import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@/hooks/useAuth';
import CustomCursor from '@/components/CustomCursor';
import FloatingIcons from '@/components/FloatingIcons';
import KineticText from '@/components/KineticText';
import MagneticButton from '@/components/MagneticButton';
import Dashboard from '@/components/Dashboard';
import AddSubscriptionModal from '@/components/AddSubscriptionModal';
import MobileNav from '@/components/MobileNav';
import ProfileSheet from '@/components/ProfileSheet';
import MobileNotificationSheet from '@/components/MobileNotificationSheet';
import FeaturesSection from '@/components/FeaturesSection';
import Footer from '@/components/Footer';
import { ArrowRight } from 'lucide-react';

type View = 'landing' | 'dashboard';

const Index = () => {
  const navigate = useNavigate();
  const { user, loading } = useAuth();
  const [currentView, setCurrentView] = useState<View>(user ? 'dashboard' : 'landing');
  const [isAddingSubscription, setIsAddingSubscription] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isMobileNotificationsOpen, setIsMobileNotificationsOpen] = useState(false);

  // Update view when auth state changes
  if (!loading && user && currentView === 'landing') {
    setCurrentView('dashboard');
  }
  
  // When user signs out, go back to landing
  if (!loading && !user && currentView === 'dashboard') {
    setCurrentView('landing');
  }

  const handleGetStarted = () => {
    if (user) {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentView('dashboard');
        setIsTransitioning(false);
      }, 800);
    } else {
      navigate('/auth');
    }
  };

  const handleAddSubscription = () => {
    setIsAddingSubscription(true);
  };

  const handleNavigate = (view: View) => {
    if (view === 'landing' && !user) {
      navigate('/auth');
      return;
    }
    setCurrentView(view);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <motion.div
          className="w-12 h-12 border-4 border-primary/30 border-t-primary rounded-full"
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
        />
      </div>
    );
  }

  return (
    <>
      <CustomCursor />
      <div className="noise-overlay" />

      <AnimatePresence mode="wait">
        {currentView === 'landing' && !isTransitioning && !user && (
          <motion.div
            key="landing"
            className="min-h-screen relative overflow-x-hidden"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Background grid */}
            <div 
              className="absolute inset-0 opacity-[0.02]"
              style={{
                backgroundImage: 'linear-gradient(hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)',
                backgroundSize: '60px 60px',
              }}
            />

            <FloatingIcons />

            {/* Hero Section */}
            <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 pt-24">
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="text-xs sm:text-sm uppercase tracking-[0.3em] text-muted-foreground mb-6 sm:mb-8"
              >
                Subscription Tracker
              </motion.p>

              <div className="text-center max-w-5xl">
                <KineticText>Stop Bleeding Money.</KineticText>
              </div>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2, duration: 0.6 }}
                className="mt-6 sm:mt-8 text-lg sm:text-xl md:text-2xl text-muted-foreground max-w-xl text-center px-4"
              >
                Track every subscription. Kill the ones you forgot about. Save hundreds.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.5, duration: 0.6 }}
                className="mt-10 sm:mt-12"
              >
                <MagneticButton onClick={handleGetStarted} variant="primary">
                  Get Started <ArrowRight size={20} />
                </MagneticButton>
              </motion.div>

              {/* Stats */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.8, duration: 0.6 }}
                className="absolute bottom-8 sm:bottom-12 flex flex-wrap justify-center gap-8 sm:gap-12 text-center px-4"
              >
                <div>
                  <p className="text-2xl sm:text-3xl font-mono font-bold text-primary">$240</p>
                  <p className="text-xs sm:text-sm text-muted-foreground mt-1">Avg. monthly saved</p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-mono font-bold text-secondary">12</p>
                  <p className="text-xs sm:text-sm text-muted-foreground mt-1">Hidden subs found</p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-mono font-bold text-foreground">2min</p>
                  <p className="text-xs sm:text-sm text-muted-foreground mt-1">Setup time</p>
                </div>
              </motion.div>
            </div>

            {/* Features Section */}
            <FeaturesSection />

            {/* Footer */}
            <Footer />
          </motion.div>
        )}

        {isTransitioning && (
          <motion.div
            className="fixed inset-0 z-50 bg-primary"
            initial={{ scale: 0, borderRadius: '100%' }}
            animate={{ scale: 50, borderRadius: '0%' }}
            transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
            style={{ transformOrigin: 'center center' }}
          />
        )}

        {(currentView === 'dashboard' || user) && !isTransitioning && (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Dashboard 
              onAddNew={handleAddSubscription} 
              onOpenProfile={() => setIsProfileOpen(true)}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Add Subscription Modal */}
      <AddSubscriptionModal
        isOpen={isAddingSubscription}
        onClose={() => setIsAddingSubscription(false)}
        onComplete={() => setIsAddingSubscription(false)}
      />

      {/* Profile Sheet */}
      <ProfileSheet
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
      />

      {/* Mobile Notification Sheet */}
      <MobileNotificationSheet
        isOpen={isMobileNotificationsOpen}
        onClose={() => setIsMobileNotificationsOpen(false)}
      />

      {/* Mobile Bottom Navigation */}
      {user && (
        <MobileNav
          currentView={currentView}
          onNavigate={handleNavigate}
          onAddNew={handleAddSubscription}
          onOpenNotifications={() => setIsMobileNotificationsOpen(true)}
          onOpenProfile={() => setIsProfileOpen(true)}
          isAuthenticated={!!user}
        />
      )}
    </>
  );
};

export default Index;
