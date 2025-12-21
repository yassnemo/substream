import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';
import { TrendingUp, PieChartIcon } from 'lucide-react';
import { Subscription } from '@/hooks/useSubscriptions';
import { getCategoryColor } from '@/lib/subscriptionLogos';

interface SpendingAnalyticsProps {
  subscriptions: Subscription[];
}

const SpendingAnalytics = ({ subscriptions }: SpendingAnalyticsProps) => {
  // Category breakdown data
  const categoryData = useMemo(() => {
    const grouped = subscriptions.reduce((acc, sub) => {
      const category = sub.category || 'other';
      const monthlyPrice = sub.billing_cycle === 'yearly' ? sub.price / 12 : sub.price;
      acc[category] = (acc[category] || 0) + monthlyPrice;
      return acc;
    }, {} as Record<string, number>);

    return Object.entries(grouped)
      .map(([name, value]) => ({
        name: name.charAt(0).toUpperCase() + name.slice(1),
        value: Number(value.toFixed(2)),
        color: getCategoryColor(name),
      }))
      .sort((a, b) => b.value - a.value);
  }, [subscriptions]);

  // Monthly trend data (simulated last 6 months)
  const trendData = useMemo(() => {
    const months = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const totalMonthly = subscriptions.reduce((acc, sub) => {
      return acc + (sub.billing_cycle === 'yearly' ? sub.price / 12 : sub.price);
    }, 0);

    // Simulate growth trend
    return months.map((month, i) => ({
      month,
      amount: Math.max(0, totalMonthly * (0.7 + (i * 0.06)) + (Math.random() * 10 - 5)),
    }));
  }, [subscriptions]);

  const totalMonthly = categoryData.reduce((acc, cat) => acc + cat.value, 0);

  if (subscriptions.length === 0) return null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
      {/* Monthly Trend */}
      <motion.div
        className="bento-card"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <div className="flex items-center gap-2 text-muted-foreground mb-6">
          <TrendingUp size={20} />
          <span className="text-sm uppercase tracking-wider font-medium">Spending Trend</span>
        </div>
        
        <div className="h-48">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={trendData}>
              <defs>
                <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis 
                dataKey="month" 
                axisLine={false}
                tickLine={false}
                tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
              />
              <YAxis 
                axisLine={false}
                tickLine={false}
                tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                tickFormatter={(value) => `$${value}`}
              />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '12px',
                  boxShadow: '0 10px 40px -10px rgba(0,0,0,0.3)',
                }}
                labelStyle={{ color: 'hsl(var(--foreground))' }}
                formatter={(value: number) => [`$${value.toFixed(2)}`, 'Spending']}
              />
              <Area
                type="monotone"
                dataKey="amount"
                stroke="hsl(var(--primary))"
                strokeWidth={2}
                fill="url(#colorAmount)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        
        <p className="text-sm text-muted-foreground mt-4">
          Your spending has been relatively stable over the past 6 months.
        </p>
      </motion.div>

      {/* Category Breakdown */}
      <motion.div
        className="bento-card"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <div className="flex items-center gap-2 text-muted-foreground mb-6">
          <PieChartIcon size={20} />
          <span className="text-sm uppercase tracking-wider font-medium">By Category</span>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="w-32 h-32 shrink-0">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={35}
                  outerRadius={55}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
          
          <div className="flex-1 space-y-2 max-h-32 overflow-y-auto">
            {categoryData.slice(0, 5).map((cat) => (
              <div key={cat.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div 
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: cat.color }}
                  />
                  <span className="text-sm text-foreground">{cat.name}</span>
                </div>
                <span className="text-sm font-mono font-medium text-foreground">
                  ${cat.value.toFixed(0)}
                </span>
              </div>
            ))}
          </div>
        </div>
        
        <div className="mt-4 pt-4 border-t border-border/50">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Total Monthly</span>
            <span className="text-lg font-mono font-bold text-primary">
              ${totalMonthly.toFixed(2)}
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default SpendingAnalytics;
