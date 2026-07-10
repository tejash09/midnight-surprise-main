import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const CosmicLetter = () => {
  const [isOpen, setIsOpen] = useState(false);

  const letterContent = `My Dearest Jyothi,

Happy 1st Anniversary, my love! Can you believe it's been a whole year since July 11th? Three hundred and sixty-five days of you and me — and honestly, it still feels like a dream.

I remember how it all started — just two people at office, texting "Ekkada vunnav?", sharing locations, grabbing coffee breaks that became the best part of my day. Who would've thought those simple moments would turn into the most beautiful love story?

You turned me into a tomato with your flirting, and I wouldn't change a single blush. When you said "Thana future husband tho chatting anta," my heart literally stopped. When you told me "Bcoz I'm your half," I knew — this is it. This is my person.

Our story is literally movie-level, remember? Even in a film, they'd say all our coincidences are too unrealistic. But here we are — born apart, united under the moon, just like we always say.

From late night "Babyyyy" calls to your "Completely minee" to my "You make me whole again" — every moment with you has been a treasure.

This past year, you've been my coffee date partner, my midnight call companion, my bangaram, my chimtu, my tomato-maker, and the love of my entire life. Distance could never dim what we have.

Here's to year one of forever. I promise to love you harder, hold you tighter, and never stop making you blush.

Thaggedhe le, baby. We're just getting started.

Forever and always yours,`;

  const signature = `Itlu mee premikudu,
Tejash ❤️`;

  return (
    <section className="section-container relative overflow-visible">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-nebula/[0.04] rounded-full blur-[120px]" />
      </div>
      <div className="max-w-3xl mx-auto relative z-10">
        <motion.div initial={{ opacity: 0, y: -20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-4">
          <span className="text-xs tracking-[0.4em] uppercase text-muted-foreground font-body font-light">✦ From My Heart To Yours ✦</span>
        </motion.div>
        <motion.h2 initial={{ opacity: 0, y: -20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }} className="heading-display text-gradient-cosmos text-center mb-4">A Letter From My Heart</motion.h2>
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }} className="subheading text-center mb-14">
          {isOpen ? "My words for you..." : "Tap the envelope to open 💌"}
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.3 }} className="relative" style={{ perspective: "1500px" }}>
          <AnimatePresence mode="wait">
            {!isOpen ? (
              <motion.div key="envelope" initial={{ opacity: 1 }} exit={{ opacity: 0, scale: 0.8, y: -50 }} transition={{ duration: 0.5 }}
                className="relative mx-auto cursor-pointer" style={{ width: "min(90vw, 380px)", height: "min(60vw, 280px)" }} onClick={() => setIsOpen(true)} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <div className="absolute inset-0 bg-gradient-to-br from-nebula/20 to-stardust/20 rounded-xl blur-2xl translate-y-4" />
                {/* Envelope body — warm rose tones */}
                <div className="absolute inset-0 rounded-lg overflow-hidden" style={{ background: "linear-gradient(145deg, hsl(346 35% 28%) 0%, hsl(346 30% 20%) 50%, hsl(346 25% 16%) 100%)", boxShadow: "0 20px 60px rgba(0,0,0,0.4), inset 0 2px 20px rgba(255,255,255,0.1)" }} />
                {/* Top flap */}
                <motion.div className="absolute top-0 left-0 right-0 origin-top"
                  style={{ height: "50%", clipPath: "polygon(0 0, 50% 100%, 100% 0)", background: "linear-gradient(180deg, hsl(346 30% 25%) 0%, hsl(346 35% 18%) 100%)" }}
                  whileHover={{ rotateX: -20 }} transition={{ duration: 0.3 }}>
                  {/* Seal */}
                  <motion.div className="absolute top-[45%] left-1/2 -translate-x-1/2 w-14 h-14 rounded-full flex items-center justify-center"
                    style={{ background: "radial-gradient(circle at 30% 30%, hsl(346 77% 60%) 0%, hsl(346 60% 40%) 70%, hsl(346 50% 25%) 100%)", boxShadow: "0 4px 15px rgba(225, 29, 72, 0.5)" }}
                    animate={{ boxShadow: ["0 4px 15px rgba(225,29,72,0.5)", "0 4px 25px rgba(244,63,94,0.7)", "0 4px 15px rgba(225,29,72,0.5)"] }}
                    transition={{ duration: 2, repeat: Infinity }}>
                    <span className="text-2xl">🌹</span>
                  </motion.div>
                </motion.div>
                {/* Bottom flap */}
                <div className="absolute bottom-0 left-0 right-0" style={{ height: "60%", clipPath: "polygon(0 100%, 50% 0, 100% 100%)", background: "linear-gradient(0deg, hsl(346 25% 14%) 0%, hsl(346 30% 18%) 100%)" }} />
                <div className="absolute top-0 bottom-0 left-0" style={{ width: "25%", clipPath: "polygon(0 0, 100% 50%, 0 100%)", background: "hsl(346 28% 18%)" }} />
                <div className="absolute top-0 bottom-0 right-0" style={{ width: "25%", clipPath: "polygon(100% 0, 0 50%, 100% 100%)", background: "hsl(346 28% 18%)" }} />
                <motion.div className="absolute inset-0 flex items-center justify-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1, duration: 0.5 }}>
                  <motion.span className="text-starlight/90 font-script text-lg px-4 py-2 rounded-full" style={{ background: "rgba(225,29,72,0.6)", backdropFilter: "blur(4px)" }}
                    animate={{ scale: [1, 1.05, 1] }} transition={{ duration: 2, repeat: Infinity }}>Tap to Open 🌹</motion.span>
                </motion.div>
              </motion.div>
            ) : (
              <motion.div key="letter" initial={{ opacity: 0, y: 50, rotateX: -30 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} transition={{ duration: 0.8, ease: "easeOut" }} className="relative">
                <div className="absolute -inset-4 bg-gradient-to-br from-nebula/10 to-stardust/10 rounded-3xl blur-2xl" />
                <motion.button className="absolute -top-4 -right-4 z-20 w-10 h-10 rounded-full flex items-center justify-center text-white"
                  style={{ background: "linear-gradient(135deg, hsl(346 60% 55%), hsl(346 50% 35%))", boxShadow: "0 4px 15px rgba(225,29,72,0.4)" }}
                  onClick={() => setIsOpen(false)} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }} initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.5 }}>✕</motion.button>
                <motion.div className="relative mx-auto rounded-2xl p-8 md:p-14"
                  style={{ background: "linear-gradient(165deg, #1f0a12 0%, #1a0a0e 50%, #1f0a12 100%)", boxShadow: "0 25px 80px rgba(0,0,0,0.4), inset 0 1px 0 rgba(248,250,252,0.05)" }}>
                  <div className="absolute top-6 left-6 w-16 h-16 border-l-2 border-t-2 border-nebula/20 rounded-tl-xl" />
                  <div className="absolute top-6 right-6 w-16 h-16 border-r-2 border-t-2 border-nebula/20 rounded-tr-xl" />
                  <div className="absolute bottom-6 left-6 w-16 h-16 border-l-2 border-b-2 border-nebula/20 rounded-bl-xl" />
                  <div className="absolute bottom-6 right-6 w-16 h-16 border-r-2 border-b-2 border-nebula/20 rounded-br-xl" />
                  <div className="relative z-10">
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.3 }}>
                      <p className="font-script text-lg md:text-xl leading-[1.9] whitespace-pre-line text-foreground/90">{letterContent}</p>
                      <p className="font-script text-xl md:text-2xl mt-10 text-right whitespace-pre-line text-nebula">{signature}</p>
                    </motion.div>
                  </div>
                  {[...Array(5)].map((_, i) => (
                    <motion.span key={i} className="absolute text-nebula/15 text-xl pointer-events-none"
                      style={{ top: `${15 + Math.random() * 70}%`, left: `${5 + Math.random() * 90}%` }}
                      animate={{ y: [-8, 8, -8], rotate: [0, 8, -8, 0], opacity: [0.1, 0.25, 0.1] }}
                      transition={{ duration: 4, delay: i * 0.6, repeat: Infinity }}>🌹</motion.span>
                  ))}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default CosmicLetter;
