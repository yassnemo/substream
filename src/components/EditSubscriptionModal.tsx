import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, Calendar, DollarSign, Tag, Check } from 'lucide-react';
import { Subscription } from '@/hooks/useSubscriptions';
import { format } from 'date-fns';

interface EditSubscriptionModalProps {
  subscription: Subscription | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (id: string, updates: Partial<{
    name: string;
    price: number;
    billing_cycle: 'monthly' | 'yearly';
    category: string;
    color: string;
    next_billing_date: Date;
    notes: string;
  }>) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

const categories = [
  'Entertainment',
  'Music',
  'Productivity',
  'AI Tools',
  'Health',
  'Storage',
  'Gaming',
  'Education',
  'Other',
];

const colors = [
  '#E50914', '#1DB954', '#FF0000', '#113CCF', '#FC3C44', 
  '#5822B4', '#10A37F', '#007AFF', '#FF6B35', '#82FF54',
  '#FF69B4', '#00CED1', '#FFD700', '#9932CC',
];

const EditSubscriptionModal = ({ 
  subscription, 
  isOpen, 
  onClose, 
  onSave, 
  onDelete 
}: EditSubscriptionModalProps) => {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');
  const [category, setCategory] = useState('Other');
  const [color, setColor] = useState('#82FF54');
  const [nextBillingDate, setNextBillingDate] = useState('');
  const [notes, setNotes] = useState('');
  const [saving, setSaving] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  useEffect(() => {
    if (subscription) {
      setName(subscription.name);
      setPrice(subscription.price.toString());
      setBillingCycle(subscription.billing_cycle as 'monthly' | 'yearly');
      setCategory(subscription.category || 'Other');
      setColor(subscription.color || '#82FF54');
      setNextBillingDate(subscription.next_billing_date);
      setNotes(subscription.notes || '');
    }
  }, [subscription]);

  const handleSave = async () => {
    if (!subscription) return;
    
    setSaving(true);
    await onSave(subscription.id, {
      name,
      price: parseFloat(price),
      billing_cycle: billingCycle,
      category,
      color,
      next_billing_date: new Date(nextBillingDate),
      notes,
    });
    setSaving(false);
    onClose();
  };

  const handleDelete = async () => {
    if (!subscription) return;
    await onDelete(subscription.id);
    setShowDeleteConfirm(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && subscription && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-background/90 backdrop-blur-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            className="relative z-10 w-full max-w-lg bento-card max-h-[90vh] overflow-y-auto"
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-foreground">Edit Subscription</h2>
              <motion.button
                onClick={onClose}
                className="p-2 rounded-xl hover:bg-muted/50 text-muted-foreground"
                whileTap={{ scale: 0.9 }}
              >
                <X size={20} />
              </motion.button>
            </div>

            {/* Form */}
            <div className="space-y-5">
              {/* Name */}
              <div>
                <label className="block text-sm text-muted-foreground mb-2">
                  Service Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-muted/30 border border-border rounded-xl py-3 px-4 text-foreground focus:outline-none focus:border-primary transition-colors"
                />
              </div>

              {/* Price & Cycle */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-muted-foreground mb-2">
                    <DollarSign className="inline-block mr-1" size={14} />
                    Price
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full bg-muted/30 border border-border rounded-xl py-3 px-4 text-foreground font-mono focus:outline-none focus:border-primary transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm text-muted-foreground mb-2">
                    Billing Cycle
                  </label>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setBillingCycle('monthly')}
                      className={`flex-1 py-3 rounded-xl border transition-all text-sm font-medium ${
                        billingCycle === 'monthly'
                          ? 'bg-primary text-primary-foreground border-primary'
                          : 'bg-muted/30 border-border text-foreground hover:border-primary/50'
                      }`}
                    >
                      Monthly
                    </button>
                    <button
                      type="button"
                      onClick={() => setBillingCycle('yearly')}
                      className={`flex-1 py-3 rounded-xl border transition-all text-sm font-medium ${
                        billingCycle === 'yearly'
                          ? 'bg-primary text-primary-foreground border-primary'
                          : 'bg-muted/30 border-border text-foreground hover:border-primary/50'
                      }`}
                    >
                      Yearly
                    </button>
                  </div>
                </div>
              </div>

              {/* Category */}
              <div>
                <label className="block text-sm text-muted-foreground mb-2">
                  <Tag className="inline-block mr-1" size={14} />
                  Category
                </label>
                <div className="flex flex-wrap gap-2">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategory(cat)}
                      className={`px-3 py-1.5 rounded-full border text-sm transition-all ${
                        category === cat
                          ? 'bg-primary text-primary-foreground border-primary'
                          : 'bg-muted/30 border-border text-foreground hover:border-primary/50'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color */}
              <div>
                <label className="block text-sm text-muted-foreground mb-2">
                  Color
                </label>
                <div className="flex flex-wrap gap-2">
                  {colors.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setColor(c)}
                      className={`w-8 h-8 rounded-full transition-all ${
                        color === c ? 'ring-2 ring-foreground ring-offset-2 ring-offset-background' : ''
                      }`}
                      style={{ backgroundColor: c }}
                    >
                      {color === c && (
                        <Check size={16} className="text-white mx-auto" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Next Billing Date */}
              <div>
                <label className="block text-sm text-muted-foreground mb-2">
                  <Calendar className="inline-block mr-1" size={14} />
                  Next Billing Date
                </label>
                <input
                  type="date"
                  value={nextBillingDate}
                  onChange={(e) => setNextBillingDate(e.target.value)}
                  className="w-full bg-muted/30 border border-border rounded-xl py-3 px-4 text-foreground focus:outline-none focus:border-primary transition-colors"
                />
              </div>

              {/* Notes */}
              <div>
                <label className="block text-sm text-muted-foreground mb-2">
                  Notes (optional)
                </label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={2}
                  placeholder="Any notes about this subscription..."
                  className="w-full bg-muted/30 border border-border rounded-xl py-3 px-4 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary transition-colors resize-none"
                />
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-border">
              {!showDeleteConfirm ? (
                <motion.button
                  onClick={() => setShowDeleteConfirm(true)}
                  className="flex items-center gap-2 text-destructive hover:underline text-sm"
                  whileTap={{ scale: 0.95 }}
                >
                  <Trash2 size={16} />
                  Delete
                </motion.button>
              ) : (
                <div className="flex items-center gap-2">
                  <span className="text-sm text-destructive">Sure?</span>
                  <button
                    onClick={handleDelete}
                    className="px-3 py-1 bg-destructive text-destructive-foreground rounded-lg text-sm font-medium"
                  >
                    Yes, delete
                  </button>
                  <button
                    onClick={() => setShowDeleteConfirm(false)}
                    className="px-3 py-1 text-muted-foreground hover:text-foreground text-sm"
                  >
                    Cancel
                  </button>
                </div>
              )}

              <div className="flex gap-3">
                <button
                  onClick={onClose}
                  className="px-4 py-2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  Cancel
                </button>
                <motion.button
                  onClick={handleSave}
                  disabled={saving}
                  className="px-6 py-2 bg-primary text-primary-foreground rounded-xl font-medium flex items-center gap-2 disabled:opacity-50"
                  whileHover={{ scale: saving ? 1 : 1.02 }}
                  whileTap={{ scale: saving ? 1 : 0.98 }}
                >
                  {saving ? (
                    <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                  ) : (
                    <>Save Changes</>
                  )}
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default EditSubscriptionModal;
