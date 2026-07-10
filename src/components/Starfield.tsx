import { useEffect, useRef } from "react";

const PetalField = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    interface Particle {
      x: number;
      y: number;
      size: number;
      speedY: number;
      speedX: number;
      rotation: number;
      rotationSpeed: number;
      opacity: number;
      type: "petal" | "firefly";
      color: string;
      wobblePhase: number;
    }

    const particles: Particle[] = [];
    const petalColors = [
      "rgba(225, 29, 72, 0.5)",   // rose-600
      "rgba(244, 114, 182, 0.4)", // pink-400
      "rgba(251, 191, 146, 0.35)", // peach
      "rgba(253, 164, 175, 0.4)", // rose-300
      "rgba(252, 231, 243, 0.3)", // pink-100
    ];
    const fireflyColors = [
      "rgba(251, 191, 36, 0.6)",  // warm amber
      "rgba(253, 224, 71, 0.5)",  // yellow-300
      "rgba(251, 146, 60, 0.4)",  // orange-400
    ];

    // Create petals
    for (let i = 0; i < 35; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 8 + 4,
        speedY: Math.random() * 0.3 + 0.15,
        speedX: Math.random() * 0.4 - 0.2,
        rotation: Math.random() * 360,
        rotationSpeed: Math.random() * 1.5 - 0.75,
        opacity: Math.random() * 0.4 + 0.2,
        type: "petal",
        color: petalColors[Math.floor(Math.random() * petalColors.length)],
        wobblePhase: Math.random() * Math.PI * 2,
      });
    }

    // Create fireflies
    for (let i = 0; i < 15; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 3 + 1,
        speedY: Math.random() * 0.2 - 0.1,
        speedX: Math.random() * 0.2 - 0.1,
        rotation: 0,
        rotationSpeed: 0,
        opacity: Math.random() * 0.6 + 0.2,
        type: "firefly",
        color: fireflyColors[Math.floor(Math.random() * fireflyColors.length)],
        wobblePhase: Math.random() * Math.PI * 2,
      });
    }

    let time = 0;
    const drawPetal = (p: Particle) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.globalAlpha = p.opacity;
      ctx.fillStyle = p.color;

      // Draw a petal shape
      ctx.beginPath();
      ctx.moveTo(0, -p.size);
      ctx.bezierCurveTo(p.size * 0.8, -p.size * 0.5, p.size * 0.6, p.size * 0.5, 0, p.size);
      ctx.bezierCurveTo(-p.size * 0.6, p.size * 0.5, -p.size * 0.8, -p.size * 0.5, 0, -p.size);
      ctx.fill();
      ctx.restore();
    };

    const drawFirefly = (p: Particle) => {
      ctx.save();
      ctx.globalAlpha = p.opacity * (0.5 + 0.5 * Math.sin(time * 0.02 + p.wobblePhase));
      
      // Glow effect
      const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 4);
      gradient.addColorStop(0, p.color);
      gradient.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * 4, 0, Math.PI * 2);
      ctx.fill();

      // Core
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      time++;

      particles.forEach((p) => {
        if (p.type === "petal") {
          p.y += p.speedY;
          p.x += p.speedX + Math.sin(time * 0.008 + p.wobblePhase) * 0.3;
          p.rotation += p.rotationSpeed;

          if (p.y > canvas.height + 20) {
            p.y = -20;
            p.x = Math.random() * canvas.width;
          }
          if (p.x < -20) p.x = canvas.width + 20;
          if (p.x > canvas.width + 20) p.x = -20;

          drawPetal(p);
        } else {
          p.x += Math.sin(time * 0.01 + p.wobblePhase) * 0.5;
          p.y += Math.cos(time * 0.008 + p.wobblePhase) * 0.3;

          if (p.x < 0) p.x = canvas.width;
          if (p.x > canvas.width) p.x = 0;
          if (p.y < 0) p.y = canvas.height;
          if (p.y > canvas.height) p.y = 0;

          drawFirefly(p);
        }
      });

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 pointer-events-none"
      style={{ opacity: 0.7 }}
    />
  );
};

export default PetalField;
