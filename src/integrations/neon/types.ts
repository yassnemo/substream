// Database types for Neon PostgreSQL

export interface Subscription {
  id: string;
  user_id: string;
  name: string;
  price: number;
  billing_cycle: string;
  category: string | null;
  icon: string | null;
  color: string | null;
  website_url: string | null;
  next_billing_date: string;
  last_used_at: string | null;
  is_active: boolean;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface Profile {
  id: string;
  user_id: string;
  email: string | null;
  display_name: string | null;
  avatar_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface Notification {
  id: string;
  user_id: string;
  subscription_id: string | null;
  title: string;
  message: string;
  type: string | null;
  is_read: boolean;
  created_at: string;
}

export interface SubscriptionInput {
  name: string;
  price: number;
  billing_cycle: 'monthly' | 'yearly';
  category?: string;
  color?: string;
  website_url?: string;
  next_billing_date?: Date;
  notes?: string;
}
