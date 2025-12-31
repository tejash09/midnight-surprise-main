import { motion } from "framer-motion";

const MoonSection = () => {
  return (
    <section className="section-container min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Starry background effect */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(60)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-[2px] h-[2px] bg-cream rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0.2, 0.9, 0.2],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
          />
        ))}
      </div>

      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[100px]" />

      <div className="max-w-5xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-4"
        >
          <span className="text-sm tracking-[0.3em] uppercase text-muted-foreground font-body font-light">
            Destined to Be
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="heading-elegant text-gradient mb-6"
        >
          Written in the Stars
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="subheading mb-20 max-w-lg mx-auto"
        >
          The moon knew before we did
        </motion.p>

        {/* Moons Container */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-12 md:gap-20 mb-16">
          {/* Her Moon - Waning Crescent */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col items-center"
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-blush/20 rounded-full blur-xl animate-pulse-soft" />
              <div className="w-28 h-28 md:w-36 md:h-36 rounded-full bg-gradient-to-br from-cream via-blush/80 to-cream/60 relative overflow-hidden shadow-lg">
                {/* Crescent shadow - right side */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-background/90 rounded-full"
                  style={{ transform: 'translateX(25%)' }} />
                <div className="absolute inset-3 rounded-full border border-cream/20" />
              </div>
            </div>
            <p className="mt-6 font-elegant text-2xl text-primary italic">Her Birthday Moon</p>
            <p className="text-sm text-muted-foreground font-body mt-1">June 25th</p>
          </motion.div>

          {/* My Moon - Waxing Crescent */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex flex-col items-center"
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-blush/20 rounded-full blur-xl animate-pulse-soft" />
              <div className="w-28 h-28 md:w-36 md:h-36 rounded-full bg-gradient-to-bl from-cream via-blush/80 to-cream/60 relative overflow-hidden shadow-lg">
                {/* Crescent shadow - left side */}
                <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-background/90 rounded-full"
                  style={{ transform: 'translateX(-25%)' }} />
                <div className="absolute inset-3 rounded-full border border-cream/20" />
              </div>
            </div>
            <p className="mt-6 font-elegant text-2xl text-primary italic">His Birthday Moon</p>
            <p className="text-sm text-muted-foreground font-body mt-1">September 9th</p>
          </motion.div>
        </div>

        {/* Connection line */}
        <motion.div
          initial={{ opacity: 0, scaleY: 0 }}
          whileInView={{ opacity: 1, scaleY: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="flex justify-center mb-10"
        >
          <div className="w-px h-16 bg-gradient-to-b from-rose/50 to-gold/50" />
        </motion.div>

        {/* Full Moon */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.9, type: "spring", stiffness: 100 }}
          className="flex flex-col items-center"
        >
          <div className="relative">
            {/* Outer glow */}
            <div className="absolute -inset-8 bg-gold/20 rounded-full blur-[50px] animate-glow" />
            <div className="absolute -inset-4 bg-cream/30 rounded-full blur-xl" />

            {/* Moon */}
            <div className="w-40 h-40 md:w-52 md:h-52 rounded-full bg-gradient-to-br from-cream via-blush/30 to-cream relative overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-gradient-radial from-cream/90 via-cream/60 to-blush/40 rounded-full" />
              <div className="absolute inset-4 rounded-full border border-cream/30" />
              {/* Moon surface details */}
              <div className="absolute top-[20%] left-[25%] w-5 h-5 bg-muted/15 rounded-full blur-[2px]" />
              <div className="absolute top-[45%] right-[20%] w-4 h-4 bg-muted/10 rounded-full blur-[1px]" />
              <div className="absolute bottom-[30%] left-[35%] w-6 h-6 bg-muted/10 rounded-full blur-[2px]" />
            </div>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 1.2 }}
            className="mt-10 font-elegant text-3xl md:text-4xl text-gradient italic"
          >
            Together, We Make a Full Moon
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 1.4 }}
            className="text-muted-foreground mt-3 text-lg font-body font-light"
          >
            We were meant to complete each other
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};

export default MoonSection;
