import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

const prizes = [
  { text: "1000 Kisses", emoji: "💋", color: "#D4585F" },
  { text: "Infinite Hugs", emoji: "🤗", color: "#E8A5B3" },
  { text: "Movie Night Date", emoji: "🎬", color: "#C9A962" },
  { text: "Breakfast in Bed", emoji: "🍳", color: "#D4585F" },
  { text: "Love Letter Coming", emoji: "💌", color: "#E8A5B3" },
  { text: "You're My Everything", emoji: "💕", color: "#C9A962" },
  { text: "Long Cuddle Session", emoji: "🥰", color: "#D4585F" },
  { text: "All My Love Forever", emoji: "❤️", color: "#E8A5B3" },
];

const SpinWheel = () => {
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [winner, setWinner] = useState<(typeof prizes)[0] | null>(null);
  const [showModal, setShowModal] = useState(false);

  const spinWheel = () => {
    if (isSpinning) return;

    setIsSpinning(true);
    setShowModal(false);

    // Random number of full rotations (6-9) + random segment
    const fullRotations = (Math.floor(Math.random() * 4) + 6) * 360;
    const segmentAngle = 360 / prizes.length;
    const randomSegment = Math.floor(Math.random() * prizes.length);
    const targetAngle = fullRotations + randomSegment * segmentAngle + segmentAngle / 2;

    setRotation((prev) => prev + targetAngle);

    // Determine winner after spin
    setTimeout(() => {
      const winningIndex = (prizes.length - 1 - randomSegment) % prizes.length;
      setWinner(prizes[winningIndex]);
      setIsSpinning(false);
      setShowModal(true);

      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.5 },
        colors: ["#E8A5B3", "#C9A962", "#D4585F", "#FFFFFF"],
      });
    }, 4500);
  };

  const segmentAngle = 360 / prizes.length;

  return (
    <section className="section-container relative">
      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-rose/5 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-4"
        >
          <span className="text-sm tracking-[0.3em] uppercase text-muted-foreground font-body font-light">
            Birthday Treats
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="heading-elegant text-gradient mb-4"
        >
          Spin Your Birthday Gift
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="subheading mb-12"
        >
          What birthday treat awaits you? 🎁
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="relative inline-block"
        >
          {/* Outer glow */}
          <div className="absolute -inset-6 bg-gradient-to-br from-rose/20 to-gold/20 rounded-full blur-2xl" />

          {/* Pointer */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-3 z-20">
            <div className="w-0 h-0 border-l-[14px] border-r-[14px] border-t-[28px] border-l-transparent border-r-transparent border-t-gold drop-shadow-xl" />
          </div>

          {/* Wheel */}
          <motion.div
            className="relative w-72 h-72 md:w-80 md:h-80 rounded-full border-[3px] border-gold/80 overflow-hidden shadow-2xl"
            style={{ rotate: rotation }}
            animate={{ rotate: rotation }}
            transition={{ duration: 4.5, ease: [0.15, 0.85, 0.25, 1] }}
          >
            <svg viewBox="0 0 200 200" className="w-full h-full">
              {prizes.map((prize, index) => {
                const startAngle = index * segmentAngle - 90;
                const endAngle = startAngle + segmentAngle;
                const startRad = (startAngle * Math.PI) / 180;
                const endRad = (endAngle * Math.PI) / 180;
                const x1 = 100 + 100 * Math.cos(startRad);
                const y1 = 100 + 100 * Math.sin(startRad);
                const x2 = 100 + 100 * Math.cos(endRad);
                const y2 = 100 + 100 * Math.sin(endRad);

                const midAngle = startAngle + segmentAngle / 2;
                const midRad = (midAngle * Math.PI) / 180;
                const textX = 100 + 55 * Math.cos(midRad);
                const textY = 100 + 55 * Math.sin(midRad);

                return (
                  <g key={index}>
                    <path
                      d={`M 100 100 L ${x1} ${y1} A 100 100 0 0 1 ${x2} ${y2} Z`}
                      fill={prize.color}
                      stroke="rgba(255,255,255,0.3)"
                      strokeWidth="0.5"
                    />
                    <text
                      x={textX}
                      y={textY}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fill="white"
                      fontSize="22"
                      transform={`rotate(${midAngle + 90}, ${textX}, ${textY})`}
                    >
                      {prize.emoji}
                    </text>
                  </g>
                );
              })}
            </svg>
          </motion.div>

          {/* Center button */}
          <button
            onClick={spinWheel}
            disabled={isSpinning}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-18 h-18 md:w-20 md:h-20 
                       rounded-full bg-gradient-to-br from-card to-muted text-foreground font-body font-semibold text-sm
                       border-2 border-gold/60 shadow-xl hover:scale-105 transition-all duration-300
                       disabled:opacity-60 disabled:cursor-not-allowed z-10 flex items-center justify-center"
            style={{ width: '72px', height: '72px' }}
          >
            {isSpinning ? (
              <motion.span
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              >
                ✨
              </motion.span>
            ) : (
              "SPIN"
            )}
          </button>
        </motion.div>

        {/* Winner Modal */}
        <AnimatePresence>
          {showModal && winner && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-md p-4"
              onClick={() => setShowModal(false)}
            >
              <motion.div
                initial={{ scale: 0.8, y: 50 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.8, y: 50 }}
                className="card-glass rounded-3xl p-10 max-w-sm w-full text-center relative overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Glow effect */}
                <div className="absolute -inset-4 bg-gradient-to-br from-rose/20 to-gold/20 blur-2xl" />
                
                <div className="relative z-10">
                  <motion.div
                    animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 0.6, repeat: 2 }}
                    className="text-7xl mb-6"
                  >
                    {winner.emoji}
                  </motion.div>
                  <h3 className="font-elegant text-4xl text-gradient mb-4 italic">
                    You Won!
                  </h3>
                  <p className="text-xl text-foreground font-body mb-8">
                    {winner.text}
                  </p>
                  <button
                    onClick={() => setShowModal(false)}
                    className="btn-romantic"
                  >
                    Yay! 💕
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default SpinWheel;
