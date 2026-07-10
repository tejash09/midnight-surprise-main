import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const chatQuotes = [
  { text: "Bcoz I'm your half", sender: "Jyothi", emoji: "💕" },
  { text: "Thana future husband tho chatting anta", sender: "Jyothi", emoji: "🥰" },
  { text: "U are spl to mee.. Only for mee", sender: "Jyothi", emoji: "✨" },
  { text: "Completely minee", sender: "Jyothi", emoji: "💖" },
  { text: "Born apart, united under the Moon", sender: "Tejash", emoji: "🌙" },
  { text: "You make me whole again", sender: "Tejash", emoji: "❤️" },
  { text: "We were meant to be together", sender: "Tejash", emoji: "🌹" },
  { text: "How do you know exactly what to say every time to make me blush", sender: "Tejash", emoji: "🍅" },
  { text: "I am blushing like hell", sender: "Jyothi", emoji: "😊" },
  { text: "If destiny planned strongly to make two people fall in love", sender: "Jyothi", emoji: "💫" },
  { text: "Movie level story manadhi", sender: "Tejash", emoji: "🎬" },
  { text: "Full moon mana poster", sender: "Tejash", emoji: "🌕" },
  { text: "Enni twists unnai genres unnai kani last ki Love", sender: "Tejash", emoji: "❤️" },
  { text: "I love you baby", sender: "Jyothi", emoji: "💗" },
  { text: "I love you too honey", sender: "Tejash", emoji: "🍯" },
  { text: "Good night sweetheart", sender: "Jyothi", emoji: "🌙" },
];

const CelebrationBurst = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [hasTriggered, setHasTriggered] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting && !hasTriggered) setHasTriggered(true); });
    }, { threshold: 0.3 });
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, [hasTriggered]);

  useEffect(() => {
    if (!hasTriggered) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % chatQuotes.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [hasTriggered]);

  const currentQuote = chatQuotes[currentIndex];

  return (
    <section ref={sectionRef} className="section-container min-h-[80vh] flex items-center justify-center relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-nebula/[0.05] rounded-full blur-[120px]" />
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }} 
        whileInView={{ opacity: 1, scale: 1 }} 
        viewport={{ once: true }} 
        transition={{ duration: 0.8 }} 
        className="text-center relative z-10 max-w-3xl mx-auto"
      >
        <motion.div initial={{ opacity: 0, y: -20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mb-4">
          <span className="text-xs tracking-[0.4em] uppercase text-muted-foreground font-body font-light">✦ From Our Chats ✦</span>
        </motion.div>
        
        <motion.h2 
          className="heading-display text-gradient-cosmos mb-4" 
          initial={{ opacity: 0, y: 20 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }} 
          transition={{ delay: 0.1 }}
        >
          Words That Made My Heart Skip
        </motion.h2>
        <motion.p 
          className="subheading max-w-md mx-auto mb-16" 
          initial={{ opacity: 0 }} 
          whileInView={{ opacity: 1 }} 
          viewport={{ once: true }} 
          transition={{ delay: 0.2 }}
        >
          Real messages from our WhatsApp — every one a treasure 💬
        </motion.p>

        {/* Quote card */}
        <div className="relative min-h-[280px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, y: 40, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -40, scale: 0.9 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="card-glass-vivid rounded-3xl p-10 md:p-14 max-w-xl mx-auto relative overflow-hidden"
            >
              {/* Decorative corners */}
              <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-nebula/30 rounded-tl-lg" />
              <div className="absolute top-4 right-4 w-8 h-8 border-r-2 border-t-2 border-nebula/30 rounded-tr-lg" />
              <div className="absolute bottom-4 left-4 w-8 h-8 border-l-2 border-b-2 border-nebula/30 rounded-bl-lg" />
              <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-nebula/30 rounded-br-lg" />

              {/* Big emoji */}
              <motion.div 
                className="text-5xl md:text-6xl mb-6"
                animate={{ scale: [1, 1.15, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                {currentQuote.emoji}
              </motion.div>

              {/* Quote */}
              <p className="font-script text-2xl md:text-3xl text-foreground/90 mb-6 leading-relaxed italic">
                "{currentQuote.text}"
              </p>

              {/* Sender */}
              <div className="flex items-center justify-center gap-2">
                <div className="w-8 h-[1px] bg-gradient-to-r from-transparent to-stardust/50" />
                <span className="text-sm text-stardust font-body tracking-wider uppercase">
                  — {currentQuote.sender}
                </span>
                <div className="w-8 h-[1px] bg-gradient-to-l from-transparent to-stardust/50" />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Progress dots */}
        <div className="flex justify-center gap-2 mt-8">
          {chatQuotes.map((_, i) => (
            <motion.button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                i === currentIndex 
                  ? "bg-nebula w-6" 
                  : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
              }`}
            />
          ))}
        </div>

        {/* Floating decorative elements */}
        <div className="relative h-16 mt-8">
          {["💬", "💕", "🌹", "✨", "💋", "🥰"].map((emoji, i) => (
            <motion.span key={i} className="absolute text-xl md:text-2xl"
              animate={{ opacity: [0, 0.6, 0], y: [-5, 20], x: [(i - 2.5) * 40, (i - 2.5) * 40 + (Math.random() - 0.5) * 15] }}
              transition={{ duration: 4, delay: i * 0.5, repeat: Infinity, repeatDelay: 3 }}
              style={{ left: "50%", marginLeft: (i - 2.5) * 40 }}
            >{emoji}</motion.span>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default CelebrationBurst;
