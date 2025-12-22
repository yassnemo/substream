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

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  const menuItems: { id: SettingsSection; label: string; icon: React.ReactNode; description: string }[] = [
    { id: 'notifications', label: 'Notifications', icon: <Bell size={22} />, description: 'Email & push alerts' },
    { id: 'account', label: 'Account', icon: <User size={22} />, description: 'Profile & security' },
    { id: 'preferences', label: 'Preferences', icon: <SettingsIcon size={22} />, description: 'Theme & currency' },
    { id: 'billing', label: 'Billing', icon: <CreditCard size={22} />, description: 'Plan & payments' },
    { id: 'help', label: 'Help & Support', icon: <HelpCircle size={22} />, description: 'Get assistance' },
  ];

  const renderMainMenu = () => (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-2"
    >
      {menuItems.map((item, index) => (
        <motion.button
          key={item.id}
          onClick={() => setActiveSection(item.id)}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.05 }}
          className="w-full flex items-center justify-between p-4 rounded-2xl bg-card/50 border border-border/50 hover:border-primary/30 hover:bg-card/80 transition-all active:scale-[0.98]"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
              {item.icon}
            </div>
            <div className="text-left">
              <p className="font-semibold text-foreground">{item.label}</p>
              <p className="text-sm text-muted-foreground">{item.description}</p>
            </div>
          </div>
          <ChevronRight className="text-muted-foreground" size={20} />
        </motion.button>
      ))}

      {/* Sign Out Button - Mobile Only */}
      <div className="md:hidden pt-4">
        <Separator className="mb-4" />
        <motion.button
          onClick={handleSignOut}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="w-full flex items-center gap-4 p-4 rounded-2xl bg-destructive/10 border border-destructive/30 hover:bg-destructive/20 transition-all active:scale-[0.98]"
        >
          <div className="w-12 h-12 rounded-xl bg-destructive/20 flex items-center justify-center text-destructive">
            <LogOut size={22} />
          </div>
          <div className="text-left">
            <p className="font-semibold text-destructive">Sign Out</p>
            <p className="text-sm text-destructive/70">Log out of your account</p>
          </div>
        </motion.button>
      </div>
    </motion.div>
  );

  const renderNotifications = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      className="space-y-6"
    >
      <div className="space-y-4">
        <div className="flex items-center justify-between p-4 rounded-2xl bg-card/50 border border-border/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <Mail className="text-primary" size={18} />
            </div>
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
            className="pl-4 border-l-2 border-primary/30 ml-5"
          >
            <Label className="text-sm text-muted-foreground mb-3 block">
              Days before payment
            </Label>
            <div className="flex gap-2">
              {['1', '3', '7'].map((day) => (
                <button
                  key={day}
                  onClick={() => setReminderDays(day)}
                  className={`flex-1 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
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

        <div className="flex items-center justify-between p-4 rounded-2xl bg-card/50 border border-border/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center">
              <Smartphone className="text-secondary" size={18} />
            </div>
            <div>
              <p className="font-medium text-foreground">Push Notifications</p>
              <p className="text-sm text-muted-foreground">Browser push alerts</p>
            </div>
          </div>
          <Switch checked={pushNotifications} onCheckedChange={setPushNotifications} />
        </div>
      </div>
    </motion.div>
  );

  const renderAccount = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      className="space-y-6"
    >
      <div className="space-y-4">
        <div className="p-4 rounded-2xl bg-card/50 border border-border/50">
          <Label className="text-sm text-muted-foreground mb-2 block">Email Address</Label>
          <Input 
            value={user?.email || ''} 
            disabled 
            className="bg-muted/20 border-border/50"
          />
        </div>

        <div className="p-4 rounded-2xl bg-card/50 border border-border/50">
          <Label className="text-sm text-muted-foreground mb-2 block">Display Name</Label>
          <Input 
            defaultValue={user?.displayName || ''} 
            placeholder="Enter your name"
            className="bg-muted/20 border-border/50"
          />
        </div>
      </div>

      <Separator />

      <div className="p-4 rounded-2xl border border-destructive/30 bg-destructive/5">
        <div className="flex items-center gap-3 mb-3">
          <Shield className="text-destructive" size={18} />
          <p className="font-medium text-destructive">Danger Zone</p>
        </div>
        <p className="text-sm text-muted-foreground mb-4">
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
      exit={{ opacity: 0, x: 20 }}
      className="space-y-4"
    >
      <div className="flex items-center justify-between p-4 rounded-2xl bg-card/50 border border-border/50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-muted/30 flex items-center justify-center">
            <Moon className="text-foreground" size={18} />
          </div>
          <div>
            <p className="font-medium text-foreground">Dark Mode</p>
            <p className="text-sm text-muted-foreground">Always use dark theme</p>
          </div>
        </div>
        <Switch defaultChecked />
      </div>

      <div className="p-4 rounded-2xl bg-card/50 border border-border/50">
        <Label className="text-sm text-muted-foreground mb-2 block">Currency</Label>
        <select className="w-full p-3 rounded-xl bg-muted/20 border border-border/50 text-foreground">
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
      exit={{ opacity: 0, x: 20 }}
      className="space-y-6"
    >
      <div className="p-6 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 border border-primary/30">
        <p className="text-sm text-primary font-medium mb-2">Current Plan</p>
        <p className="text-3xl font-bold text-foreground mb-1">Free</p>
        <p className="text-sm text-muted-foreground">Track unlimited subscriptions</p>
      </div>
    </motion.div>
  );

  const renderHelp = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      className="space-y-3"
    >
      <a 
        href="#" 
        className="flex items-center justify-between p-4 rounded-2xl bg-card/50 border border-border/50 hover:border-primary/30 transition-colors active:scale-[0.98]"
      >
        <div className="flex items-center gap-3">
          <FileText className="text-muted-foreground" size={20} />
          <span className="font-medium text-foreground">Documentation</span>
        </div>
        <ChevronRight className="text-muted-foreground" size={18} />
      </a>
      <a 
        href="#" 
        className="flex items-center justify-between p-4 rounded-2xl bg-card/50 border border-border/50 hover:border-primary/30 transition-colors active:scale-[0.98]"
      >
        <div className="flex items-center gap-3">
          <MessageCircle className="text-muted-foreground" size={20} />
          <span className="font-medium text-foreground">Contact Support</span>
        </div>
        <ChevronRight className="text-muted-foreground" size={18} />
      </a>
      <a 
        href="#" 
        className="flex items-center justify-between p-4 rounded-2xl bg-card/50 border border-border/50 hover:border-primary/30 transition-colors active:scale-[0.98]"
      >
        <div className="flex items-center gap-3">
          <Bug className="text-muted-foreground" size={20} />
          <span className="font-medium text-foreground">Report a Bug</span>
        </div>
        <ChevronRight className="text-muted-foreground" size={18} />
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

      <div className="min-h-screen bg-background pt-20 pb-28 md:pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {/* Back button - shows when in subsection on mobile, always shows on desktop for main nav */}
                <button
                  onClick={() => activeSection === 'main' ? navigate('/') : setActiveSection('main')}
                  className="p-2 rounded-xl hover:bg-muted/30 transition-colors"
                >
                  <ArrowLeft size={20} className="text-muted-foreground" />
                </button>
                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-foreground">
                    {activeSection === 'main' ? 'Settings' : getSectionTitle()}
                  </h1>
                  {activeSection === 'main' && (
                    <p className="text-muted-foreground text-sm hidden md:block">Manage your account and preferences</p>
                  )}
                </div>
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
          <div className="md:flex md:gap-6">
            {/* Desktop Sidebar - Always show main menu */}
            <motion.nav 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="hidden md:block md:w-64 shrink-0"
            >
              <div className="flex flex-col gap-2">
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

            {/* Mobile: Show main menu or section content */}
            {/* Desktop: Always show section content */}
            <div className="flex-1">
              {/* Mobile View */}
              <div className="md:hidden">
                <AnimatePresence mode="wait">
                  {renderSection()}
                </AnimatePresence>
              </div>

              {/* Desktop View - Always show section content */}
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
    </>
  );
};

export default Settings;
