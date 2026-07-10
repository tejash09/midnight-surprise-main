import { motion } from "framer-motion";

const milestones = [
  {
    emoji: "💬",
    date: "May 2025",
    title: "First Conversations",
    description: "Office chats, 5th floor meetings, and 'Ekkada vunnav?' became our thing",
  },
  {
    emoji: "💕",
    date: "July 11, 2025",
    title: "The Day You Became Mine",
    description: "The stars aligned and our story began — friends to lovers, just like a movie",
  },
  {
    emoji: "🍅",
    date: "July 2025",
    title: "The First 'Tomato' Moment",
    description: "You made me blush so hard I turned into a tomato — and the nickname stuck forever",
  },
  {
    emoji: "🌙",
    date: "August 2025",
    title: "Late Night Calls",
    description: "'Babyyyy' at 11 PM, 'Good night sweetheart', and calls that never wanted to end",
  },
  {
    emoji: "☕",
    date: "Everyday",
    title: "Coffee Breaks & PG Life",
    description: "Our secret world — office coffees, sharing locations, and stolen moments together",
  },

  {
    emoji: "🎂",
    date: "June 25, 2026",
    title: "Her First Birthday Together",
    description: "Celebrating you with all my love — the cosmic birthday surprise was just the beginning",
  },
  {
    emoji: "🌹",
    date: "July 11, 2026",
    title: "One Year of Us",
    description: "365 days, countless memories, infinite love — and this is just chapter one",
  },
];

const Constellation = () => {
  return (
    <section className="section-container min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Warm ambient particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div key={i} className="absolute w-[2px] h-[2px] bg-stardust/50 rounded-full"
            style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%` }}
            animate={{ opacity: [0.2, 0.8, 0.2], scale: [1, 1.5, 1] }}
            transition={{ duration: Math.random() * 3 + 2, repeat: Infinity, delay: Math.random() * 3 }}
          />
        ))}
      </div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-nebula/[0.04] rounded-full blur-[120px]" />

      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div initial={{ opacity: 0, y: -20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-4">
          <span className="text-xs tracking-[0.4em] uppercase text-muted-foreground font-body font-light">✦ Our Journey ✦</span>
        </motion.div>
        <motion.h2 initial={{ opacity: 0, y: -20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }} className="heading-display text-gradient-cosmos text-center mb-6">Our Love Story</motion.h2>
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }} className="subheading text-center mb-20 max-w-lg mx-auto">Every chapter brought us closer together</motion.p>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <motion.div 
            initial={{ scaleY: 0 }} 
            whileInView={{ scaleY: 1 }} 
            viewport={{ once: true }} 
            transition={{ duration: 1.5, delay: 0.3 }}
            className="absolute left-6 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-nebula/60 via-stardust/40 to-nebula/60 origin-top"
          />

          {milestones.map((milestone, index) => {
            const isLeft = index % 2 === 0;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative flex items-start mb-12 md:mb-16 ${
                  isLeft ? "md:flex-row" : "md:flex-row-reverse"
                } flex-row`}
              >
                {/* Timeline dot */}
                <motion.div 
                  className="absolute left-6 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-gradient-to-br from-nebula to-stardust border-2 border-background z-10 shadow-lg"
                  whileInView={{ scale: [0, 1.3, 1] }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
                  style={{ boxShadow: "0 0 12px hsl(var(--nebula) / 0.4)" }}
                />

                {/* Content card */}
                <div className={`ml-14 md:ml-0 md:w-[calc(50%-2rem)] ${isLeft ? "md:pr-8 md:text-right" : "md:pl-8 md:text-left"}`}>
                  <motion.div 
                    className="card-glass-vivid rounded-2xl p-6 group hover:scale-[1.02] transition-transform duration-300 cursor-default"
                    whileHover={{ y: -4 }}
                  >
                    <div className={`flex items-center gap-3 mb-3 ${isLeft ? "md:flex-row-reverse" : ""}`}>
                      <motion.span 
                        className="text-3xl"
                        whileHover={{ scale: 1.3, rotate: [0, -10, 10, 0] }}
                        transition={{ duration: 0.4 }}
                      >
                        {milestone.emoji}
                      </motion.span>
                      <span className="text-xs tracking-[0.2em] uppercase text-stardust font-body font-medium">
                        {milestone.date}
                      </span>
                    </div>
                    <h3 className="font-display text-xl text-foreground mb-2 italic">
                      {milestone.title}
                    </h3>
                    <p className="text-sm text-muted-foreground font-body leading-relaxed">
                      {milestone.description}
                    </p>
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom connector */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.5 }} 
          whileInView={{ opacity: 1, scale: 1 }} 
          viewport={{ once: true }} 
          transition={{ duration: 0.8, delay: 0.5 }} 
          className="flex flex-col items-center mt-8"
        >
          <motion.div
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="text-5xl mb-4"
          >
            ❤️
          </motion.div>
          <p className="font-display text-2xl md:text-3xl text-gradient-cosmos italic text-center">
            And this is just the beginning...
          </p>
          <p className="text-muted-foreground mt-3 text-base font-body font-light text-center">
            Movie level story manadhi 🎬
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Constellation;
