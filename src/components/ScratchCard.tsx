import { useRef, useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";

const ScratchCard = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isRevealed, setIsRevealed] = useState(false);
  const [isScratching, setIsScratching] = useState(false);
  const [scratchPercentage, setScratchPercentage] = useState(0);

  const initCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set canvas size - use offsetWidth/Height with fallbacks for when not visible
    const width = canvas.offsetWidth || canvas.clientWidth || 340;
    const height = canvas.offsetHeight || canvas.clientHeight || 420;

    // Don't initialize if dimensions are 0
    if (width === 0 || height === 0) return;

    canvas.width = width;
    canvas.height = height;

    // Create elegant gradient cover
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    gradient.addColorStop(0, "#C9A962");
    gradient.addColorStop(0.3, "#E8D5A8");
    gradient.addColorStop(0.5, "#C9A962");
    gradient.addColorStop(0.7, "#E8D5A8");
    gradient.addColorStop(1, "#C9A962");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Add shimmer effect
    ctx.fillStyle = "rgba(255, 255, 255, 0.25)";
    for (let i = 0; i < 25; i++) {
      ctx.beginPath();
      ctx.arc(
        Math.random() * canvas.width,
        Math.random() * canvas.height,
        Math.random() * 25 + 8,
        0,
        Math.PI * 2
      );
      ctx.fill();
    }

    // Add text
    ctx.fillStyle = "#1a0d0d";
    ctx.font = "bold 20px 'Outfit', sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("✨ Scratch Here ✨", canvas.width / 2, canvas.height / 2);
  }, []);

  useEffect(() => {
    // Use a small delay to ensure canvas has proper dimensions after mount
    const timeoutId = setTimeout(() => {
      requestAnimationFrame(() => {
        initCanvas();
      });
    }, 100);

    // Reinit on resize
    const handleResize = () => {
      requestAnimationFrame(() => {
        initCanvas();
      });
    };
    window.addEventListener('resize', handleResize);

    // Use Intersection Observer to init canvas when it becomes visible
    const canvas = canvasRef.current;
    let observer: IntersectionObserver | null = null;

    if (canvas) {
      observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            // Canvas is now visible, reinitialize it
            requestAnimationFrame(() => {
              initCanvas();
            });
          }
        });
      }, { threshold: 0.1 });

      observer.observe(canvas);
    }

    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener('resize', handleResize);
      if (observer && canvas) {
        observer.unobserve(canvas);
      }
    };
  }, [initCanvas]);

  const getCoordinates = (e: React.MouseEvent | React.TouchEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };

    const rect = canvas.getBoundingClientRect();

    if ("touches" in e) {
      return {
        x: e.touches[0].clientX - rect.left,
        y: e.touches[0].clientY - rect.top,
      };
    }
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const scratch = (e: React.MouseEvent | React.TouchEvent) => {
    if (isRevealed) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const { x, y } = getCoordinates(e);

    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 30, 0, Math.PI * 2);
    ctx.fill();

    // Calculate scratch percentage
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    let transparent = 0;
    for (let i = 3; i < imageData.data.length; i += 4) {
      if (imageData.data[i] === 0) transparent++;
    }
    const percentage = (transparent / (imageData.data.length / 4)) * 100;
    setScratchPercentage(percentage);

    if (percentage > 55 && !isRevealed) {
      setIsRevealed(true);
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 },
        colors: ["#E8A5B3", "#C9A962", "#D4585F", "#FFFFFF"],
      });
    }
  };

  const handleMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (isScratching) {
      scratch(e);
    }
  };

  return (
    <section className="section-container relative">
      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-gold/10 rounded-full blur-[100px]" />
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
            A Birthday Memory
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="heading-elegant text-gradient mb-4"
        >
          Scratch to Reveal
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="subheading mb-10"
        >
          Use your finger or mouse to scratch!
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="relative inline-block w-[300px] h-[380px] md:w-[340px] md:h-[420px] rounded-3xl overflow-hidden"
        >
          {/* Glow effect */}
          <div className="absolute -inset-2 bg-gradient-to-br from-rose/30 to-gold/30 rounded-3xl blur-lg -z-10" />

          {/* Hidden image layer */}
          <img
            src="/couple.jpg"
            alt="Our special moment"
            className="absolute inset-0 w-full h-full object-cover rounded-3xl"
          />

          {/* Overlay message that appears after reveal */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: isRevealed ? 1 : 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6 z-10"
          >
            <p className="text-xl font-elegant text-white text-center italic">
              Happy Birthday, gorgeous! 🎂😍
            </p>
          </motion.div>

          {/* Scratch layer - must be on top */}
          <canvas
            ref={canvasRef}
            style={{ touchAction: "none" }}
            className={`absolute inset-0 w-full h-full cursor-crosshair transition-opacity duration-700 rounded-3xl z-20 ${isRevealed ? "opacity-0 pointer-events-none" : "opacity-100"
              }`}
            onMouseDown={() => setIsScratching(true)}
            onMouseUp={() => setIsScratching(false)}
            onMouseLeave={() => setIsScratching(false)}
            onMouseMove={handleMove}
            onTouchStart={(e) => {
              e.preventDefault();
              setIsScratching(true);
            }}
            onTouchEnd={() => setIsScratching(false)}
            onTouchMove={(e) => {
              e.preventDefault();
              handleMove(e);
            }}
          />
        </motion.div>

        {!isRevealed && scratchPercentage > 0 && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-muted-foreground mt-6 text-sm font-body"
          >
            {Math.round(scratchPercentage)}% revealed... keep scratching! 💕
          </motion.p>
        )}
      </div>
    </section>
  );
};

export default ScratchCard;
