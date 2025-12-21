import { useEffect, useCallback } from 'react';
import { create } from 'zustand';
import { useAuth } from './useAuth';
import { toast } from 'sonner';
import {
  getSubscriptionsByUserId,
  createSubscription,
  updateSubscription as updateSub,
  deleteSubscription as deleteSub,
  markSubscriptionAsUsed,
} from '@/integrations/neon';
import type { Subscription, SubscriptionInput } from '@/integrations/neon';

// Re-export types for convenience
export type { Subscription, SubscriptionInput } from '@/integrations/neon';

// Global Zustand store for subscriptions - ensures all components share the same state
interface SubscriptionsState {
  subscriptions: Subscription[];
  loading: boolean;
  setSubscriptions: (subs: Subscription[]) => void;
  setLoading: (loading: boolean) => void;
}

const useSubscriptionsStore = create<SubscriptionsState>((set) => ({
  subscriptions: [],
  loading: true,
  setSubscriptions: (subscriptions) => set({ subscriptions }),
  setLoading: (loading) => set({ loading }),
}));

// Mock data for dev admin
const MOCK_SUBSCRIPTIONS: Subscription[] = [
  {
    id: 'mock-1',
    user_id: 'dev-admin-user',
    name: 'Netflix',
    price: 15.99,
    billing_cycle: 'monthly',
    category: 'Entertainment',
    icon: null,
    color: '#E50914',
    website_url: 'https://netflix.com',
    next_billing_date: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    last_used_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    is_active: true,
    notes: 'Premium 4K plan',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'mock-2',
    user_id: 'dev-admin-user',
    name: 'Spotify',
    price: 9.99,
    billing_cycle: 'monthly',
    category: 'Music',
    icon: null,
    color: '#1DB954',
    website_url: 'https://spotify.com',
    next_billing_date: new Date(Date.now() + 12 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    last_used_at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    is_active: true,
    notes: 'Family plan',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'mock-3',
    user_id: 'dev-admin-user',
    name: 'Adobe Creative Cloud',
    price: 54.99,
    billing_cycle: 'monthly',
    category: 'Productivity',
    icon: null,
    color: '#FF0000',
    website_url: 'https://adobe.com',
    next_billing_date: new Date(Date.now() + 20 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    last_used_at: new Date(Date.now() - 45 * 24 * 60 * 60 * 1000).toISOString(),
    is_active: true,
    notes: 'Full suite - consider downgrading',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'mock-4',
    user_id: 'dev-admin-user',
    name: 'ChatGPT Plus',
    price: 20.00,
    billing_cycle: 'monthly',
    category: 'AI Tools',
    icon: null,
    color: '#10A37F',
    website_url: 'https://chat.openai.com',
    next_billing_date: new Date(Date.now() + 8 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    last_used_at: new Date().toISOString(),
    is_active: true,
    notes: null,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'mock-5',
    user_id: 'dev-admin-user',
    name: 'GitHub Pro',
    price: 4.00,
    billing_cycle: 'monthly',
    category: 'Development',
    icon: null,
    color: '#6e5494',
    website_url: 'https://github.com',
    next_billing_date: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    last_used_at: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString(),
    is_active: true,
    notes: 'Unused - consider canceling',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'mock-6',
    user_id: 'dev-admin-user',
    name: 'Disney+',
    price: 13.99,
    billing_cycle: 'monthly',
    category: 'Entertainment',
    icon: null,
    color: '#113CCF',
    website_url: 'https://disneyplus.com',
    next_billing_date: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    last_used_at: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    is_active: true,
    notes: null,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'mock-7',
    user_id: 'dev-admin-user',
    name: 'iCloud+',
    price: 2.99,
    billing_cycle: 'monthly',
    category: 'Storage',
    icon: null,
    color: '#3693F3',
    website_url: 'https://icloud.com',
    next_billing_date: new Date(Date.now() + 25 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    last_used_at: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    is_active: true,
    notes: '200GB plan',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'mock-8',
    user_id: 'dev-admin-user',
    name: 'Microsoft 365',
    price: 99.99,
    billing_cycle: 'yearly',
    category: 'Productivity',
    icon: null,
    color: '#D83B01',
    website_url: 'https://microsoft.com',
    next_billing_date: new Date(Date.now() + 120 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    last_used_at: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    is_active: true,
    notes: 'Family subscription',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'mock-9',
    user_id: 'dev-admin-user',
    name: 'Figma',
    price: 15.00,
    billing_cycle: 'monthly',
    category: 'Design',
    icon: null,
    color: '#F24E1E',
    website_url: 'https://figma.com',
    next_billing_date: new Date(Date.now() + 18 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    last_used_at: new Date(Date.now() - 35 * 24 * 60 * 60 * 1000).toISOString(),
    is_active: true,
    notes: 'Professional plan',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'mock-10',
    user_id: 'dev-admin-user',
    name: 'YouTube Premium',
    price: 13.99,
    billing_cycle: 'monthly',
    category: 'Entertainment',
    icon: null,
    color: '#FF0000',
    website_url: 'https://youtube.com',
    next_billing_date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    last_used_at: new Date().toISOString(),
    is_active: true,
    notes: 'Family plan',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
];

export const useSubscriptions = () => {
  const { user } = useAuth();
  const { subscriptions, loading, setSubscriptions, setLoading } = useSubscriptionsStore();

  // Check if dev admin
  const isDevAdmin = user?.id === 'dev-admin-user';

  const fetchSubscriptions = useCallback(async () => {
    if (!user) {
      setSubscriptions([]);
      setLoading(false);
      return;
    }

    // Return mock data for dev admin
    if (isDevAdmin) {
      setSubscriptions(MOCK_SUBSCRIPTIONS);
      setLoading(false);
      return;
    }

    try {
      const data = await getSubscriptionsByUserId(user.id);
      setSubscriptions(data);
    } catch (error) {
      console.error('Error fetching subscriptions:', error);
      toast.error('Failed to load subscriptions');
    } finally {
      setLoading(false);
    }
  }, [user, isDevAdmin, setSubscriptions, setLoading]);

  useEffect(() => {
    fetchSubscriptions();
  }, [fetchSubscriptions]);

  const addSubscription = async (input: SubscriptionInput): Promise<{ error: Error | null }> => {
    if (!user) {
      toast.error('Please sign in to add subscriptions');
      return { error: new Error('Not authenticated') };
    }

    try {
      await createSubscription(user.id, input);

      toast.success(`Added ${input.name} to your subscriptions`);
      
      // Refresh the list
      await fetchSubscriptions();
      
      return { error: null };
    } catch (error) {
      console.error('Error adding subscription:', error);
      const errorMessage = error instanceof Error ? error.message : 'Failed to add subscription';
      toast.error(errorMessage);
      return { error: error as Error };
    }
  };

  const updateSubscription = async (id: string, updates: Partial<SubscriptionInput>): Promise<{ error: Error | null }> => {
    if (!user) return { error: new Error('Not authenticated') };

    try {
      await updateSub(id, user.id, updates);
      
      toast.success('Subscription updated');
      await fetchSubscriptions();
      return { error: null };
    } catch (error) {
      console.error('Error updating subscription:', error);
      toast.error('Failed to update subscription');
      return { error: error as Error };
    }
  };

  const deleteSubscription = async (id: string): Promise<{ error: Error | null }> => {
    if (!user) return { error: new Error('Not authenticated') };

    try {
      await deleteSub(id, user.id);
      
      toast.success('Subscription removed');
      await fetchSubscriptions();
      return { error: null };
    } catch (error) {
      console.error('Error deleting subscription:', error);
      toast.error('Failed to remove subscription');
      return { error: error as Error };
    }
  };

  const markAsUsed = async (id: string): Promise<{ error: Error | null }> => {
    if (!user) return { error: new Error('Not authenticated') };

    try {
      await markSubscriptionAsUsed(id, user.id);
      
      toast.success('Marked as used');
      await fetchSubscriptions();
      return { error: null };
    } catch (error) {
      console.error('Error marking subscription as used:', error);
      return { error: error as Error };
    }
  };

  // Computed values
  const getTotalMonthly = () => {
    return subscriptions.reduce((total, sub) => {
      if (!sub.is_active) return total;
      const monthlyPrice = sub.billing_cycle === 'yearly' 
        ? sub.price / 12 
        : sub.price;
      return total + monthlyPrice;
    }, 0);
  };

  const getUpcomingPayments = (count: number) => {
    return subscriptions
      .filter((s) => s.is_active)
      .sort((a, b) => 
        new Date(a.next_billing_date).getTime() - new Date(b.next_billing_date).getTime()
      )
      .slice(0, count);
  };

  const getUnusedSubscriptions = () => {
    const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
    return subscriptions.filter((s) => 
      s.is_active && 
      s.last_used_at && 
      new Date(s.last_used_at) < thirtyDaysAgo
    );
  };

  return {
    subscriptions,
    loading,
    addSubscription,
    updateSubscription,
    deleteSubscription,
    markAsUsed,
    getTotalMonthly,
    getUpcomingPayments,
    getUnusedSubscriptions,
    refetch: fetchSubscriptions,
  };
};
