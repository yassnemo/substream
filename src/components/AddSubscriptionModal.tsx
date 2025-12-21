import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Check, X, Sparkles } from 'lucide-react';
import { useSubscriptions, SubscriptionInput } from '@/hooks/useSubscriptions';
import { useNotifications } from '@/hooks/useNotifications';

interface AddSubscriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onComplete: () => void;
}

type Step = 'name' | 'website' | 'price' | 'cycle' | 'confirm';

const popularServices = [
  { name: 'Netflix', price: 15.99, color: '#E50914', url: 'https://netflix.com' },
  { name: 'Spotify', price: 9.99, color: '#1DB954', url: 'https://spotify.com' },
  { name: 'YouTube Premium', price: 13.99, color: '#FF0000', url: 'https://youtube.com' },
  { name: 'Disney+', price: 7.99, color: '#113CCF', url: 'https://disneyplus.com' },
  { name: 'Apple Music', price: 10.99, color: '#FC3C44', url: 'https://music.apple.com' },
  { name: 'HBO Max', price: 15.99, color: '#5822B4', url: 'https://max.com' },
  { name: 'ChatGPT Plus', price: 20.00, color: '#10A37F', url: 'https://chat.openai.com' },
  { name: 'iCloud+', price: 2.99, color: '#007AFF', url: 'https://icloud.com' },
];

