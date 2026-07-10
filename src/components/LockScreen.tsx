import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

// ⚠️ DEV MODE: Set to true to bypass the countdown for testing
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

  const targetDate = new Date("July 11, 2026 00:00:00").getTime();

  const triggerCelebration = useCallback(() => {
    const duration = 6000;
    const animationEnd = Date.now() + duration;
    const colors = ["#e11d48", "#f43f5e", "#fb923c", "#fbbf24", "#fda4af"];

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
        gravity: 0.8,
        scalar: randomInRange(0.9, 1.4),
        ticks: 300,
      });
    }, 200);
  }, []);

  useEffect(() => {
    if (DEV_BYPASS_COUNTDOWN) {
      setShowEnterButton(true);
      return;
    }

    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference <= 0) {
        setIsUnlocked(true);
        triggerCelebration();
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
  }, [targetDate, triggerCelebration]);

  const formatNumber = (num: number) => num.toString().padStart(2, "0");

  const TimeUnit = ({ value, label }: { value: number; label: string }) => (
    <motion.div
      className="flex flex-col items-center"
      initial={{ scale: 0.5, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.6, type: "spring", stiffness: 120 }}
    >
      <div className="relative group">
        {/* Glow ring */}
        <div className="absolute -inset-[2px] rounded-2xl bg-gradient-to-br from-nebula/40 via-twilight/30 to-stardust/40 blur-sm opacity-70 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="relative rounded-2xl bg-[hsl(350_30%_8%/0.8)] backdrop-blur-xl border border-[hsl(var(--nebula)/0.15)] px-5 py-6 md:px-8 md:py-8 min-w-[75px] md:min-w-[110px]">
          <motion.span
            key={value}
            initial={{ rotateX: -90, opacity: 0 }}
            animate={{ rotateX: 0, opacity: 1 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-gradient-gold block text-center"
            style={{ perspective: "500px" }}
          >
            {formatNumber(value)}
          </motion.span>
        </div>
      </div>
      <span className="mt-4 text-[10px] md:text-xs uppercase tracking-[0.3em] text-muted-foreground font-body font-light">
        {label}
      </span>
    </motion.div>
  );

  /* Separator colon */
  const Colon = () => (
    <motion.span
      className="text-3xl md:text-5xl text-nebula/60 font-display self-start mt-6 md:mt-8 mx-1"
      animate={{ opacity: [1, 0.3, 1] }}
      transition={{ duration: 1.2, repeat: Infinity }}
    >
      :
    </motion.span>
  );

  // Floating petal component for lock screen
  const FloatingPetal = ({ index }: { index: number }) => (
    <motion.div
      key={`petal-${index}`}
      className="absolute rounded-full"
      style={{
        width: Math.random() * 12 + 6,
        height: Math.random() * 12 + 6,
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        background: [
          "rgba(225, 29, 72, 0.15)",
          "rgba(244, 114, 182, 0.12)",
          "rgba(251, 191, 146, 0.1)",
          "rgba(253, 164, 175, 0.12)",
        ][index % 4],
        borderRadius: "50% 0 50% 50%",
        transform: `rotate(${Math.random() * 360}deg)`,
      }}
      animate={{
        y: [0, -30, 10, -20, 0],
        x: [0, 15, -10, 5, 0],
        rotate: [0, 45, -30, 60, 0],
        opacity: [0.3, 0.6, 0.4, 0.7, 0.3],
      }}
      transition={{
        duration: Math.random() * 8 + 10,
        repeat: Infinity,
        delay: Math.random() * 5,
      }}
    />
  );

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden"
        style={{
          background:
            "radial-gradient(ellipse at 30% 20%, hsl(346 35% 16%) 0%, hsl(350 30% 6%) 50%, hsl(350 35% 4%) 100%)",
        }}
        exit={{ opacity: 0, scale: 1.1 }}
        transition={{ duration: 1.2 }}
      >
        {/* Rose petal clouds */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[10%] left-[15%] w-[500px] h-[500px] bg-nebula/[0.06] rounded-full blur-[120px]" />
          <div className="absolute bottom-[20%] right-[10%] w-[400px] h-[400px] bg-twilight/[0.05] rounded-full blur-[100px]" />
          <div className="absolute top-[60%] left-[50%] w-[350px] h-[350px] bg-stardust/[0.04] rounded-full blur-[90px]" />
        </div>

        {/* Floating petals instead of stars */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <FloatingPetal key={i} index={i} />
          ))}
        </div>

        {/* Warm firefly particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none flex items-center justify-center">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={`glow-${i}`}
              className="absolute w-2 h-2 rounded-full"
              style={{
                background: i % 2 === 0 ? "hsl(var(--stardust))" : "hsl(var(--nebula))",
                filter: "blur(2px)",
                left: `${20 + i * 15}%`,
                top: `${30 + i * 10}%`,
              }}
              animate={{
                opacity: [0.2, 0.7, 0.2],
                scale: [0.8, 1.4, 0.8],
              }}
              transition={{
                duration: 3 + i,
                repeat: Infinity,
                delay: i * 0.5,
              }}
            />
          ))}
        </div>

        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          {DEV_BYPASS_COUNTDOWN ? (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", damping: 12, stiffness: 100 }}
              className="text-center"
            >
              <motion.p
                className="text-sm text-stardust/80 mb-6 font-body tracking-widest uppercase"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                ✦ Dev Mode Active ✦
              </motion.p>
              <motion.h1
                className="heading-display text-gradient-cosmos mb-6"
                animate={{ scale: [1, 1.02, 1] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                A Sunset Surprise For My Jyothi
              </motion.h1>
              <p className="text-muted-foreground font-body text-lg mb-10 font-light">
                Our love story is ready to unfold
              </p>
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                onClick={onUnlock}
                className="btn-cosmic text-base"
              >
                Open Our Story 🌹
              </motion.button>
            </motion.div>
          ) : !isUnlocked ? (
            <>
              {/* Top label */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="mb-3"
              >
                <span className="text-xs tracking-[0.4em] uppercase text-muted-foreground font-body font-light">
                  ✦ July 11, 2026 ✦
                </span>
              </motion.div>

              {/* Main heading */}
              <motion.h1
                initial={{ opacity: 0, y: -30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.1 }}
                className="heading-display text-gradient-cosmos mb-14"
              >
                Our Anniversary Awaits
              </motion.h1>

              {/* Countdown */}
              <div className="flex flex-wrap items-center justify-center gap-2 md:gap-4 mb-16">
                <TimeUnit value={timeLeft.days} label="Days" />
                <Colon />
                <TimeUnit value={timeLeft.hours} label="Hours" />
                <Colon />
                <TimeUnit value={timeLeft.minutes} label="Minutes" />
                <Colon />
                <TimeUnit value={timeLeft.seconds} label="Seconds" />
              </div>

              {/* Bottom text */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="text-base md:text-lg text-muted-foreground font-body font-light"
              >
                365 days of love is waiting to be celebrated...
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9 }}
                className="text-sm text-muted-foreground/50 mt-3 font-body tracking-widest"
              >
                Unlocks at midnight 🌹
              </motion.p>
            </>
          ) : (
            /* Unlocked State */
            <motion.div
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", dampen: 10, stiffness: 80 }}
              className="text-center"
            >
              {/* Big emoji celebration */}
              <motion.div
                className="text-7xl md:text-9xl mb-8"
                animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                💕
              </motion.div>

              <motion.h1
                className="text-4xl md:text-6xl lg:text-8xl font-display text-gradient-cosmos mb-8"
                animate={{ scale: [1, 1.02, 1] }}
                transition={{ duration: 2.5, repeat: Infinity }}
              >
                Happy 1st Anniversary!
              </motion.h1>

              <motion.p className="text-xl text-muted-foreground mb-10 font-body font-light">
                🌹 One year of beautiful us 🌹
              </motion.p>

              <AnimatePresence>
                {showEnterButton && (
                  <motion.button
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    onClick={onUnlock}
                    className="btn-cosmic text-base"
                  >
                    Open Our Story 🌹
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
