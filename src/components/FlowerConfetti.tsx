import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";

const FlowerConfetti = () => {
  const [hasTriggered, setHasTriggered] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  const triggerFlowerConfetti = () => {
    if (hasTriggered) return;
    setHasTriggered(true);

    const duration = 5000;
    const animationEnd = Date.now() + duration;
    const colors = ["#E8A5B3", "#F5D0D6", "#D4585F", "#FFFFFF", "#C9A962"];

    const frame = () => {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) return;

      // Left side
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 60,
        origin: { x: 0, y: 0.5 },
        colors,
        shapes: ["circle"],
        gravity: 0.4,
        drift: 1,
        scalar: 1.4,
        ticks: 200,
      });

      // Right side
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 60,
        origin: { x: 1, y: 0.5 },
        colors,
        shapes: ["circle"],
        gravity: 0.4,
        drift: -1,
        scalar: 1.4,
        ticks: 200,
      });

      requestAnimationFrame(frame);
    };

    frame();
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasTriggered) {
            triggerFlowerConfetti();
          }
        });
      },
      { threshold: 0.5 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [hasTriggered]);

  const flowers = ["🌸", "🌺", "🌷", "💮", "🌼", "🌹", "💐", "🏵️"];

  return (
    <section
      ref={sectionRef}
      className="section-container min-h-[60vh] flex items-center justify-center relative"
    >
      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-rose/10 rounded-full blur-[100px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center relative z-10"
      >
        <motion.div
          animate={hasTriggered ? { scale: [1, 1.15, 1] } : {}}
          transition={{ duration: 0.6 }}
          className="text-5xl md:text-7xl mb-8 flex justify-center gap-4"
        >
          <motion.span
            animate={{ y: [0, -8, 0], rotate: [-5, 5, -5] }}
            transition={{ duration: 3, repeat: Infinity, delay: 0 }}
          >
            🌸
          </motion.span>
          <motion.span
            animate={{ y: [0, -10, 0], rotate: [5, -5, 5] }}
            transition={{ duration: 3, repeat: Infinity, delay: 0.2 }}
          >
            💐
          </motion.span>
          <motion.span
            animate={{ y: [0, -8, 0], rotate: [-5, 5, -5] }}
            transition={{ duration: 3, repeat: Infinity, delay: 0.4 }}
          >
            🌹
          </motion.span>
        </motion.div>

        <motion.h2 
          className="heading-elegant text-gradient mb-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          Birthday Flowers for You
        </motion.h2>
        <motion.p 
          className="subheading max-w-md mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          A birthday bouquet, blooming just for you 🎂
        </motion.p>

        {/* Floating petals animation */}
        <div className="relative h-24 mt-10">
          {flowers.map((flower, i) => (
            <motion.span
              key={i}
              className="absolute text-2xl md:text-3xl"
              initial={{ opacity: 0, y: 0 }}
              animate={{
                opacity: [0, 0.8, 0],
                y: [-10, 30],
                x: [(i - 3.5) * 35, (i - 3.5) * 35 + (Math.random() - 0.5) * 20],
                rotate: [0, 180],
              }}
              transition={{
                duration: 4,
                delay: i * 0.4,
                repeat: Infinity,
                repeatDelay: 3,
              }}
              style={{ left: "50%", marginLeft: (i - 3.5) * 35 }}
            >
              {flower}
            </motion.span>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default FlowerConfetti;
