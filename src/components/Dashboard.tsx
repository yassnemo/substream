import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useSubscriptions, Subscription } from '@/hooks/useSubscriptions';
import { useAuth } from '@/hooks/useAuth';
import { 
  Plus, Calendar, AlertTriangle,
  ChevronRight, Sparkles, TrendingDown, Wallet, ExternalLink, Settings
} from 'lucide-react';
import MagneticButton from './MagneticButton';
import NotificationCenter from './NotificationCenter';
import EditSubscriptionModal from './EditSubscriptionModal';
import SpendingAnalytics from './SpendingAnalytics';
import SubscriptionIcon from './SubscriptionIcon';

interface DashboardProps {
  onAddNew: () => void;
  onOpenProfile: () => void;
}

const Dashboard = ({ onAddNew, onOpenProfile }: DashboardProps) => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const {
    subscriptions,
    loading,
    updateSubscription,
    deleteSubscription,
    markAsUsed,
    getTotalMonthly,
    getUpcomingPayments,
    getUnusedSubscriptions,
  } = useSubscriptions();
  
  const [editingSubscription, setEditingSubscription] = useState<Subscription | null>(null);

  const totalMonthly = getTotalMonthly();
  const upcoming = getUpcomingPayments(3);
  const unused = getUnusedSubscriptions();
  const userName = user?.displayName || user?.email?.split('@')[0] || 'there';

  const formatDate = (date: string) => {
    const d = new Date(date);
    const now = new Date();
    const diffDays = Math.ceil((d.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'today';
    if (diffDays === 1) return 'tomorrow';
    if (diffDays < 7) return `in ${diffDays} days`;
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  const handleEditSave = async (id: string, updates: Parameters<typeof updateSubscription>[1]) => {
    await updateSubscription(id, updates);
  };

  const handleDelete = async (id: string) => {
    await deleteSubscription(id);
  };

  // Generate conversational insights
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  const getInsightMessage = () => {
    if (subscriptions.length === 0) {
      return "Let's start tracking your subscriptions. Add your first one below!";
    }
    
    if (unused.length > 0) {
      const savings = unused.reduce((acc, sub) => acc + sub.price, 0);
      return `I noticed ${unused.length} subscription${unused.length > 1 ? 's' : ''} you haven't used in a while. You could save $${savings.toFixed(2)}/month by canceling them.`;
    }
    
    if (upcoming.length > 0 && upcoming[0]) {
      return `Your next payment is ${upcoming[0].name} for $${upcoming[0].price} ${formatDate(upcoming[0].next_billing_date)}.`;
    }
    
    return `You're spending $${totalMonthly.toFixed(2)} per month on ${subscriptions.length} subscription${subscriptions.length > 1 ? 's' : ''}.`;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <motion.div className="flex flex-col items-center gap-4">
          <motion.div
            className="w-16 h-16 border-4 border-primary/30 border-t-primary rounded-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          />
          <p className="text-muted-foreground animate-pulse">Loading your subscriptions...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <>
      <motion.div
        className="min-h-screen bg-background pt-24 pb-32 md:pb-24 px-4 sm:px-6 lg:px-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="max-w-6xl mx-auto">
          {/* Mobile Header with Logo */}
          <motion.div 
            className="flex items-center justify-between mb-4 md:hidden"
            variants={itemVariants}
          >
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-base">S</span>
              </div>
              <span className="text-lg font-bold">
                Sub<span className="text-primary">Stream</span>
              </span>
            </div>
          </motion.div>

          {/* Conversational Header */}
          <motion.div 
            className="mb-6 md:mb-8"
            variants={itemVariants}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <motion.div 
                  className="hidden md:flex items-center gap-2 mb-2"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                >
                  <Sparkles className="text-primary" size={18} />
                  <span className="text-sm text-primary font-medium">Your Dashboard</span>
                </motion.div>
                
                <h1 className="text-xl sm:text-2xl lg:text-4xl font-bold text-foreground mb-2 md:mb-3">
                  {getGreeting()}, <span className="text-gradient-primary">{userName}</span> 👋
                </h1>
                
                <p className="text-muted-foreground text-sm sm:text-base lg:text-lg max-w-2xl leading-relaxed">
                  {getInsightMessage()}
                </p>
              </div>
              
              <div className="hidden md:flex items-center gap-2 shrink-0">
                <button
                  onClick={() => navigate('/settings')}
                  className="flex items-center justify-center w-10 h-10 rounded-xl bg-muted/20 hover:bg-muted/40 transition-colors"
                  title="Settings"
                >
                  <Settings size={18} className="text-muted-foreground" />
                </button>
                
                <NotificationCenter />
                
                <MagneticButton onClick={onAddNew} variant="primary">
                  <Plus size={18} />
                  <span className="hidden sm:inline">Add New</span>
                </MagneticButton>
              </div>
            </div>
          </motion.div>

          {/* Empty State */}
          {subscriptions.length === 0 ? (
            <motion.div
              variants={itemVariants}
              className="flex flex-col items-center justify-center py-20 text-center"
            >
              <motion.div
                className="w-32 h-32 rounded-3xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center mb-6 relative"
                initial={{ scale: 0, rotate: -10 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', delay: 0.2 }}
              >
                <Wallet className="text-primary" size={48} />
                <motion.div
                  className="absolute -inset-2 rounded-3xl bg-primary/10 -z-10"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </motion.div>
              <h2 className="text-2xl font-bold text-foreground mb-2">Ready to take control?</h2>
              <p className="text-muted-foreground mb-6 max-w-md">
                Add your first subscription and I'll help you track spending, spot unused services, and save money.
              </p>
              <MagneticButton onClick={onAddNew} variant="primary">
                <Plus size={18} />
                Add Your First Subscription
              </MagneticButton>
            </motion.div>
          ) : (
            <div className="space-y-6">
              {/* Quick Stats - The "at a glance" section */}
              <motion.div 
                className="grid grid-cols-2 lg:grid-cols-4 gap-4"
                variants={itemVariants}
              >
                <QuickStat
                  label="Monthly Spend"
                  value={`$${totalMonthly.toFixed(0)}`}
                  subtext={`$${(totalMonthly * 12).toFixed(0)}/year`}
                  icon={<Wallet className="text-primary" size={20} />}
                />
                <QuickStat
                  label="Active Subs"
                  value={subscriptions.filter(s => s.is_active).length.toString()}
                  subtext={`of ${subscriptions.length} total`}
                  icon={<Sparkles className="text-primary" size={20} />}
                />
                <QuickStat
                  label="Next Payment"
                  value={upcoming[0] ? formatDate(upcoming[0].next_billing_date) : 'None'}
                  subtext={upcoming[0] ? `$${upcoming[0].price} for ${upcoming[0].name}` : 'No upcoming'}
                  icon={<Calendar className="text-primary" size={20} />}
                />
                <QuickStat
                  label="Potential Savings"
                  value={unused.length > 0 ? `$${unused.reduce((a, s) => a + s.price, 0).toFixed(0)}` : '$0'}
                  subtext={unused.length > 0 ? `${unused.length} unused` : 'All active!'}
                  icon={<TrendingDown className="text-primary" size={20} />}
                  highlight={unused.length > 0}
                />
              </motion.div>

              {/* Action Required - Kill List (only if there are unused subs) */}
              {unused.length > 0 && (
                <motion.div
                  className="bento-card border-destructive/30 bg-destructive/5"
                  variants={itemVariants}
                >
                  <div className="flex items-center gap-2 text-destructive mb-4">
                    <AlertTriangle size={20} />
                    <span className="text-sm uppercase tracking-wider font-medium">Action Required</span>
                  </div>
                  
                  <p className="text-foreground mb-4">
                    These subscriptions haven't been used in over 30 days. Consider canceling to save <span className="font-bold text-destructive">${unused.reduce((a, s) => a + s.price, 0).toFixed(2)}/month</span>.
                  </p>
                  
                  <div className="flex flex-wrap gap-2">
                    {unused.slice(0, 4).map((sub) => (
                      <div
                        key={sub.id}
                        className="flex items-center gap-2 px-3 py-2 rounded-full bg-background/50 border border-destructive/20 hover:border-destructive/40 transition-colors"
                      >
                        <SubscriptionIcon name={sub.name} category={sub.category} color={sub.color} websiteUrl={sub.website_url} size="sm" />
                        <span className="text-sm font-medium text-foreground">{sub.name}</span>
                        <span className="text-xs text-muted-foreground">${sub.price}</span>
                        <button 
                          onClick={() => markAsUsed(sub.id)}
                          className="text-xs text-primary hover:underline"
                        >
                          Used it
                        </button>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Analytics Section */}
              <motion.div variants={itemVariants}>
                <SpendingAnalytics subscriptions={subscriptions} />
              </motion.div>

              {/* Two Column Layout: Coming Up + All Subscriptions */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                {/* Upcoming Payments - Left Column */}
                {upcoming.length > 0 && (
                  <motion.div
                    className="bento-card lg:col-span-1"
                    variants={itemVariants}
                  >
                    <div className="flex items-center gap-2 text-muted-foreground mb-4">
                      <Calendar size={18} />
                      <span className="text-sm uppercase tracking-wider font-medium">Coming Up</span>
                    </div>

                    <div className="space-y-2">
                      {upcoming.map((sub, index) => (
                        <motion.div
                          key={sub.id}
                          className="flex items-center justify-between p-3 rounded-xl hover:bg-muted/20 cursor-pointer transition-colors group"
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.05 + index * 0.03 }}
                          onClick={() => setEditingSubscription(sub)}
                        >
                          <div className="flex items-center gap-3">
                            <SubscriptionIcon name={sub.name} category={sub.category} color={sub.color} websiteUrl={sub.website_url} size="md" />
                            <div className="min-w-0">
                              <p className="font-medium text-foreground text-sm">{sub.name}</p>
                              <p className="text-xs text-muted-foreground">{formatDate(sub.next_billing_date)}</p>
                            </div>
                          </div>
                          <span className="font-mono text-sm font-semibold text-foreground">
                            ${sub.price}
                          </span>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* All Subscriptions - Right Column (spans 2 cols) */}
                <motion.div
                  className={`bento-card ${upcoming.length > 0 ? 'lg:col-span-2' : 'lg:col-span-3'}`}
                  variants={itemVariants}
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm uppercase tracking-wider font-medium text-muted-foreground">
                      All Subscriptions
                    </span>
                    <span className="text-xs text-muted-foreground bg-muted/50 px-2 py-1 rounded-full">
                      {subscriptions.length} total
                    </span>
                  </div>

                  {/* Mobile: List view, Desktop: Grid view */}
                  <div className="hidden sm:grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {subscriptions.map((sub, index) => (
                      <motion.div
                        key={sub.id}
                        className="p-4 rounded-xl bg-muted/10 hover:bg-muted/20 border border-transparent hover:border-border/50 transition-all cursor-pointer group relative"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.02 + index * 0.01 }}
                        whileHover={{ y: -2 }}
                        onClick={() => setEditingSubscription(sub)}
                      >
                        {sub.website_url && (
                          <a
                            href={sub.website_url.startsWith('http') ? sub.website_url : `https://${sub.website_url}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="absolute top-2 right-2 p-1.5 rounded-lg bg-background/50 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-primary/20 z-10"
                            title="Visit website"
                          >
                            <ExternalLink size={12} className="text-muted-foreground hover:text-primary" />
                          </a>
                        )}
                        
                        <div className="flex items-start justify-between mb-3">
                          <SubscriptionIcon name={sub.name} category={sub.category} color={sub.color} websiteUrl={sub.website_url} size="lg" />
                          <span className="text-[10px] uppercase tracking-wide text-muted-foreground bg-muted/50 px-1.5 py-0.5 rounded">
                            {sub.billing_cycle === 'monthly' ? 'mo' : 'yr'}
                          </span>
                        </div>
                        <p className="font-medium text-foreground text-sm truncate mb-0.5">{sub.name}</p>
                        <p className="font-mono text-xl font-bold text-foreground">
                          ${sub.price.toFixed(0)}
                        </p>
                      </motion.div>
                    ))}
                    
                    <motion.div
                      className="p-4 rounded-xl border border-dashed border-border/50 hover:border-primary/50 transition-all cursor-pointer flex flex-col items-center justify-center min-h-[120px] group"
                      whileHover={{ scale: 1.02 }}
                      onClick={onAddNew}
                    >
                      <Plus className="text-muted-foreground group-hover:text-primary transition-colors mb-2" size={24} />
                      <p className="text-xs text-muted-foreground group-hover:text-foreground transition-colors">Add New</p>
                    </motion.div>
                  </div>

                  {/* Mobile: Conversational list cards */}
                  <div className="sm:hidden space-y-2">
                    {subscriptions.map((sub, index) => (
                      <motion.div
                        key={sub.id}
                        className="flex items-center gap-3 p-3 rounded-xl bg-muted/10 active:bg-muted/20 border border-transparent active:border-border/50 transition-all cursor-pointer"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.02 + index * 0.01 }}
                        onClick={() => setEditingSubscription(sub)}
                      >
                        <SubscriptionIcon name={sub.name} category={sub.category} color={sub.color} websiteUrl={sub.website_url} size="md" />
                        
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-foreground text-sm truncate">{sub.name}</p>
                          <p className="text-xs text-muted-foreground">
                            Next: {formatDate(sub.next_billing_date)}
                          </p>
                        </div>
                        
                        <div className="text-right">
                          <p className="font-mono text-base font-bold text-foreground">${sub.price}</p>
                          <p className="text-[10px] text-muted-foreground uppercase">
                            /{sub.billing_cycle === 'monthly' ? 'mo' : 'yr'}
                          </p>
                        </div>
                        
                        <ChevronRight size={16} className="text-muted-foreground" />
                      </motion.div>
                    ))}
                    
                    <motion.div
                      className="flex items-center justify-center gap-2 p-4 rounded-xl border border-dashed border-border/50 active:border-primary/50 transition-all cursor-pointer"
                      onClick={onAddNew}
                    >
                      <Plus className="text-muted-foreground" size={20} />
                      <p className="text-sm text-muted-foreground font-medium">Add subscription</p>
                    </motion.div>
                  </div>
                </motion.div>
              </div>
            </div>
          )}
        </div>
      </motion.div>

      {/* Edit Modal */}
      <EditSubscriptionModal
        subscription={editingSubscription}
        isOpen={!!editingSubscription}
        onClose={() => setEditingSubscription(null)}
        onSave={handleEditSave}
        onDelete={handleDelete}
      />
    </>
  );
};

// Quick Stat Component
const QuickStat = ({ 
  label, 
  value, 
  subtext, 
  icon,
  highlight = false
}: { 
  label: string; 
  value: string; 
  subtext: string;
  icon: React.ReactNode;
  highlight?: boolean;
}) => (
  <motion.div
    className={`bento-card p-4 ${highlight ? 'border-destructive/30 bg-destructive/5' : ''}`}
    whileHover={{ y: -2 }}
  >
    <div className="flex items-center gap-2 mb-2">
      {icon}
      <span className="text-xs uppercase tracking-wider text-muted-foreground">{label}</span>
    </div>
    <p className={`text-2xl font-bold font-mono ${highlight ? 'text-destructive' : 'text-foreground'}`}>{value}</p>
    <p className="text-xs text-muted-foreground mt-1 truncate">{subtext}</p>
  </motion.div>
);

export default Dashboard;
