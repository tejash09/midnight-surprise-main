import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const HeroBanner = () => {
  const [elapsed, setElapsed] = useState({ years: 0, months: 0, days: 0, hours: 0, minutes: 0, seconds: 0 });
  const startDate = new Date("July 11, 2025 00:00:00");

  useEffect(() => {
    const calc = () => {
      const now = new Date();
      const diff = now.getTime() - startDate.getTime();
      setElapsed({
        years: Math.floor(diff / (365.25 * 24 * 60 * 60 * 1000)),
        months: Math.floor((diff % (365.25 * 24 * 60 * 60 * 1000)) / (30.44 * 24 * 60 * 60 * 1000)),
        days: Math.floor((diff % (30.44 * 24 * 60 * 60 * 1000)) / (24 * 60 * 60 * 1000)),
        hours: Math.floor((diff % (24 * 60 * 60 * 1000)) / (60 * 60 * 1000)),
        minutes: Math.floor((diff % (60 * 60 * 1000)) / (60 * 1000)),
        seconds: Math.floor((diff % (60 * 1000)) / 1000),
      });
    };
    calc();
    const timer = setInterval(calc, 1000);
    return () => clearInterval(timer);
  }, []);

  const pad = (n: number) => n.toString().padStart(2, "0");

  const Stat = ({ value, label, delay }: { value: number; label: string; delay: number }) => (
    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay }} className="flex flex-col items-center">
      <div className="relative group">
        <div className="absolute -inset-px rounded-xl bg-gradient-to-b from-nebula/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="relative card-glass rounded-xl px-4 py-4 md:px-6 md:py-5 min-w-[70px] md:min-w-[90px]">
          <motion.span key={value} initial={{ y: 8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.25 }} className="text-2xl md:text-4xl font-display font-bold text-gradient-gold block text-center">{pad(value)}</motion.span>
        </div>
      </div>
      <span className="mt-2 text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-body font-light">{label}</span>
    </motion.div>
  );

  return (
    <section className="section-container min-h-screen flex items-center justify-center relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-nebula/[0.04] rounded-full blur-[150px]" />
      </div>
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.div initial={{ opacity: 0, y: -20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="mb-6">
          <span className="text-xs tracking-[0.4em] uppercase text-muted-foreground font-body font-light">🌹 Happy 1st Anniversary, Bangaram 🌹</span>
        </motion.div>
        <motion.h1 initial={{ opacity: 0, y: -20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1 }} className="heading-display text-gradient-cosmos mb-4">365 Days of Us</motion.h1>
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.25 }} className="subheading mb-8 max-w-md mx-auto">Every day with you is a page in our love story</motion.p>
        <motion.div initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.4 }} className="w-24 h-px bg-gradient-to-r from-transparent via-nebula/50 to-transparent mx-auto mb-14" />
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.5 }} className="text-sm text-muted-foreground font-body tracking-wider mb-8 uppercase">Together Since July 11, 2025</motion.p>
        <div className="flex flex-wrap justify-center gap-3 md:gap-4 mb-5">
          <Stat value={elapsed.years} label="Years" delay={0.3} />
          <Stat value={elapsed.months} label="Months" delay={0.35} />
          <Stat value={elapsed.days} label="Days" delay={0.4} />
        </div>
        <div className="flex flex-wrap justify-center gap-3 md:gap-4">
          <Stat value={elapsed.hours} label="Hours" delay={0.45} />
          <Stat value={elapsed.minutes} label="Minutes" delay={0.5} />
          <Stat value={elapsed.seconds} label="Seconds" delay={0.55} />
        </div>
        <motion.div initial={{ opacity: 0, scale: 0 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.8 }} className="mt-16">
          <motion.span className="text-4xl inline-block" animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}>❤️</motion.span>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroBanner;
