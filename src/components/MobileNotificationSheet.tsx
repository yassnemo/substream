import { motion, AnimatePresence } from 'framer-motion';
import { Bell, X, CheckCheck, Trash2, AlertCircle, Info, CheckCircle } from 'lucide-react';
import { useNotifications, Notification } from '@/hooks/useNotifications';
import { formatDistanceToNow } from 'date-fns';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';

interface MobileNotificationSheetProps {
  isOpen: boolean;
  onClose: () => void;
}

const MobileNotificationSheet = ({ isOpen, onClose }: MobileNotificationSheetProps) => {
  const { 
    notifications, 
    unreadCount, 
    markAsRead, 
    markAllAsRead, 
    deleteNotification, 
    clearAll 
  } = useNotifications();

  const getIcon = (type: string) => {
    switch (type) {
      case 'warning':
        return <AlertCircle className="text-yellow-500" size={18} />;
      case 'success':
        return <CheckCircle className="text-primary" size={18} />;
      case 'error':
        return <AlertCircle className="text-destructive" size={18} />;
      default:
        return <Info className="text-secondary" size={18} />;
    }
  };

  const handleNotificationClick = (notification: Notification) => {
    if (!notification.is_read) {
      markAsRead(notification.id);
    }
  };

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent side="bottom" className="h-[85vh] rounded-t-3xl pb-safe">
        <SheetHeader className="pb-4 border-b border-border">
          <div className="flex items-center justify-between">
            <SheetTitle className="flex items-center gap-2">
              <Bell size={20} />
              Notifications
              {unreadCount > 0 && (
                <span className="px-2 py-0.5 text-xs font-bold bg-primary text-primary-foreground rounded-full">
                  {unreadCount}
                </span>
              )}
            </SheetTitle>
            <div className="flex items-center gap-2">
              {unreadCount > 0 && (
                <button
                  onClick={markAllAsRead}
                  className="p-2 rounded-lg hover:bg-muted/50 text-muted-foreground"
                >
                  <CheckCheck size={18} />
                </button>
              )}
              {notifications.length > 0 && (
                <button
                  onClick={clearAll}
                  className="p-2 rounded-lg hover:bg-muted/50 text-muted-foreground"
                >
                  <Trash2 size={18} />
                </button>
              )}
            </div>
          </div>
        </SheetHeader>

        <div className="overflow-y-auto h-full py-4">
          {notifications.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16">
              <Bell className="text-muted-foreground mb-4" size={48} />
              <p className="text-muted-foreground text-center">No notifications yet</p>
              <p className="text-muted-foreground/60 text-sm text-center mt-1">
                We'll notify you when something important happens
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {notifications.map((notification, index) => (
                <motion.div
                  key={notification.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => handleNotificationClick(notification)}
                  className={`p-4 rounded-xl transition-all ${
                    notification.is_read 
                      ? 'bg-muted/20' 
                      : 'bg-primary/10 border border-primary/20'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 shrink-0">
                      {getIcon(notification.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-foreground">
                        {notification.title}
                      </p>
                      <p className="text-muted-foreground text-sm mt-1">
                        {notification.message}
                      </p>
                      <p className="text-muted-foreground/60 text-xs mt-2">
                        {formatDistanceToNow(new Date(notification.created_at), { addSuffix: true })}
                      </p>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteNotification(notification.id);
                      }}
                      className="p-1.5 rounded-lg hover:bg-muted/50 text-muted-foreground shrink-0"
                    >
                      <X size={16} />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default MobileNotificationSheet;
