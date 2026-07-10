import { useRef, useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";

const GiftReveal = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isRevealed, setIsRevealed] = useState(false);
  const [isScratching, setIsScratching] = useState(false);
  const [scratchPct, setScratchPct] = useState(0);

  const initCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const w = canvas.offsetWidth || 340;
    const h = canvas.offsetHeight || 420;
    if (w === 0 || h === 0) return;
    canvas.width = w;
    canvas.height = h;

    // Rose gradient cover — warm pink/gold tones
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, "#e11d48");
    grad.addColorStop(0.3, "#f43f5e");
    grad.addColorStop(0.5, "#fb7185");
    grad.addColorStop(0.7, "#fda4af");
    grad.addColorStop(1, "#e11d48");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Shimmer particles
    ctx.fillStyle = "rgba(255,255,255,0.15)";
    for (let i = 0; i < 30; i++) {
      ctx.beginPath();
      ctx.arc(Math.random() * w, Math.random() * h, Math.random() * 20 + 5, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = "#fef2f2";
    ctx.font = "bold 18px 'Plus Jakarta Sans', sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("🌹 Scratch to Reveal 🌹", w / 2, h / 2);
  }, []);

  useEffect(() => {
    const tid = setTimeout(() => requestAnimationFrame(initCanvas), 100);
    const onResize = () => requestAnimationFrame(initCanvas);
    window.addEventListener("resize", onResize);
    const canvas = canvasRef.current;
    let obs: IntersectionObserver | null = null;
    if (canvas) {
      obs = new IntersectionObserver((entries) => { entries.forEach((e) => { if (e.isIntersecting) requestAnimationFrame(initCanvas); }); }, { threshold: 0.1 });
      obs.observe(canvas);
    }
    return () => { clearTimeout(tid); window.removeEventListener("resize", onResize); if (obs && canvas) obs.unobserve(canvas); };
  }, [initCanvas]);

  const getCoords = (e: React.MouseEvent | React.TouchEvent) => {
    const c = canvasRef.current;
    if (!c) return { x: 0, y: 0 };
    const r = c.getBoundingClientRect();
    if ("touches" in e) return { x: e.touches[0].clientX - r.left, y: e.touches[0].clientY - r.top };
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  const scratch = (e: React.MouseEvent | React.TouchEvent) => {
    if (isRevealed) return;
    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    const { x, y } = getCoords(e);
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 28, 0, Math.PI * 2);
    ctx.fill();
    const imgData = ctx.getImageData(0, 0, c.width, c.height);
    let trans = 0;
    for (let i = 3; i < imgData.data.length; i += 4) { if (imgData.data[i] === 0) trans++; }
    const pct = (trans / (imgData.data.length / 4)) * 100;
    setScratchPct(pct);
    if (pct > 55 && !isRevealed) {
      setIsRevealed(true);
      confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 }, colors: ["#e11d48", "#f59e0b", "#ec4899", "#fda4af"] });
    }
  };

  const onMove = (e: React.MouseEvent | React.TouchEvent) => { if (isScratching) scratch(e); };

  return (
    <section className="section-container relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-nebula/[0.06] rounded-full blur-[100px]" />
      </div>
      <div className="max-w-xl mx-auto text-center relative z-10">
        <motion.div initial={{ opacity: 0, y: -20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mb-4">
          <span className="text-xs tracking-[0.4em] uppercase text-muted-foreground font-body font-light">✦ A Special Memory ✦</span>
        </motion.div>
        <motion.h2 initial={{ opacity: 0, y: -20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }} className="heading-display text-gradient-cosmos mb-4">Scratch to Unwrap</motion.h2>
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }} className="subheading mb-10">Use your finger or mouse!</motion.p>
        <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.3 }}
          className="relative inline-block w-[300px] h-[380px] md:w-[340px] md:h-[420px] rounded-3xl overflow-hidden"
        >
          <div className="absolute -inset-2 bg-gradient-to-br from-nebula/30 to-stardust/30 rounded-3xl blur-lg -z-10" />
          <img src="/couple.jpg" alt="Our special moment" className="absolute inset-0 w-full h-full object-cover rounded-3xl" />
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: isRevealed ? 1 : 0 }} transition={{ duration: 0.5, delay: 0.3 }}
            className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6 z-10"
          >
            <p className="text-xl font-display text-white text-center italic">My favorite person in the world 💕</p>
          </motion.div>
          <canvas ref={canvasRef} style={{ touchAction: "none" }}
            className={`absolute inset-0 w-full h-full cursor-crosshair transition-opacity duration-700 rounded-3xl z-20 ${isRevealed ? "opacity-0 pointer-events-none" : "opacity-100"}`}
            onMouseDown={() => setIsScratching(true)} onMouseUp={() => setIsScratching(false)} onMouseLeave={() => setIsScratching(false)} onMouseMove={onMove}
            onTouchStart={(e) => { e.preventDefault(); setIsScratching(true); }} onTouchEnd={() => setIsScratching(false)} onTouchMove={(e) => { e.preventDefault(); onMove(e); }}
          />
        </motion.div>
        {!isRevealed && scratchPct > 0 && (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-muted-foreground mt-6 text-sm font-body">{Math.round(scratchPct)}% revealed... keep going! 💕</motion.p>
        )}
      </div>
    </section>
  );
};

export default GiftReveal;