const AddSubscriptionModal = ({ isOpen, onClose, onComplete }: AddSubscriptionModalProps) => {
  const [step, setStep] = useState<Step>('name');
  const [serviceName, setServiceName] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [price, setPrice] = useState('');
  const [cycle, setCycle] = useState<'monthly' | 'yearly'>('monthly');
  const [color, setColor] = useState('#82FF54');
  const [showSuggestions, setShowSuggestions] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  
  const { addSubscription } = useSubscriptions();
  const { addNotification } = useNotifications();

  const questions: Record<Step, string> = {
    name: "What subscription do you want to add?",
    website: `What's the website for ${serviceName}?`,
    price: `Got it, ${serviceName}! How much does it cost?`,
    cycle: "Is that monthly or yearly?",
    confirm: `Perfect! Adding ${serviceName} at $${price}/${cycle === 'monthly' ? 'mo' : 'yr'}`,
  };

  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 500);
    }
  }, [isOpen, step]);

  useEffect(() => {
    if (!isOpen) {
      // Reset form when closed
      setTimeout(() => {
        setStep('name');
        setServiceName('');
        setWebsiteUrl('');
        setPrice('');
        setCycle('monthly');
        setColor('#82FF54');
        setShowSuggestions(true);
        setIsSubmitting(false);
      }, 300);
    }
  }, [isOpen]);

  const getCategory = (name: string) => {
    const categoryMap: Record<string, string> = {
      'Netflix': 'Entertainment',
      'Spotify': 'Music',
      'YouTube Premium': 'Entertainment',
      'Disney+': 'Entertainment',
      'Apple Music': 'Music',
      'HBO Max': 'Entertainment',
      'ChatGPT Plus': 'AI Tools',
      'iCloud+': 'Storage',
    };
    return categoryMap[name] || 'Other';
  };

  const handleSelectSuggestion = (service: typeof popularServices[0]) => {
    setServiceName(service.name);
    setWebsiteUrl(service.url);
    setPrice(service.price.toString());
    setColor(service.color);
    setShowSuggestions(false);
    setStep('cycle');
  };

  const handleNameSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (serviceName.trim()) {
      setShowSuggestions(false);
      setStep('website');
    }
  };

  const handleWebsiteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('price');
  };

  const handlePriceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (price && parseFloat(price) > 0) {
      setStep('cycle');
    }
  };

  const handleCycleSelect = async (selectedCycle: 'monthly' | 'yearly') => {
    if (isSubmitting) return;
    
    setCycle(selectedCycle);
    setIsSubmitting(true);
    setStep('confirm');

    const matchedService = popularServices.find(
      s => s.name.toLowerCase() === serviceName.toLowerCase()
    );

    const input: SubscriptionInput = {
      name: serviceName,
      price: parseFloat(price),
      billing_cycle: selectedCycle,
      category: getCategory(serviceName),
      color: matchedService?.color || color,
      website_url: websiteUrl || matchedService?.url,
    };

    try {
      const { error } = await addSubscription(input);

      if (!error) {
        // Add notification
        await addNotification(
          'Subscription Added!',
          `${serviceName} has been added to your tracker.`,
          'success'
        );
        
        // Wait a moment for the success animation
        setTimeout(() => {
          onComplete();
        }, 1500);
      } else {
        // Go back to cycle selection on error
        setStep('cycle');
        setIsSubmitting(false);
      }
    } catch (err) {
      console.error('Failed to add subscription:', err);
      setStep('cycle');
      setIsSubmitting(false);
    }
  };

  const handleBack = () => {
    if (step === 'website') {
      setStep('name');
      setShowSuggestions(true);
    } else if (step === 'price') {
      setStep('website');
    } else if (step === 'cycle') {
      setStep('price');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-background/95 backdrop-blur-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={!isSubmitting ? onClose : undefined}
          />

          {/* Content */}
          <motion.div
            className="relative z-10 w-full max-w-2xl mx-4 sm:mx-6"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 50, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          >
            {/* Close button */}
            {!isSubmitting && (
              <button
                onClick={onClose}
                className="absolute -top-12 right-0 p-2 text-muted-foreground hover:text-foreground transition-colors"
              >
                <X size={24} />
              </button>
            )}

            {/* Progress indicator */}
            <div className="flex gap-2 mb-8 justify-center">
              {(['name', 'website', 'price', 'cycle', 'confirm'] as Step[]).map((s, i) => (
                <motion.div
                  key={s}
                  className={`h-1.5 rounded-full ${
                    i <= ['name', 'website', 'price', 'cycle', 'confirm'].indexOf(step)
                      ? 'bg-primary'
                      : 'bg-muted'
                  }`}
                  initial={{ width: 0 }}
                  animate={{ width: 40 }}
                  transition={{ delay: i * 0.1 }}
                />
              ))}
            </div>

            {/* Question */}
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="text-center"
              >
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-8 text-foreground">
                  {questions[step]}
                </h2>

                {/* Name input */}
                {step === 'name' && (
                  <form onSubmit={handleNameSubmit} className="space-y-6">
                    <div className="relative">
                      <input
                        ref={inputRef}
                        type="text"
                        value={serviceName}
                        onChange={(e) => setServiceName(e.target.value)}
                        placeholder="Type a service name..."
                        className="w-full bg-transparent border-b-2 border-muted focus:border-primary text-2xl sm:text-3xl md:text-4xl text-center font-mono py-4 outline-none transition-colors placeholder:text-muted-foreground/50"
                      />
                      <Sparkles className="absolute right-0 top-1/2 -translate-y-1/2 text-primary/50" size={24} />
                    </div>
                    
                    {showSuggestions && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="pt-6"
                      >
                        <p className="text-muted-foreground mb-4 text-sm uppercase tracking-wider">
                          Popular services
                        </p>
                        <div className="flex flex-wrap justify-center gap-3">
                          {popularServices.map((service) => (
                            <motion.button
                              key={service.name}
                              type="button"
                              onClick={() => handleSelectSuggestion(service)}
                              className="px-4 py-2 rounded-full border border-border hover:border-primary bg-card hover:bg-muted/50 transition-all text-sm font-medium group"
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                            >
                              <span 
                                className="inline-block w-2 h-2 rounded-full mr-2"
                                style={{ backgroundColor: service.color }}
                              />
                              {service.name}
                            </motion.button>
                          ))}
                        </div>
                      </motion.div>
                    )}

                    {serviceName && (
                      <motion.button
                        type="submit"
                        className="mt-8 px-8 py-4 bg-primary text-primary-foreground rounded-2xl font-semibold flex items-center gap-2 mx-auto shadow-lg"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        style={{ boxShadow: '0 0 30px hsl(82 100% 55% / 0.3)' }}
                      >
                        Continue <ArrowRight size={18} />
                      </motion.button>
                    )}
                  </form>
                )}

                {/* Website URL input */}
                {step === 'website' && (
                  <form onSubmit={handleWebsiteSubmit} className="space-y-6">
                    <div className="relative">
                      <input
                        ref={inputRef}
                        type="text"
                        value={websiteUrl}
                        onChange={(e) => setWebsiteUrl(e.target.value)}
                        placeholder="https://example.com"
                        className="w-full bg-transparent border-b-2 border-muted focus:border-primary text-xl sm:text-2xl text-center font-mono py-4 outline-none transition-colors placeholder:text-muted-foreground/50"
                      />
                    </div>
                    
                    <p className="text-sm text-muted-foreground">
                      We'll use this to fetch the logo automatically
                    </p>

                    <div className="flex justify-center gap-4 mt-8">
                      <button
                        type="button"
                        onClick={handleBack}
                        className="px-6 py-3 text-muted-foreground hover:text-foreground transition-colors"
                      >
                        Back
                      </button>
                      <motion.button
                        type="submit"
                        className="px-8 py-4 bg-primary text-primary-foreground rounded-2xl font-semibold flex items-center gap-2 shadow-lg"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        style={{ boxShadow: '0 0 30px hsl(82 100% 55% / 0.3)' }}
                      >
                        {websiteUrl ? 'Continue' : 'Skip'} <ArrowRight size={18} />
                      </motion.button>
                    </div>
                  </form>
                )}

                {/* Price input */}
                {step === 'price' && (
                  <form onSubmit={handlePriceSubmit} className="space-y-6">
                    <div className="flex items-center justify-center gap-2">
                      <span className="text-4xl sm:text-5xl md:text-6xl font-mono text-muted-foreground">$</span>
                      <input
                        ref={inputRef}
                        type="number"
                        step="0.01"
                        min="0"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        placeholder="0.00"
                        className="w-40 sm:w-48 bg-transparent border-b-2 border-muted focus:border-primary text-4xl sm:text-5xl md:text-6xl text-center font-mono py-4 outline-none transition-colors placeholder:text-muted-foreground/50"
                      />
                    </div>

                    <div className="flex justify-center gap-4 mt-8">
                      <button
                        type="button"
                        onClick={handleBack}
                        className="px-6 py-3 text-muted-foreground hover:text-foreground transition-colors"
                      >
                        Back
                      </button>
                      {price && (
                        <motion.button
                          type="submit"
                          className="px-8 py-4 bg-primary text-primary-foreground rounded-2xl font-semibold flex items-center gap-2 shadow-lg"
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          style={{ boxShadow: '0 0 30px hsl(82 100% 55% / 0.3)' }}
                        >
                          Continue <ArrowRight size={18} />
                        </motion.button>
                      )}
                    </div>
                  </form>
                )}

                {/* Cycle selection */}
                {step === 'cycle' && (
                  <div className="space-y-6">
                    <div className="flex justify-center gap-4">
                      <motion.button
                        onClick={() => handleCycleSelect('monthly')}
                        disabled={isSubmitting}
                        className="px-10 py-5 rounded-2xl border-2 border-border hover:border-primary bg-card hover:bg-muted/50 transition-all text-lg font-semibold disabled:opacity-50"
                        whileHover={{ scale: isSubmitting ? 1 : 1.05 }}
                        whileTap={{ scale: isSubmitting ? 1 : 0.95 }}
                      >
                        Monthly
                      </motion.button>
                      <motion.button
                        onClick={() => handleCycleSelect('yearly')}
                        disabled={isSubmitting}
                        className="px-10 py-5 rounded-2xl border-2 border-border hover:border-primary bg-card hover:bg-muted/50 transition-all text-lg font-semibold disabled:opacity-50"
                        whileHover={{ scale: isSubmitting ? 1 : 1.05 }}
                        whileTap={{ scale: isSubmitting ? 1 : 0.95 }}
                      >
                        Yearly
                      </motion.button>
                    </div>

                    <button
                      type="button"
                      onClick={handleBack}
                      disabled={isSubmitting}
                      className="px-6 py-3 text-muted-foreground hover:text-foreground transition-colors disabled:opacity-50"
                    >
                      Back
                    </button>
                  </div>
                )}

                {/* Confirmation */}
                {step === 'confirm' && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', damping: 15 }}
                    className="flex flex-col items-center"
                  >
                    <motion.div
                      className="w-24 h-24 rounded-full bg-primary flex items-center justify-center mb-6 shadow-lg"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.2, type: 'spring' }}
                      style={{ boxShadow: '0 0 60px hsl(82 100% 55% / 0.5)' }}
                    >
                      <Check size={48} className="text-primary-foreground" />
                    </motion.div>
                    <motion.p 
                      className="text-xl text-foreground font-medium"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 }}
                    >
                      Added to your subscriptions!
                    </motion.p>
                    <motion.p 
                      className="text-muted-foreground mt-2"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.6 }}
                    >
                      We'll remind you before payments
                    </motion.p>
                  </motion.div>
                )}
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AddSubscriptionModal;
