import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

const prizes = [
  { text: "Weekend Getaway Together", emoji: "🏖️", color: "#e11d48" },
  { text: "Cook Your Favorite Meal", emoji: "🍳", color: "#f59e0b" },
  { text: "1000 More Coffee Dates", emoji: "☕", color: "#ec4899" },
  { text: "Surprise Love Letter", emoji: "💌", color: "#e11d48" },
  { text: "Movie Marathon Night", emoji: "🎬", color: "#f59e0b" },
  { text: "Late Night Long Drive", emoji: "🚗", color: "#ec4899" },
  { text: "Infinite Ummahs Forever", emoji: "💋", color: "#e11d48" },
  { text: "All My Love, Always", emoji: "❤️", color: "#f59e0b" },
];

const CosmicWheel = () => {
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [winner, setWinner] = useState<(typeof prizes)[0] | null>(null);
  const [showModal, setShowModal] = useState(false);

  const spinWheel = () => {
    if (isSpinning) return;
    setIsSpinning(true);
    setShowModal(false);
    const fullRotations = (Math.floor(Math.random() * 4) + 6) * 360;
    const segAngle = 360 / prizes.length;
    const randomSeg = Math.floor(Math.random() * prizes.length);
    const target = fullRotations + randomSeg * segAngle + segAngle / 2;
    setRotation((prev) => prev + target);
    setTimeout(() => {
      const idx = (prizes.length - 1 - randomSeg) % prizes.length;
      setWinner(prizes[idx]);
      setIsSpinning(false);
      setShowModal(true);
      confetti({ particleCount: 120, spread: 80, origin: { y: 0.5 }, colors: ["#e11d48", "#f59e0b", "#ec4899", "#fda4af"] });
    }, 4500);
  };

  const segAngle = 360 / prizes.length;

  return (
    <section className="section-container relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-nebula/[0.04] rounded-full blur-[100px]" />
      </div>
      <div className="max-w-xl mx-auto text-center relative z-10">
        <motion.div initial={{ opacity: 0, y: -20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mb-4">
          <span className="text-xs tracking-[0.4em] uppercase text-muted-foreground font-body font-light">✦ Anniversary Promises ✦</span>
        </motion.div>
        <motion.h2 initial={{ opacity: 0, y: -20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }} className="heading-display text-gradient-cosmos mb-4">Spin for a Promise from Me</motion.h2>
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }} className="subheading mb-12">Every spin is a promise I'll keep forever 🌹</motion.p>

        <motion.div initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.3 }} className="relative inline-block">
          <div className="absolute -inset-6 bg-gradient-to-br from-nebula/15 to-stardust/15 rounded-full blur-2xl" />
          {/* Pointer */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-3 z-20">
            <div className="w-0 h-0 border-l-[14px] border-r-[14px] border-t-[28px] border-l-transparent border-r-transparent border-t-stardust drop-shadow-xl" />
          </div>
          {/* Wheel */}
          <motion.div className="relative w-72 h-72 md:w-80 md:h-80 rounded-full border-[3px] border-nebula/60 overflow-hidden shadow-2xl"
            style={{ rotate: rotation }} animate={{ rotate: rotation }} transition={{ duration: 4.5, ease: [0.15, 0.85, 0.25, 1] }}
          >
            <svg viewBox="0 0 200 200" className="w-full h-full">
              {prizes.map((prize, i) => {
                const startA = i * segAngle - 90;
                const endA = startA + segAngle;
                const sr = (startA * Math.PI) / 180;
                const er = (endA * Math.PI) / 180;
                const x1 = 100 + 100 * Math.cos(sr);
                const y1 = 100 + 100 * Math.sin(sr);
                const x2 = 100 + 100 * Math.cos(er);
                const y2 = 100 + 100 * Math.sin(er);
                const midA = startA + segAngle / 2;
                const mr = (midA * Math.PI) / 180;
                const tx = 100 + 55 * Math.cos(mr);
                const ty = 100 + 55 * Math.sin(mr);
                return (
                  <g key={i}>
                    <path d={`M 100 100 L ${x1} ${y1} A 100 100 0 0 1 ${x2} ${y2} Z`} fill={prize.color} stroke="rgba(255,255,255,0.15)" strokeWidth="0.5" />
                    <text x={tx} y={ty} textAnchor="middle" dominantBaseline="middle" fill="white" fontSize="22" transform={`rotate(${midA + 90}, ${tx}, ${ty})`}>{prize.emoji}</text>
                  </g>
                );
              })}
            </svg>
          </motion.div>
          {/* Center */}
          <button onClick={spinWheel} disabled={isSpinning}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[72px] h-[72px] rounded-full bg-gradient-to-br from-card to-muted text-foreground font-body font-semibold text-sm border-2 border-nebula/50 shadow-xl hover:scale-105 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed z-10 flex items-center justify-center"
          >
            {isSpinning ? <motion.span animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }}>🌹</motion.span> : "SPIN"}
          </button>
        </motion.div>

        {/* Winner modal */}
        <AnimatePresence>
          {showModal && winner && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-md p-4" onClick={() => setShowModal(false)}>
              <motion.div initial={{ scale: 0.8, y: 50 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.8, y: 50 }}
                className="card-glass-vivid rounded-3xl p-10 max-w-sm w-full text-center relative overflow-hidden" onClick={(e) => e.stopPropagation()}>
                <div className="absolute -inset-4 bg-gradient-to-br from-nebula/15 to-stardust/15 blur-2xl" />
                <div className="relative z-10">
                  <motion.div animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }} transition={{ duration: 0.6, repeat: 2 }} className="text-7xl mb-6">{winner.emoji}</motion.div>
                  <h3 className="font-display text-4xl text-gradient-cosmos mb-4 italic">My Promise!</h3>
                  <p className="text-xl text-foreground font-body mb-8">{winner.text}</p>
                  <button onClick={() => setShowModal(false)} className="btn-cosmic">I love it! ❤️</button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default CosmicWheel;
