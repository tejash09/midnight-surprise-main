import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

// ⚠️ DEV MODE: Set to true to bypass the countdown for testing
// Change this to false before deploying for the actual midnight reveal
const DEV_BYPASS_COUNTDOWN = false;

interface LockScreenProps {
  onUnlock: () => void;
}

const LockScreen = ({ onUnlock }: LockScreenProps) => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [showEnterButton, setShowEnterButton] = useState(false);


  const targetDate = new Date("January 1, 2026 00:00:00").getTime();

  const triggerConfetti = useCallback(() => {
    const duration = 6000;
    const animationEnd = Date.now() + duration;
    const colors = ["#FFD700", "#E8A5B3", "#D4585F", "#FFFFFF", "#F5E6D3"];

    const randomInRange = (min: number, max: number) =>
      Math.random() * (max - min) + min;

    const interval = setInterval(() => {
      const timeRemaining = animationEnd - Date.now();

      if (timeRemaining <= 0) {
        clearInterval(interval);
        setShowEnterButton(true);
        return;
      }

      const particleCount = 15 * (timeRemaining / duration);

      confetti({
        particleCount,
        startVelocity: 35,
        spread: 360,
        origin: {
          x: randomInRange(0.1, 0.9),
          y: Math.random() - 0.2,
        },
        colors,
        shapes: ["circle", "square"],
        gravity: 0.9,
        scalar: randomInRange(0.9, 1.3),
        ticks: 300,
      });
    }, 200);
  }, []);

  useEffect(() => {
    // Dev bypass mode - immediately unlock
    if (DEV_BYPASS_COUNTDOWN) {
      setShowEnterButton(true);
      return;
    }

    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference <= 0) {
        setIsUnlocked(true);
        triggerConfetti();
        return { days: 0, hours: 0, minutes: 0, seconds: 0 };
      }

      return {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor(
          (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
        ),
        minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((difference % (1000 * 60)) / 1000),
      };
    };

    setTimeLeft(calculateTimeLeft());

    const timer = setInterval(() => {
      const newTimeLeft = calculateTimeLeft();
      setTimeLeft(newTimeLeft);
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate, triggerConfetti]);

  const formatNumber = (num: number) => num.toString().padStart(2, "0");

  const TimeBox = ({ value, label }: { value: number; label: string }) => (
    <motion.div
      className="flex flex-col items-center"
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-br from-rose/30 to-gold/30 rounded-2xl blur-lg group-hover:blur-xl transition-all duration-300 opacity-60" />
        <div className="relative card-glass rounded-2xl p-5 md:p-7 min-w-[80px] md:min-w-[110px]">
          <motion.span
            key={value}
            initial={{ rotateX: -90, opacity: 0 }}
            animate={{ rotateX: 0, opacity: 1 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="text-4xl md:text-6xl lg:text-7xl font-elegant font-semibold text-gradient-gold block text-center"
            style={{ perspective: "500px" }}
          >
            {formatNumber(value)}
          </motion.span>
        </div>
      </div>
      <span className="mt-4 text-xs md:text-sm uppercase tracking-[0.25em] text-muted-foreground font-body font-light">
        {label}
      </span>
    </motion.div>
  );

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden"
        style={{
          background:
            "radial-gradient(ellipse at center, hsl(345 30% 12%) 0%, hsl(345 25% 8%) 50%, hsl(345 20% 5%) 100%)",
        }}
        exit={{ opacity: 0, scale: 1.05 }}
        transition={{ duration: 1 }}
      >
        {/* Ambient glow effects */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-rose/10 rounded-full blur-[100px]" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gold/10 rounded-full blur-[80px]" />
        </div>

        {/* Floating hearts in lock screen */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute"
              initial={{
                x: Math.random() * (typeof window !== "undefined" ? window.innerWidth : 1000),
                y: typeof window !== "undefined" ? window.innerHeight + 50 : 800,
              }}
              animate={{
                y: -100,
                x: `+=${Math.sin(i) * 80}`,
              }}
              transition={{
                duration: Math.random() * 12 + 12,
                repeat: Infinity,
                delay: Math.random() * 6,
                ease: "linear",
              }}
              style={{ fontSize: Math.random() * 16 + 12 }}
            >
              <span className="text-rose/40">♥</span>
            </motion.div>
          ))}
        </div>

        {/* Twinkling stars */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={`star-${i}`}
              className="absolute w-1 h-1 bg-cream/60 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                opacity: [0.2, 0.8, 0.2],
                scale: [0.8, 1.2, 0.8],
              }}
              transition={{
                duration: Math.random() * 3 + 2,
                repeat: Infinity,
                delay: Math.random() * 3,
              }}
            />
          ))}
        </div>

        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          {DEV_BYPASS_COUNTDOWN ? (
            // Dev mode - show enter button immediately
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", damping: 12, stiffness: 100 }}
              className="text-center"
            >
              <motion.p
                className="text-sm text-gold/80 mb-6 font-body tracking-widest uppercase"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                ✨ Dev Mode Active ✨
              </motion.p>
              <motion.h1
                className="heading-elegant text-gradient mb-6"
                animate={{
                  scale: [1, 1.02, 1],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                }}
              >
                A Special Surprise Awaits
              </motion.h1>
              <p className="text-muted-foreground font-body text-lg mb-10 font-light">
                Your romantic journey is ready to begin
              </p>
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                onClick={onUnlock}
                className="btn-romantic text-lg"
              >
                Open Your Surprise 💝
              </motion.button>
            </motion.div>
          ) : !isUnlocked ? (
            <>
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="mb-2"
              >
                <span className="text-sm tracking-[0.3em] uppercase text-muted-foreground font-body font-light">
                  New Year 2026
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: -30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="heading-elegant text-gradient mb-12"
              >
                Something Special Awaits
              </motion.h1>

              <div className="flex flex-wrap justify-center gap-4 md:gap-8 mb-14">
                <TimeBox value={timeLeft.days} label="Days" />
                <TimeBox value={timeLeft.hours} label="Hours" />
                <TimeBox value={timeLeft.minutes} label="Minutes" />
                <TimeBox value={timeLeft.seconds} label="Seconds" />
              </div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="text-lg md:text-xl text-muted-foreground font-body font-light"
              >
                Something special is waiting for you...
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="text-sm text-muted-foreground/70 mt-3 font-body tracking-wider"
              >
                Opens at midnight ✨
              </motion.p>
            </>
          ) : (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", damping: 12, stiffness: 100 }}
              className="text-center"
            >
              <motion.h1
                className="text-4xl md:text-6xl lg:text-8xl font-elegant text-gradient mb-10"
                animate={{
                  scale: [1, 1.03, 1],
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                }}
              >
                HAPPY NEW YEAR 2026!
              </motion.h1>

              <motion.p className="text-xl text-muted-foreground mb-8 font-body font-light">
                🎉 A new chapter begins 🎉
              </motion.p>

              <AnimatePresence>
                {showEnterButton && (
                  <motion.button
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    onClick={onUnlock}
                    className="btn-romantic text-lg"
                  >
                    Open Your Surprise 💝
                  </motion.button>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default LockScreen;
