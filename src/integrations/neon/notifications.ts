// SQL queries for notifications table

import { query } from './client';
import type { Notification } from './types';

export async function getNotificationsByUserId(userId: string): Promise<Notification[]> {
  return query<Notification>(
    `SELECT * FROM notifications 
     WHERE user_id = $1 
     ORDER BY created_at DESC
     LIMIT 50`,
    [userId]
  );
}

export async function createNotification(
  userId: string,
  title: string,
  message: string,
  type: string = 'info',
  subscriptionId?: string
): Promise<Notification> {
  const result = await query<Notification>(
    `INSERT INTO notifications (user_id, title, message, type, subscription_id, is_read)
     VALUES ($1, $2, $3, $4, $5, false)
     RETURNING *`,
    [userId, title, message, type, subscriptionId || null]
  );
  
  return result[0];
}

export async function markNotificationAsRead(id: string, userId: string): Promise<boolean> {
  const result = await query<{ id: string }>(
    `UPDATE notifications 
     SET is_read = true
     WHERE id = $1 AND user_id = $2
     RETURNING id`,
    [id, userId]
  );
  
  return result.length > 0;
}

export async function markAllNotificationsAsRead(userId: string): Promise<number> {
  const result = await query<{ id: string }>(
    `UPDATE notifications 
     SET is_read = true
     WHERE user_id = $1 AND is_read = false
     RETURNING id`,
    [userId]
  );
  
  return result.length;
}

export async function deleteNotification(id: string, userId: string): Promise<boolean> {
  const result = await query<{ id: string }>(
    `DELETE FROM notifications 
     WHERE id = $1 AND user_id = $2
     RETURNING id`,
    [id, userId]
  );
  
  return result.length > 0;
}

export async function clearAllNotifications(userId: string): Promise<number> {
  const result = await query<{ id: string }>(
    `DELETE FROM notifications 
     WHERE user_id = $1
     RETURNING id`,
    [userId]
  );
  
  return result.length;
}
