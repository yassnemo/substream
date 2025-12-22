import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  Settings as SettingsIcon, 
  Bell, 
  CreditCard, 
  User, 
  Shield, 
  HelpCircle,
  Mail,
  Smartphone,
  Moon,
  LogOut,
  ArrowLeft,
  ChevronRight,
  FileText,
  MessageCircle,
  Bug
} from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/hooks/useAuth';
import { Separator } from '@/components/ui/separator';
import CustomCursor from '@/components/CustomCursor';
import MobileHeader from '@/components/MobileHeader';

type SettingsSection = 'main' | 'notifications' | 'account' | 'preferences' | 'billing' | 'help';

const Settings = () => {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState<SettingsSection>('main');
  const [emailReminders, setEmailReminders] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(false);
  const [reminderDays, setReminderDays] = useState('3');

  // Get user's first name and initial
  const getFirstName = () => {
    if (user?.displayName) return user.displayName.split(' ')[0];
    if (user?.email) return user.email.split('@')[0];
    return 'User';
  };
  
  const getInitial = () => {
    const name = getFirstName();
    return name.charAt(0).toUpperCase();
  };

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  const menuItems: { id: SettingsSection; label: string; icon: React.ReactNode; description: string }[] = [
    { id: 'notifications', label: 'Notifications', icon: <Bell size={20} />, description: 'Email & push alerts' },
    { id: 'account', label: 'Account', icon: <User size={20} />, description: 'Profile & security' },
    { id: 'preferences', label: 'Preferences', icon: <SettingsIcon size={20} />, description: 'Theme & currency' },
    { id: 'billing', label: 'Billing', icon: <CreditCard size={20} />, description: 'Plan & payments' },
    { id: 'help', label: 'Help & Support', icon: <HelpCircle size={20} />, description: 'Get assistance' },
  ];

  const renderMainMenu = () => (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="space-y-1 px-2"
    >
      {/* User Avatar Section */}
      <div className="flex flex-col items-center py-6 mb-4">
        <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center mb-3">
          <span className="text-3xl font-semibold text-primary">{getInitial()}</span>
        </div>
        <p className="text-lg font-medium text-foreground">{getFirstName()}</p>
        <p className="text-sm text-muted-foreground">{user?.email}</p>
      </div>

      {menuItems.map((item, index) => (
        <motion.button
          key={item.id}
          onClick={() => setActiveSection(item.id)}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.03 }}
          className="w-full flex items-center justify-between py-4 px-3 border-b border-border/30 hover:bg-muted/10 transition-colors active:bg-muted/20 rounded-lg"
        >
          <div className="flex items-center gap-4">
            <span className="text-muted-foreground">{item.icon}</span>
            <div className="text-left">
              <p className="font-medium text-foreground">{item.label}</p>
              <p className="text-sm text-muted-foreground">{item.description}</p>
            </div>
          </div>
          <ChevronRight className="text-muted-foreground" size={18} />
        </motion.button>
      ))}

      {/* Sign Out - Simple text button */}
      <motion.button
        onClick={handleSignOut}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="w-full flex items-center gap-4 py-4 px-3 mt-4 hover:bg-muted/10 transition-colors active:bg-muted/20 rounded-lg"
      >
        <LogOut size={20} className="text-destructive" />
        <span className="font-medium text-destructive">Sign Out</span>
      </motion.button>
    </motion.div>
  );

  const renderNotifications = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-1"
    >
      <div className="flex items-center justify-between py-4 px-1 border-b border-border/30">
        <div className="flex items-center gap-4">
          <Mail size={20} className="text-muted-foreground" />
          <div>
            <p className="font-medium text-foreground">Payment Reminders</p>
            <p className="text-sm text-muted-foreground">Get notified before renewals</p>
          </div>
        </div>
        <Switch checked={emailReminders} onCheckedChange={setEmailReminders} />
      </div>

      {emailReminders && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="py-4 px-1 border-b border-border/30"
        >
          <Label className="text-sm text-muted-foreground mb-3 block">Days before payment</Label>
          <div className="flex gap-2">
            {['1', '3', '7'].map((day) => (
              <button
                key={day}
                onClick={() => setReminderDays(day)}
                className={`flex-1 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  reminderDays === day 
                    ? 'bg-primary text-primary-foreground' 
                    : 'bg-muted/30 text-muted-foreground hover:bg-muted/50'
                }`}
              >
                {day} day{day !== '1' ? 's' : ''}
              </button>
            ))}
          </div>
        </motion.div>
      )}

      <div className="flex items-center justify-between py-4 px-1 border-b border-border/30">
        <div className="flex items-center gap-4">
          <Smartphone size={20} className="text-muted-foreground" />
          <div>
            <p className="font-medium text-foreground">Push Notifications</p>
            <p className="text-sm text-muted-foreground">Browser push alerts</p>
          </div>
        </div>
        <Switch checked={pushNotifications} onCheckedChange={setPushNotifications} />
      </div>
    </motion.div>
  );

  const renderAccount = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <div className="space-y-4">
        <div>
          <Label className="text-sm text-muted-foreground mb-2 block">Email Address</Label>
          <Input 
            value={user?.email || ''} 
            disabled 
            className="bg-muted/10 border-border/50"
          />
        </div>

        <div>
          <Label className="text-sm text-muted-foreground mb-2 block">Display Name</Label>
          <Input 
            defaultValue={user?.displayName || ''} 
            placeholder="Enter your name"
            className="bg-muted/10 border-border/50"
          />
        </div>
      </div>

      <Separator />

      <div>
        <div className="flex items-center gap-2 mb-2">
          <Shield className="text-destructive" size={16} />
          <p className="font-medium text-destructive text-sm">Danger Zone</p>
        </div>
        <p className="text-sm text-muted-foreground mb-3">
          Once you delete your account, there is no going back.
        </p>
        <Button variant="destructive" size="sm">Delete Account</Button>
      </div>
    </motion.div>
  );

  const renderPreferences = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-1"
    >
      <div className="flex items-center justify-between py-4 px-1 border-b border-border/30">
        <div className="flex items-center gap-4">
          <Moon size={20} className="text-muted-foreground" />
          <div>
            <p className="font-medium text-foreground">Dark Mode</p>
            <p className="text-sm text-muted-foreground">Always use dark theme</p>
          </div>
        </div>
        <Switch defaultChecked />
      </div>

      <div className="py-4 px-1 border-b border-border/30">
        <Label className="text-sm text-muted-foreground mb-2 block">Currency</Label>
        <select className="w-full p-2.5 rounded-lg bg-muted/10 border border-border/50 text-foreground">
          <option value="USD">USD ($)</option>
          <option value="EUR">EUR (€)</option>
          <option value="GBP">GBP (£)</option>
        </select>
      </div>
    </motion.div>
  );

  const renderBilling = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
    >
      <div className="p-5 rounded-xl bg-gradient-to-br from-primary/10 to-secondary/10 border border-primary/20">
        <p className="text-xs text-primary font-medium uppercase tracking-wide mb-1">Current Plan</p>
        <p className="text-2xl font-bold text-foreground mb-0.5">Free</p>
        <p className="text-sm text-muted-foreground">Track unlimited subscriptions</p>
      </div>
    </motion.div>
  );

  const renderHelp = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-1"
    >
      <a href="#" className="flex items-center justify-between py-4 px-1 border-b border-border/30 hover:bg-muted/10 transition-colors">
        <div className="flex items-center gap-4">
          <FileText size={20} className="text-muted-foreground" />
          <span className="font-medium text-foreground">Documentation</span>
        </div>
        <ChevronRight size={18} className="text-muted-foreground" />
      </a>
      <a href="#" className="flex items-center justify-between py-4 px-1 border-b border-border/30 hover:bg-muted/10 transition-colors">
        <div className="flex items-center gap-4">
          <MessageCircle size={20} className="text-muted-foreground" />
          <span className="font-medium text-foreground">Contact Support</span>
        </div>
        <ChevronRight size={18} className="text-muted-foreground" />
      </a>
      <a href="#" className="flex items-center justify-between py-4 px-1 border-b border-border/30 hover:bg-muted/10 transition-colors">
        <div className="flex items-center gap-4">
          <Bug size={20} className="text-muted-foreground" />
          <span className="font-medium text-foreground">Report a Bug</span>
        </div>
        <ChevronRight size={18} className="text-muted-foreground" />
      </a>
    </motion.div>
  );

  const renderSection = () => {
    switch (activeSection) {
      case 'main':
        return renderMainMenu();
      case 'notifications':
        return renderNotifications();
      case 'account':
        return renderAccount();
      case 'preferences':
        return renderPreferences();
      case 'billing':
        return renderBilling();
      case 'help':
        return renderHelp();
    }
  };

  const getSectionTitle = () => {
    const item = menuItems.find(i => i.id === activeSection);
    return item?.label || 'Settings';
  };

  return (
    <>
      <CustomCursor />
      
      {/* Mobile Header */}
      <div className="md:hidden">
        <MobileHeader />
      </div>

      <div className="min-h-screen bg-background pt-24 pb-8 md:pt-24 md:pb-24 px-4 sm:px-6 lg:px-8 flex flex-col">
        <div className="max-w-5xl mx-auto flex-1 flex flex-col w-full">
          {/* Header */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => activeSection === 'main' ? navigate('/') : setActiveSection('main')}
                  className="p-2 -ml-2 rounded-xl hover:bg-muted/30 transition-colors"
                >
                  <ArrowLeft size={20} className="text-muted-foreground" />
                </button>
                <h1 className="text-xl font-semibold text-foreground">
                  {activeSection === 'main' ? 'Settings' : getSectionTitle()}
                </h1>
              </div>
              
              {/* Desktop Sign Out */}
              <Button 
                variant="outline" 
                onClick={handleSignOut}
                className="gap-2 text-destructive border-destructive/30 hover:bg-destructive/10 hover:text-destructive hidden md:flex"
              >
                <LogOut size={16} />
                Sign Out
              </Button>
            </div>
          </motion.div>

          {/* Content */}
          <div className="md:flex md:gap-6 flex-1">
            {/* Desktop Sidebar */}
            <motion.nav 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="hidden md:block md:w-64 shrink-0"
            >
              <div className="flex flex-col gap-1">
                {menuItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveSection(item.id)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all whitespace-nowrap ${
                      activeSection === item.id
                        ? 'bg-primary/10 text-primary border border-primary/30'
                        : 'text-muted-foreground hover:text-foreground hover:bg-muted/20'
                    }`}
                  >
                    {item.icon}
                    {item.label}
                  </button>
                ))}
              </div>
            </motion.nav>

            {/* Content Area */}
            <div className="flex-1">
              {/* Mobile View */}
              <div className="md:hidden">
                <AnimatePresence mode="wait">
                  {renderSection()}
                </AnimatePresence>
              </div>

              {/* Desktop View */}
              <motion.div 
                key={activeSection}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="hidden md:block bento-card"
              >
                {activeSection === 'main' ? renderNotifications() : renderSection()}
              </motion.div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Footer - Fixed at bottom */}
      <div className="fixed bottom-20 left-0 right-0 py-4 md:hidden">
        <p className="text-xs text-muted-foreground text-center">
          Designed by Yassine Erradouani
        </p>
      </div>
    </>
  );
};

export default Settings;
