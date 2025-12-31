import { motion } from "framer-motion";

const missItems = [
  { emoji: "🤗", text: "Your warm hugs that make everything better" },
  { emoji: "💋", text: "Hearing your voice in person, not through a screen" },
  { emoji: "💘", text: "Our late night conversations face to face" },
  { emoji: "✨", text: "Waking up next to you in the morning" },
  { emoji: "🤝", text: "Holding your hand while we walk together" },
  { emoji: "😊", text: "Your laugh that fills the room with joy" },
  { emoji: "🌹", text: "The way you look at me when you're happy" },
  { emoji: "😈", text: "Your bad jokes and dark humour" },
  { emoji: "💕", text: "Just being in the same room as you" },
  { emoji: "❤️", text: "Every little moment we share together" },
];

const WhatIMiss = () => {
  return (
    <section className="section-container relative">
      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/4 w-[300px] h-[300px] bg-rose/5 rounded-full blur-[80px]" />
        <div className="absolute bottom-1/3 right-1/4 w-[250px] h-[250px] bg-gold/5 rounded-full blur-[60px]" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-4"
        >
          <span className="text-sm tracking-[0.3em] uppercase text-muted-foreground font-body font-light">
            Distance Makes the Heart Grow Fonder
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-center mb-16"
        >
          <h2 className="heading-elegant text-gradient mb-4">
            What I Miss About You
          </h2>
          <p className="subheading max-w-lg mx-auto">
            The things I can't wait to experience again when we're together
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {missItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              whileHover={{ scale: 1.02, y: -3 }}
              className="card-glass rounded-2xl p-6 cursor-pointer group transition-all duration-300 relative overflow-hidden"
            >
              <div className="flex items-center gap-5">
                <motion.span
                  className="text-4xl flex-shrink-0"
                  whileHover={{ scale: 1.2, rotate: [0, -10, 10, 0] }}
                  transition={{ duration: 0.4 }}
                >
                  {item.emoji}
                </motion.span>
                <p className="text-foreground/90 font-body text-lg leading-relaxed group-hover:text-foreground transition-colors duration-300">
                  {item.text}
                </p>
              </div>
              {/* Subtle gradient overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-r from-rose/0 to-gold/0 group-hover:from-rose/5 group-hover:to-gold/5 transition-all duration-500 pointer-events-none rounded-2xl" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatIMiss;
