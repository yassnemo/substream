import { useState } from 'react';
import { motion } from 'framer-motion';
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
  ArrowLeft
} from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/hooks/useAuth';
import { Separator } from '@/components/ui/separator';
import CustomCursor from '@/components/CustomCursor';

type SettingsSection = 'notifications' | 'account' | 'preferences' | 'billing' | 'help';

const Settings = () => {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState<SettingsSection>('notifications');
  const [emailReminders, setEmailReminders] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(false);
  const [reminderDays, setReminderDays] = useState('3');

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  const menuItems: { id: SettingsSection; label: string; icon: React.ReactNode }[] = [
    { id: 'notifications', label: 'Notifications', icon: <Bell size={18} /> },
    { id: 'account', label: 'Account', icon: <User size={18} /> },
    { id: 'preferences', label: 'Preferences', icon: <SettingsIcon size={18} /> },
    { id: 'billing', label: 'Billing', icon: <CreditCard size={18} /> },
    { id: 'help', label: 'Help & Support', icon: <HelpCircle size={18} /> },
  ];

  const renderSection = () => {
    switch (activeSection) {
      case 'notifications':
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-1">Email Notifications</h3>
              <p className="text-sm text-muted-foreground">Manage how you receive email alerts</p>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-xl md:bg-muted/10 md:border md:border-border/50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Mail className="text-primary" size={18} />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Payment Reminders</p>
                    <p className="text-sm text-muted-foreground">Get notified before subscriptions renew</p>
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
                  <Label className="text-sm text-muted-foreground mb-2 block">
                    Days before payment
                  </Label>
                  <div className="flex gap-2">
                    {['1', '3', '7'].map((day) => (
                      <button
                        key={day}
                        onClick={() => setReminderDays(day)}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                          reminderDays === day 
                            ? 'bg-primary text-primary-foreground' 
                            : 'bg-muted/20 text-muted-foreground hover:bg-muted/40'
                        }`}
                      >
                        {day} day{day !== '1' ? 's' : ''}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              <div className="flex items-center justify-between p-4 rounded-xl md:bg-muted/10 md:border md:border-border/50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center">
                    <Smartphone className="text-secondary" size={18} />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Push Notifications</p>
                    <p className="text-sm text-muted-foreground">Receive browser push notifications</p>
                  </div>
                </div>
                <Switch checked={pushNotifications} onCheckedChange={setPushNotifications} />
              </div>
            </div>
          </div>
        );

      case 'account':
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-1">Account Settings</h3>
              <p className="text-sm text-muted-foreground">Manage your account details</p>
            </div>

            <div className="space-y-4">
              <div className="p-4 rounded-xl md:bg-muted/10 md:border md:border-border/50">
                <Label className="text-sm text-muted-foreground mb-2 block">Email Address</Label>
                <Input 
                  value={user?.email || ''} 
                  disabled 
                  className="bg-muted/20 border-border/50"
                />
              </div>

              <div className="p-4 rounded-xl md:bg-muted/10 md:border md:border-border/50">
                <Label className="text-sm text-muted-foreground mb-2 block">Display Name</Label>
                <Input 
                  defaultValue={user?.displayName || ''} 
                  placeholder="Enter your name"
                  className="bg-muted/20 border-border/50"
                />
              </div>

              <Separator className="my-6" />

              <div className="p-4 rounded-xl border border-destructive/30 bg-destructive/5">
                <div className="flex items-center gap-3 mb-3">
                  <Shield className="text-destructive" size={18} />
                  <p className="font-medium text-destructive">Danger Zone</p>
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  Once you delete your account, there is no going back.
                </p>
                <Button variant="destructive" size="sm">Delete Account</Button>
              </div>
            </div>
          </div>
        );

      case 'preferences':
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-1">Preferences</h3>
              <p className="text-sm text-muted-foreground">Customize your experience</p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-xl md:bg-muted/10 md:border md:border-border/50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-muted/30 flex items-center justify-center">
                    <Moon className="text-foreground" size={18} />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Dark Mode</p>
                    <p className="text-sm text-muted-foreground">Always use dark theme</p>
                  </div>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="p-4 rounded-xl md:bg-muted/10 md:border md:border-border/50">
                <Label className="text-sm text-muted-foreground mb-2 block">Currency</Label>
                <select className="w-full p-2 rounded-lg bg-muted/20 border border-border/50 text-foreground">
                  <option value="USD">USD ($)</option>
                  <option value="EUR">EUR (€)</option>
                  <option value="GBP">GBP (£)</option>
                </select>
              </div>
            </div>
          </div>
        );

      case 'billing':
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-1">Billing</h3>
              <p className="text-sm text-muted-foreground">Manage your subscription plan</p>
            </div>

            <div className="p-6 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 border border-primary/30">
              <p className="text-sm text-primary font-medium mb-2">Current Plan</p>
              <p className="text-2xl font-bold text-foreground mb-1">Free</p>
              <p className="text-sm text-muted-foreground">Track unlimited subscriptions</p>
            </div>
          </div>
        );

      case 'help':
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-1">Help & Support</h3>
              <p className="text-sm text-muted-foreground">Get assistance when you need it</p>
            </div>

            <div className="space-y-3">
              <a 
                href="#" 
                className="flex items-center justify-between p-4 rounded-xl md:bg-muted/10 md:border md:border-border/50 hover:border-primary/30 transition-colors"
              >
                <span className="font-medium text-foreground">Documentation</span>
                <span className="text-muted-foreground">→</span>
              </a>
              <a 
                href="#" 
                className="flex items-center justify-between p-4 rounded-xl md:bg-muted/10 md:border md:border-border/50 hover:border-primary/30 transition-colors"
              >
                <span className="font-medium text-foreground">Contact Support</span>
                <span className="text-muted-foreground">→</span>
              </a>
              <a 
                href="#" 
                className="flex items-center justify-between p-4 rounded-xl md:bg-muted/10 md:border md:border-border/50 hover:border-primary/30 transition-colors"
              >
                <span className="font-medium text-foreground">Report a Bug</span>
                <span className="text-muted-foreground">→</span>
              </a>
            </div>
          </div>
        );
    }
  };

  return (
    <>
      <CustomCursor />
      <div className="min-h-screen bg-background pt-20 pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            {/* Mobile Logo */}
            <div className="flex items-center gap-2 mb-6 md:hidden">
              <img 
                src="/logo.svg" 
                alt="SubStream Logo" 
                className="w-10 h-10"
              />
              <span className="text-lg font-bold">
                Sub<span className="text-primary">Stream</span>
              </span>
            </div>
            
            <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate('/')}
                className="p-2 rounded-xl hover:bg-muted/30 transition-colors"
              >
                <ArrowLeft size={20} className="text-muted-foreground" />
              </button>
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-1">Settings</h1>
              <p className="text-muted-foreground text-sm">Manage your account and preferences</p>
            </div>
          </div>
          
          <Button 
            variant="outline" 
            onClick={handleSignOut}
            className="gap-2 text-destructive border-destructive/30 hover:bg-destructive/10 hover:text-destructive"
          >
            <LogOut size={16} />
            <span className="hidden sm:inline">Sign Out</span>
          </Button>
        </div>
        </motion.div>

        <div className="flex flex-col md:flex-row gap-6">
          {/* Sidebar */}
          <motion.nav 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="md:w-64 shrink-0"
          >
            <div className="flex md:flex-col gap-2 overflow-x-auto pb-2 md:pb-0">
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

          {/* Content */}
          <motion.div 
            key={activeSection}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex-1 md:bento-card"
          >
            {renderSection()}
          </motion.div>
        </div>
        </div>
      </div>
    </>
  );
};

export default Settings;
