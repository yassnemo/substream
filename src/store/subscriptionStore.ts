import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Subscription {
  id: string;
  name: string;
  price: number;
  billingCycle: 'monthly' | 'yearly';
  nextBillingDate: Date;
  category: string;
  logo?: string;
  color?: string;
  isActive: boolean;
  lastUsed?: Date;
}

interface SubscriptionState {
  subscriptions: Subscription[];
  isOnboarding: boolean;
  onboardingStep: number;
  addSubscription: (sub: Omit<Subscription, 'id'>) => void;
  removeSubscription: (id: string) => void;
  updateSubscription: (id: string, updates: Partial<Subscription>) => void;
  setOnboarding: (value: boolean) => void;
  setOnboardingStep: (step: number) => void;
  getTotalMonthly: () => number;
  getUpcomingPayments: (count: number) => Subscription[];
  getUnusedSubscriptions: () => Subscription[];
}

// Sample subscriptions for demo
const sampleSubscriptions: Subscription[] = [
  {
    id: '1',
    name: 'Netflix',
    price: 15.99,
    billingCycle: 'monthly',
    nextBillingDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
    category: 'Entertainment',
    color: '#E50914',
    isActive: true,
    lastUsed: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
  },
  {
    id: '2',
    name: 'Spotify',
    price: 9.99,
    billingCycle: 'monthly',
    nextBillingDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    category: 'Music',
    color: '#1DB954',
    isActive: true,
    lastUsed: new Date(),
  },
  {
    id: '3',
    name: 'Adobe Creative Cloud',
    price: 54.99,
    billingCycle: 'monthly',
    nextBillingDate: new Date(Date.now() + 12 * 24 * 60 * 60 * 1000),
    category: 'Productivity',
    color: '#FF0000',
    isActive: true,
    lastUsed: new Date(Date.now() - 45 * 24 * 60 * 60 * 1000),
  },
  {
    id: '4',
    name: 'ChatGPT Plus',
    price: 20.00,
    billingCycle: 'monthly',
    nextBillingDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
    category: 'AI Tools',
    color: '#10A37F',
    isActive: true,
    lastUsed: new Date(),
  },
  {
    id: '5',
    name: 'Gym Membership',
    price: 49.99,
    billingCycle: 'monthly',
    nextBillingDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000),
    category: 'Health',
    color: '#FF6B35',
    isActive: true,
    lastUsed: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000),
  },
  {
    id: '6',
    name: 'iCloud+',
    price: 2.99,
    billingCycle: 'monthly',
    nextBillingDate: new Date(Date.now() + 20 * 24 * 60 * 60 * 1000),
    category: 'Storage',
    color: '#007AFF',
    isActive: true,
    lastUsed: new Date(),
  },
];

export const useSubscriptionStore = create<SubscriptionState>()(
  persist(
    (set, get) => ({
      subscriptions: sampleSubscriptions,
      isOnboarding: false,
      onboardingStep: 0,

      addSubscription: (sub) => {
        const newSub: Subscription = {
          ...sub,
          id: crypto.randomUUID(),
        };
        set((state) => ({
          subscriptions: [...state.subscriptions, newSub],
        }));
      },

      removeSubscription: (id) => {
        set((state) => ({
          subscriptions: state.subscriptions.filter((s) => s.id !== id),
        }));
      },

      updateSubscription: (id, updates) => {
        set((state) => ({
          subscriptions: state.subscriptions.map((s) =>
            s.id === id ? { ...s, ...updates } : s
          ),
        }));
      },

      setOnboarding: (value) => set({ isOnboarding: value }),
      setOnboardingStep: (step) => set({ onboardingStep: step }),

      getTotalMonthly: () => {
        const subs = get().subscriptions;
        return subs.reduce((total, sub) => {
          if (!sub.isActive) return total;
          const monthlyPrice = sub.billingCycle === 'yearly' 
            ? sub.price / 12 
            : sub.price;
          return total + monthlyPrice;
        }, 0);
      },

      getUpcomingPayments: (count) => {
        const subs = get().subscriptions;
        return [...subs]
          .filter((s) => s.isActive)
          .sort((a, b) => 
            new Date(a.nextBillingDate).getTime() - new Date(b.nextBillingDate).getTime()
          )
          .slice(0, count);
      },

      getUnusedSubscriptions: () => {
        const subs = get().subscriptions;
        const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
        return subs.filter((s) => 
          s.isActive && 
          s.lastUsed && 
          new Date(s.lastUsed) < thirtyDaysAgo
        );
      },
    }),
    {
      name: 'substream-storage',
    }
  )
);
