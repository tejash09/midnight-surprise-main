import { motion } from "framer-motion";

const reasons = [
  { emoji: "🌅", text: "How you call me 'baby' and 'honey' and my whole day lights up" },
  { emoji: "☕", text: "Our coffee breaks at office — the highlight of every workday" },
  { emoji: "🍅", text: "How you make me a tomato whenever you flirt — 'I am blushing like hell'" },
  { emoji: "💕", text: "The way you say 'completely minee' like I'm yours forever" },
  { emoji: "🌙", text: "Late night calls that start with 'Babyyyy' and never want to end" },
  { emoji: "🤗", text: "How you worry about me — 'order pettukuni emaina thinandi'" },

  { emoji: "🎬", text: "Our movie-level love story with all its unbelievable twists and coincidences" },
  { emoji: "💌", text: "Your 'Good night sweetheart' and 'Bojjo baby' messages that end every perfect day" },
  { emoji: "❤️", text: "How you said 'We were meant to be together' and I knew it was the truest thing ever" },
];

const ReasonsILoveYou = () => {
  return (
    <section className="section-container relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/4 w-[300px] h-[300px] bg-nebula/[0.04] rounded-full blur-[80px]" />
        <div className="absolute bottom-1/3 right-1/4 w-[250px] h-[250px] bg-stardust/[0.04] rounded-full blur-[60px]" />
      </div>
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div initial={{ opacity: 0, y: -20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-4">
          <span className="text-xs tracking-[0.4em] uppercase text-muted-foreground font-body font-light">✦ One Year Of Love ✦</span>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: -20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }} className="text-center mb-16">
          <h2 className="heading-display text-gradient-cosmos mb-4">Why Every Day With You Is A Gift</h2>
          <p className="subheading max-w-lg mx-auto">9 reasons out of a million why I'm the luckiest</p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {reasons.map((item, index) => (
            <motion.div key={index} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.06 }} whileHover={{ scale: 1.02, y: -4 }}
              className="card-glass-vivid rounded-2xl p-6 cursor-pointer group transition-all duration-300 relative overflow-hidden"
            >
              <div className="flex items-center gap-5">
                <motion.span className="text-3xl flex-shrink-0" whileHover={{ scale: 1.2, rotate: [0, -10, 10, 0] }} transition={{ duration: 0.4 }}>{item.emoji}</motion.span>
                <p className="text-foreground/85 font-body text-base leading-relaxed group-hover:text-foreground transition-colors duration-300">{item.text}</p>
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-nebula/0 to-stardust/0 group-hover:from-nebula/[0.04] group-hover:to-stardust/[0.04] transition-all duration-500 pointer-events-none rounded-2xl" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReasonsILoveYou;
