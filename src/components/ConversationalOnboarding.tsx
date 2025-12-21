import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSubscriptionStore } from '@/store/subscriptionStore';
import { ArrowRight, Check, X } from 'lucide-react';

interface ConversationalOnboardingProps {
  isOpen: boolean;
  onClose: () => void;
  onComplete: () => void;
}

type Step = 'name' | 'price' | 'cycle' | 'confirm';

const popularServices = [
  { name: 'Netflix', price: 15.99, color: '#E50914' },
  { name: 'Spotify', price: 9.99, color: '#1DB954' },
  { name: 'YouTube Premium', price: 13.99, color: '#FF0000' },
  { name: 'Disney+', price: 7.99, color: '#113CCF' },
  { name: 'Apple Music', price: 10.99, color: '#FC3C44' },
  { name: 'HBO Max', price: 15.99, color: '#5822B4' },
];

const ConversationalOnboarding = ({ isOpen, onClose, onComplete }: ConversationalOnboardingProps) => {
  const [step, setStep] = useState<Step>('name');
  const [serviceName, setServiceName] = useState('');
  const [price, setPrice] = useState('');
  const [cycle, setCycle] = useState<'monthly' | 'yearly'>('monthly');
  const [showSuggestions, setShowSuggestions] = useState(true);
  const inputRef = useRef<HTMLInputElement>(null);
  const addSubscription = useSubscriptionStore((state) => state.addSubscription);

  const questions: Record<Step, string> = {
    name: "What subscription do you want to add?",
    price: `Got it, ${serviceName}! How much does it cost?`,
    cycle: "Is that monthly or yearly?",
    confirm: `Perfect! Adding ${serviceName} at $${price}/${cycle === 'monthly' ? 'mo' : 'yr'}`,
  };

  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 500);
    }
  }, [isOpen, step]);

  const handleSelectSuggestion = (service: typeof popularServices[0]) => {
    setServiceName(service.name);
    setPrice(service.price.toString());
    setShowSuggestions(false);
    setStep('cycle');
  };

  const handleNameSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (serviceName.trim()) {
      setShowSuggestions(false);
      setStep('price');
    }
  };

  const handlePriceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (price && parseFloat(price) > 0) {
      setStep('cycle');
    }
  };

  const handleCycleSelect = (selectedCycle: 'monthly' | 'yearly') => {
    setCycle(selectedCycle);
    setStep('confirm');
    
    // Add the subscription after a brief delay
    setTimeout(() => {
      const matchedService = popularServices.find(
        s => s.name.toLowerCase() === serviceName.toLowerCase()
      );
      
      addSubscription({
        name: serviceName,
        price: parseFloat(price),
        billingCycle: selectedCycle,
        nextBillingDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        category: 'Other',
        color: matchedService?.color || '#82FF54',
        isActive: true,
        lastUsed: new Date(),
      });

      setTimeout(() => {
        onComplete();
        // Reset form
        setStep('name');
        setServiceName('');
        setPrice('');
        setCycle('monthly');
        setShowSuggestions(true);
      }, 1500);
    }, 500);
  };

  const handleBack = () => {
    if (step === 'price') {
      setStep('name');
      setShowSuggestions(true);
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
            onClick={onClose}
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
            <button
              onClick={onClose}
              className="absolute -top-12 right-0 p-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <X size={24} />
            </button>

            {/* Progress indicator */}
            <div className="flex gap-2 mb-8 justify-center">
              {(['name', 'price', 'cycle', 'confirm'] as Step[]).map((s, i) => (
                <motion.div
                  key={s}
                  className={`h-1 rounded-full ${
                    i <= ['name', 'price', 'cycle', 'confirm'].indexOf(step)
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
                    <input
                      ref={inputRef}
                      type="text"
                      value={serviceName}
                      onChange={(e) => setServiceName(e.target.value)}
                      placeholder="Type a service name..."
                      className="w-full bg-transparent border-b-2 border-muted focus:border-primary text-2xl sm:text-3xl md:text-4xl text-center font-mono py-4 outline-none transition-colors placeholder:text-muted-foreground/50"
                    />
                    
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
                              className="px-4 py-2 rounded-full border border-border hover:border-primary bg-card hover:bg-card-hover transition-all text-sm font-medium"
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              style={{
                                borderColor: `${service.color}40`,
                              }}
                            >
                              {service.name}
                            </motion.button>
                          ))}
                        </div>
                      </motion.div>
                    )}

                    {serviceName && (
                      <motion.button
                        type="submit"
                        className="mt-8 px-8 py-3 bg-primary text-primary-foreground rounded-full font-semibold flex items-center gap-2 mx-auto"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        Continue <ArrowRight size={18} />
                      </motion.button>
                    )}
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
                          className="px-8 py-3 bg-primary text-primary-foreground rounded-full font-semibold flex items-center gap-2"
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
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
                        className="px-8 py-4 rounded-2xl border-2 border-border hover:border-primary bg-card hover:bg-card-hover transition-all text-lg font-semibold"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        Monthly
                      </motion.button>
                      <motion.button
                        onClick={() => handleCycleSelect('yearly')}
                        className="px-8 py-4 rounded-2xl border-2 border-border hover:border-primary bg-card hover:bg-card-hover transition-all text-lg font-semibold"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        Yearly
                      </motion.button>
                    </div>

                    <button
                      type="button"
                      onClick={handleBack}
                      className="px-6 py-3 text-muted-foreground hover:text-foreground transition-colors"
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
                      className="w-20 h-20 rounded-full bg-primary flex items-center justify-center mb-6"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.2, type: 'spring' }}
                    >
                      <Check size={40} className="text-primary-foreground" />
                    </motion.div>
                    <p className="text-muted-foreground">Added to your subscriptions!</p>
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

export default ConversationalOnboarding;
