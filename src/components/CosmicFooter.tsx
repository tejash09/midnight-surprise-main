import { motion } from "framer-motion";

const CosmicFooter = () => {
  return (
    <footer className="section-container pb-24 relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-nebula/[0.04] rounded-full blur-[100px]" />
      </div>
      <div className="max-w-xl mx-auto text-center relative z-10">
        <motion.div initial={{ opacity: 0, scale: 0 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mb-10">
          <motion.div animate={{ scale: [1, 1.15, 1] }} transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }} className="text-6xl md:text-7xl inline-block">
            ❤️
          </motion.div>
        </motion.div>
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }} className="font-display text-3xl md:text-4xl text-gradient-cosmos mb-4 italic">
          Happy 1st Anniversary, My Love!
        </motion.p>
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.4 }} className="text-muted-foreground text-lg font-body font-light">
          Here's to forever, together 🌹
        </motion.p>
        <div className="mt-10 flex justify-center gap-5">
          {[...Array(5)].map((_, i) => (
            <motion.span key={i} className="text-xl text-stardust"
              animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.2, 0.8] }}
              transition={{ duration: 2.5, delay: i * 0.3, repeat: Infinity }}>🌹</motion.span>
          ))}
        </div>
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.6 }} className="text-muted-foreground/40 text-sm mt-14 font-body tracking-wider">
          Made with all my love — July 11, 2025 → Forever ❤️
        </motion.p>
      </div>
    </footer>
  );
};

export default CosmicFooter;
