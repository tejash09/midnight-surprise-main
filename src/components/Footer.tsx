import { motion } from "framer-motion";

const Footer = () => {
  return (
    <footer className="section-container pb-24 relative">
      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-rose/5 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <motion.div
            animate={{
              scale: [1, 1.15, 1],
            }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="text-6xl md:text-7xl inline-block text-rose"
          >
            ♥
          </motion.div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-elegant text-3xl md:text-4xl text-gradient mb-4 italic"
        >
          Made with all my love, Happy Birthday!
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-muted-foreground text-lg font-body font-light"
        >
          Here's to celebrating you today and every day 🎂
        </motion.p>

        {/* Sparkle animation */}
        <div className="mt-10 flex justify-center gap-5">
          {[...Array(5)].map((_, i) => (
            <motion.span
              key={i}
              className="text-xl text-gold"
              animate={{
                opacity: [0.3, 1, 0.3],
                scale: [0.8, 1.2, 0.8],
              }}
              transition={{
                duration: 2.5,
                delay: i * 0.3,
                repeat: Infinity,
              }}
            >
              ✦
            </motion.span>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-muted-foreground/40 text-sm mt-14 font-body tracking-wider"
        >
          Happy Birthday, with love, now and forever 💕
        </motion.p>
      </div>
    </footer>
  );
};

export default Footer;
