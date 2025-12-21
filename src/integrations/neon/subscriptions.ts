// SQL queries for subscriptions table

import { query } from './client';
import type { Subscription, SubscriptionInput } from './types';

// Transform raw DB row to properly typed Subscription
function transformSubscription(row: Record<string, unknown>): Subscription {
  return {
    id: String(row.id),
    user_id: String(row.user_id),
    name: String(row.name),
    price: Number(row.price), // DECIMAL comes as string from PostgreSQL
    billing_cycle: String(row.billing_cycle),
    category: row.category ? String(row.category) : null,
    icon: row.icon ? String(row.icon) : null,
    color: row.color ? String(row.color) : null,
    website_url: row.website_url ? String(row.website_url) : null,
    next_billing_date: String(row.next_billing_date),
    last_used_at: row.last_used_at ? String(row.last_used_at) : null,
    is_active: row.is_active !== false && row.is_active !== null, // Default to true
    notes: row.notes ? String(row.notes) : null,
    created_at: String(row.created_at),
    updated_at: String(row.updated_at),
  };
}

export async function getSubscriptionsByUserId(userId: string): Promise<Subscription[]> {
  const rows = await query<Record<string, unknown>>(
    `SELECT * FROM subscriptions 
     WHERE user_id = $1 
     ORDER BY next_billing_date ASC`,
    [userId]
  );
  return rows.map(transformSubscription);
}

export async function createSubscription(
  userId: string,
  input: SubscriptionInput
): Promise<Subscription> {
  const nextBillingDate = input.next_billing_date || new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
  
  const rows = await query<Record<string, unknown>>(
    `INSERT INTO subscriptions (
      user_id, name, price, billing_cycle, category, color, 
      website_url, next_billing_date, last_used_at, is_active, notes
    ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
    RETURNING *`,
    [
      userId,
      input.name,
      input.price,
      input.billing_cycle,
      input.category || 'Other',
      input.color || '#82FF54',
      input.website_url || null,
      nextBillingDate.toISOString().split('T')[0],
      new Date().toISOString(),
      true,
      input.notes || null,
    ]
  );
  
  return transformSubscription(rows[0]);
}

export async function updateSubscription(
  id: string,
  userId: string,
  updates: Partial<SubscriptionInput>
): Promise<Subscription | null> {
  const setClauses: string[] = [];
  const values: unknown[] = [];
  let paramIndex = 1;

  if (updates.name !== undefined) {
    setClauses.push(`name = $${paramIndex++}`);
    values.push(updates.name);
  }
  if (updates.price !== undefined) {
    setClauses.push(`price = $${paramIndex++}`);
    values.push(updates.price);
  }
  if (updates.billing_cycle !== undefined) {
    setClauses.push(`billing_cycle = $${paramIndex++}`);
    values.push(updates.billing_cycle);
  }
  if (updates.category !== undefined) {
    setClauses.push(`category = $${paramIndex++}`);
    values.push(updates.category);
  }
  if (updates.color !== undefined) {
    setClauses.push(`color = $${paramIndex++}`);
    values.push(updates.color);
  }
  if (updates.website_url !== undefined) {
    setClauses.push(`website_url = $${paramIndex++}`);
    values.push(updates.website_url);
  }
  if (updates.next_billing_date !== undefined) {
    setClauses.push(`next_billing_date = $${paramIndex++}`);
    values.push(updates.next_billing_date.toISOString().split('T')[0]);
  }
  if (updates.notes !== undefined) {
    setClauses.push(`notes = $${paramIndex++}`);
    values.push(updates.notes);
  }

  if (setClauses.length === 0) return null;

  setClauses.push(`updated_at = NOW()`);
  values.push(id, userId);

  const rows = await query<Record<string, unknown>>(
    `UPDATE subscriptions 
     SET ${setClauses.join(', ')}
     WHERE id = $${paramIndex++} AND user_id = $${paramIndex}
     RETURNING *`,
    values
  );

  return rows[0] ? transformSubscription(rows[0]) : null;
}

export async function deleteSubscription(id: string, userId: string): Promise<boolean> {
  const result = await query<{ id: string }>(
    `DELETE FROM subscriptions 
     WHERE id = $1 AND user_id = $2
     RETURNING id`,
    [id, userId]
  );
  
  return result.length > 0;
}

export async function markSubscriptionAsUsed(id: string, userId: string): Promise<boolean> {
  const result = await query<{ id: string }>(
    `UPDATE subscriptions 
     SET last_used_at = NOW(), updated_at = NOW()
     WHERE id = $1 AND user_id = $2
     RETURNING id`,
    [id, userId]
  );
  
  return result.length > 0;
}
