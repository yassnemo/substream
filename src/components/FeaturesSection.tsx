import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const FeaturesSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const x1 = useTransform(scrollYProgress, [0, 1], [0, -400]);
  const x2 = useTransform(scrollYProgress, [0, 1], [-200, 200]);

  return (
    <section ref={containerRef} className="relative py-16 sm:py-24 md:py-32 overflow-hidden">
      {/* Marquee text - two layers moving opposite directions */}
      <div className="relative mb-8 sm:mb-12 md:mb-16 space-y-1 sm:space-y-2">
        <motion.div 
          style={{ x: x1 }}
          className="whitespace-nowrap text-[3rem] sm:text-[6rem] md:text-[10rem] font-bold text-muted/10 leading-none select-none pointer-events-none animate-marquee"
        >
          TRACK · SAVE · CONTROL · TRACK · SAVE · CONTROL · TRACK · SAVE · CONTROL ·
        </motion.div>
        <motion.div 
          style={{ x: x2 }}
          className="whitespace-nowrap text-[3rem] sm:text-[6rem] md:text-[10rem] font-bold text-primary/5 leading-none select-none pointer-events-none"
        >
          MANAGE · OPTIMIZE · CANCEL · MANAGE · OPTIMIZE · CANCEL · MANAGE · OPTIMIZE ·
        </motion.div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Main content - asymmetric layout */}
        <div className="grid grid-cols-12 gap-4 sm:gap-6">
          {/* Large left card */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="col-span-12 lg:col-span-7 relative"
          >
            <div className="aspect-[4/3] sm:aspect-[16/10] rounded-2xl bg-card border border-border overflow-hidden relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10">
                <span className="text-xs font-mono text-primary mb-2 block tracking-wider">01 / REMINDERS</span>
                <h3 className="text-2xl sm:text-4xl font-bold mb-2 leading-tight">
                  Know before<br />you're charged
                </h3>
                <p className="text-muted-foreground text-sm sm:text-base max-w-md">
                  Proactive alerts 3 days before any payment. Cancel or adjust before money leaves your account.
                </p>
              </div>
              {/* Decorative element */}
              <div className="absolute top-6 right-6 w-16 h-16 sm:w-24 sm:h-24 border-2 border-primary/20 rounded-full flex items-center justify-center">
                <div className="w-8 h-8 sm:w-12 sm:h-12 bg-primary rounded-full animate-pulse" />
              </div>
            </div>
          </motion.div>

          {/* Right stack */}
          <div className="col-span-12 lg:col-span-5 flex flex-col gap-4 sm:gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="flex-1 rounded-2xl bg-card border border-border p-6 sm:p-8 relative overflow-hidden group hover:border-primary/30 transition-colors"
            >
              <span className="text-xs font-mono text-secondary mb-3 block tracking-wider">02 / ANALYTICS</span>
              <h3 className="text-xl sm:text-2xl font-bold mb-2">See the full picture</h3>
              <p className="text-muted-foreground text-sm">
                Monthly, yearly, by category. Visualize where your money actually goes.
              </p>
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-secondary/10 rounded-full blur-2xl" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex-1 rounded-2xl bg-card border border-border p-6 sm:p-8 relative overflow-hidden group hover:border-primary/30 transition-colors"
            >
              <span className="text-xs font-mono text-primary mb-3 block tracking-wider">03 / DISCOVERY</span>
              <h3 className="text-xl sm:text-2xl font-bold mb-2">Find the forgotten</h3>
              <p className="text-muted-foreground text-sm">
                Unused subscriptions hiding in plain sight. Surface them. Cancel them.
              </p>
            </motion.div>
          </div>

          {/* Bottom row - 3 compact cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="col-span-4 sm:col-span-4 rounded-xl sm:rounded-2xl bg-muted/30 border border-border/50 p-4 sm:p-6 hover:bg-muted/50 transition-colors"
          >
            <div className="text-2xl sm:text-4xl font-bold text-primary mb-1 sm:mb-2">256</div>
            <div className="text-xs sm:text-sm text-muted-foreground">bit encryption</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="col-span-4 sm:col-span-4 rounded-xl sm:rounded-2xl bg-muted/30 border border-border/50 p-4 sm:p-6 hover:bg-muted/50 transition-colors"
          >
            <div className="text-2xl sm:text-4xl font-bold text-foreground mb-1 sm:mb-2">0</div>
            <div className="text-xs sm:text-sm text-muted-foreground">bank linking</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="col-span-4 sm:col-span-4 rounded-xl sm:rounded-2xl bg-muted/30 border border-border/50 p-4 sm:p-6 hover:bg-muted/50 transition-colors"
          >
            <div className="text-2xl sm:text-4xl font-bold text-secondary mb-1 sm:mb-2">&lt;2m</div>
            <div className="text-xs sm:text-sm text-muted-foreground">to get started</div>
          </motion.div>
        </div>

        {/* Pull quote */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-20 text-center"
        >
          <blockquote className="text-2xl sm:text-3xl font-medium text-muted-foreground italic max-w-3xl mx-auto">
            "Finally stopped bleeding money on subscriptions I forgot existed."
          </blockquote>
          <div className="mt-4 text-sm text-muted-foreground">
            — average user saves <span className="text-primary font-bold">$240/year</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturesSection;
