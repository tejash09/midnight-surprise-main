import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const RelationshipCounter = () => {
  const [duration, setDuration] = useState({
    years: 0,
    months: 0,
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  // TODO: Update this to your actual relationship start date
  const startDate = new Date("July 12, 2025 00:00:00");

  useEffect(() => {
    const calculateDuration = () => {
      const now = new Date();
      const diff = now.getTime() - startDate.getTime();

      const years = Math.floor(diff / (365.25 * 24 * 60 * 60 * 1000));
      const months = Math.floor(
        (diff % (365.25 * 24 * 60 * 60 * 1000)) / (30.44 * 24 * 60 * 60 * 1000)
      );
      const days = Math.floor(
        (diff % (30.44 * 24 * 60 * 60 * 1000)) / (24 * 60 * 60 * 1000)
      );
      const hours = Math.floor(
        (diff % (24 * 60 * 60 * 1000)) / (60 * 60 * 1000)
      );
      const minutes = Math.floor((diff % (60 * 60 * 1000)) / (60 * 1000));
      const seconds = Math.floor((diff % (60 * 1000)) / 1000);

      setDuration({ years, months, days, hours, minutes, seconds });
    };

    calculateDuration();
    const timer = setInterval(calculateDuration, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatNumber = (num: number) => num.toString().padStart(2, "0");

  const CounterBox = ({
    value,
    label,
    delay,
  }: {
    value: number;
    label: string;
    delay: number;
  }) => (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      className="flex flex-col items-center"
    >
      <div className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-br from-rose/20 to-gold/20 rounded-2xl blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="relative card-glass rounded-2xl p-5 md:p-6 min-w-[85px] md:min-w-[100px] overflow-hidden">
          <motion.span
            key={value}
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="text-3xl md:text-4xl lg:text-5xl font-elegant font-semibold text-gradient block text-center"
          >
            {formatNumber(value)}
          </motion.span>
          <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-rose/50 to-transparent" />
        </div>
      </div>
      <span className="mt-3 text-xs uppercase tracking-[0.2em] text-muted-foreground font-body font-light">
        {label}
      </span>
    </motion.div>
  );

  return (
    <section className="section-container min-h-screen flex items-center justify-center relative">
      {/* Ambient background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-rose/5 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-5xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-4"
        >
          <span className="text-sm tracking-[0.3em] uppercase text-muted-foreground font-body font-light">
            Together Since
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="heading-elegant text-gradient mb-6"
        >
          Our Love Story in Numbers
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="subheading mb-16 max-w-lg mx-auto"
        >
          Every second with you is a treasure I hold close to my heart
        </motion.p>

        <div className="flex flex-wrap justify-center gap-4 md:gap-6 mb-6">
          <CounterBox value={duration.years} label="Years" delay={0} />
          <CounterBox value={duration.months} label="Months" delay={0.1} />
          <CounterBox value={duration.days} label="Days" delay={0.2} />
        </div>
        <div className="flex flex-wrap justify-center gap-4 md:gap-6">
          <CounterBox value={duration.hours} label="Hours" delay={0.3} />
          <CounterBox value={duration.minutes} label="Minutes" delay={0.4} />
          <CounterBox value={duration.seconds} label="Seconds" delay={0.5} />
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16"
        >
          <motion.span
            className="text-4xl inline-block"
            animate={{
              scale: [1, 1.15, 1],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            ♥
          </motion.span>
        </motion.div>
      </div>
    </section>
  );
};

export default RelationshipCounter;
