import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const LoveLetter = () => {
  const [isOpen, setIsOpen] = useState(false);

  // TODO: Update with your actual letter content
  const letterContent = `My Dearest Love,

Happy Birthday to the most incredible person in my life! Today is a celebration of YOU — the one who makes my world brighter just by being in it.

Every moment we've shared has been a treasure I hold close to my heart. Distance has only made my love for you grow stronger. Every morning I wake up thinking of you, and every night I fall asleep dreaming of the day we'll be together again.

You are my sunshine on cloudy days, my calm in the storm, and my reason to smile even when things get tough. The way you laugh, the way you care, the way you love – everything about you is perfect to me.

On this special day, I want you to know that you deserve all the happiness in the world. I promise to love you more with each passing day, to be there for you through thick and thin, and to make every moment we share count.

Here's to celebrating you today and always. I can't wait to hold you in my arms again and make up for every birthday moment spent apart.

Forever and always yours,`;

  // TODO: Update with your name
  const signature = `Itlu mee premikudu,
Tejash ❤️`;

  return (
    <section className="section-container relative overflow-visible">
      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-rose/5 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-3xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-4"
        >
          <span className="text-sm tracking-[0.3em] uppercase text-muted-foreground font-body font-light">
            From My Heart to Yours
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="heading-elegant text-gradient text-center mb-4"
        >
          A Letter From My Heart
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="subheading text-center mb-14"
        >
          {isOpen ? "My words for you..." : "Click the envelope to open 💌"}
        </motion.p>

        {/* Envelope & Letter container */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative"
          style={{ perspective: "1500px" }}
        >
          <AnimatePresence mode="wait">
            {!isOpen ? (
              /* Envelope */
              <motion.div
                key="envelope"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 0.8, y: -50 }}
                transition={{ duration: 0.5 }}
                className="relative mx-auto cursor-pointer"
                style={{ width: "min(90vw, 380px)", height: "min(60vw, 280px)" }}
                onClick={() => setIsOpen(true)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {/* Envelope shadow */}
                <div className="absolute inset-0 bg-gradient-to-br from-rose/20 to-gold/20 rounded-xl blur-2xl translate-y-4" />

                {/* Main envelope body */}
                <div
                  className="absolute inset-0 rounded-lg overflow-hidden"
                  style={{
                    background: "linear-gradient(145deg, #E8D4C4 0%, #D4B896 50%, #C9A882 100%)",
                    boxShadow: "0 20px 60px rgba(0,0,0,0.3), inset 0 2px 20px rgba(255,255,255,0.4)",
                  }}
                >
                  {/* Envelope texture overlay */}
                  <div
                    className="absolute inset-0 opacity-30"
                    style={{
                      backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")",
                    }}
                  />
                </div>

                {/* Top flap (will animate) */}
                <motion.div
                  className="absolute top-0 left-0 right-0 origin-top"
                  style={{
                    height: "50%",
                    clipPath: "polygon(0 0, 50% 100%, 100% 0)",
                    background: "linear-gradient(180deg, #D4B896 0%, #C4A680 100%)",
                    boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
                  }}
                  whileHover={{ rotateX: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Wax seal */}
                  <motion.div
                    className="absolute top-[45%] left-1/2 -translate-x-1/2 w-14 h-14 rounded-full flex items-center justify-center"
                    style={{
                      background: "radial-gradient(circle at 30% 30%, #C9302C 0%, #8B0000 70%, #5C0000 100%)",
                      boxShadow: "0 4px 15px rgba(139, 0, 0, 0.5), inset 0 2px 10px rgba(255,255,255,0.2)",
                    }}
                    animate={{
                      boxShadow: [
                        "0 4px 15px rgba(139, 0, 0, 0.5), inset 0 2px 10px rgba(255,255,255,0.2)",
                        "0 4px 25px rgba(255, 100, 100, 0.6), inset 0 2px 10px rgba(255,255,255,0.2)",
                        "0 4px 15px rgba(139, 0, 0, 0.5), inset 0 2px 10px rgba(255,255,255,0.2)",
                      ],
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <span className="text-2xl">💕</span>
                  </motion.div>
                </motion.div>

                {/* Bottom flap triangle (behind, visible at bottom) */}
                <div
                  className="absolute bottom-0 left-0 right-0"
                  style={{
                    height: "60%",
                    clipPath: "polygon(0 100%, 50% 0, 100% 100%)",
                    background: "linear-gradient(0deg, #C4A680 0%, #D4B896 100%)",
                  }}
                />

                {/* Left flap */}
                <div
                  className="absolute top-0 bottom-0 left-0"
                  style={{
                    width: "25%",
                    clipPath: "polygon(0 0, 100% 50%, 0 100%)",
                    background: "linear-gradient(90deg, #D4B896 0%, #C9A882 100%)",
                  }}
                />

                {/* Right flap */}
                <div
                  className="absolute top-0 bottom-0 right-0"
                  style={{
                    width: "25%",
                    clipPath: "polygon(100% 0, 0 50%, 100% 100%)",
                    background: "linear-gradient(-90deg, #D4B896 0%, #C9A882 100%)",
                  }}
                />

                {/* Hint text */}
                <motion.div
                  className="absolute inset-0 flex items-center justify-center"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1, duration: 0.5 }}
                >
                  <motion.span
                    className="text-white/90 font-script text-lg px-4 py-2 rounded-full"
                    style={{
                      background: "rgba(139, 0, 0, 0.7)",
                      backdropFilter: "blur(4px)",
                      textShadow: "0 2px 4px rgba(0,0,0,0.3)",
                    }}
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    Tap to Open ✨
                  </motion.span>
                </motion.div>

                {/* Floating hearts around envelope */}
                {[...Array(6)].map((_, i) => (
                  <motion.span
                    key={i}
                    className="absolute text-rose/40 pointer-events-none"
                    style={{
                      fontSize: `${14 + Math.random() * 10}px`,
                      top: `${-10 + Math.random() * 120}%`,
                      left: `${-5 + Math.random() * 110}%`,
                    }}
                    animate={{
                      y: [-10, 10, -10],
                      x: [-5, 5, -5],
                      rotate: [0, 10, -10, 0],
                      opacity: [0.3, 0.6, 0.3],
                    }}
                    transition={{
                      duration: 3 + Math.random() * 2,
                      delay: i * 0.4,
                      repeat: Infinity,
                    }}
                  >
                    💕
                  </motion.span>
                ))}
              </motion.div>
            ) : (
              /* Opened Letter */
              <motion.div
                key="letter"
                initial={{ opacity: 0, y: 50, rotateX: -30 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="relative"
              >
                {/* Paper shadow/glow */}
                <div className="absolute -inset-4 bg-gradient-to-br from-rose/10 to-gold/10 rounded-3xl blur-2xl" />

                {/* Close button */}
                <motion.button
                  className="absolute -top-4 -right-4 z-20 w-10 h-10 rounded-full flex items-center justify-center text-white"
                  style={{
                    background: "linear-gradient(135deg, #C9302C, #8B0000)",
                    boxShadow: "0 4px 15px rgba(139, 0, 0, 0.4)",
                  }}
                  onClick={() => setIsOpen(false)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  ✕
                </motion.button>

                {/* Paper */}
                <motion.div
                  className="relative mx-auto rounded-2xl p-8 md:p-14"
                  style={{
                    background: "linear-gradient(165deg, #FAF7F2 0%, #F5EFE6 50%, #FAF7F2 100%)",
                    boxShadow: "0 25px 80px rgba(0,0,0,0.25), inset 0 2px 30px rgba(255,255,255,0.6)",
                  }}
                >
                  {/* Decorative corners */}
                  <div className="absolute top-6 left-6 w-16 h-16 border-l-2 border-t-2 border-rose/25 rounded-tl-xl" />
                  <div className="absolute top-6 right-6 w-16 h-16 border-r-2 border-t-2 border-rose/25 rounded-tr-xl" />
                  <div className="absolute bottom-6 left-6 w-16 h-16 border-l-2 border-b-2 border-rose/25 rounded-bl-xl" />
                  <div className="absolute bottom-6 right-6 w-16 h-16 border-r-2 border-b-2 border-rose/25 rounded-br-xl" />

                  {/* Letter content */}
                  <div className="relative z-10">
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 1, delay: 0.3 }}
                    >
                      <p
                        className="font-script text-lg md:text-xl leading-[1.9] whitespace-pre-line"
                        style={{ color: "#3D2A2D" }}
                      >
                        {letterContent}
                      </p>
                      <p
                        className="font-script text-xl md:text-2xl mt-10 text-right whitespace-pre-line"
                        style={{ color: "#8B3A3A" }}
                      >
                        {signature}
                      </p>
                    </motion.div>
                  </div>

                  {/* Floating hearts around the letter */}
                  {[...Array(5)].map((_, i) => (
                    <motion.span
                      key={i}
                      className="absolute text-rose/20 text-xl pointer-events-none"
                      style={{
                        top: `${15 + Math.random() * 70}%`,
                        left: `${5 + Math.random() * 90}%`,
                      }}
                      animate={{
                        y: [-8, 8, -8],
                        rotate: [0, 8, -8, 0],
                        opacity: [0.15, 0.3, 0.15],
                      }}
                      transition={{
                        duration: 4,
                        delay: i * 0.6,
                        repeat: Infinity,
                      }}
                    >
                      ♥
                    </motion.span>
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

export default LoveLetter;
