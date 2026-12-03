import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";
import { loveConfig } from "../config/loveConfig";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  decay: number;
  isHeart: boolean;
  rotation: number;
  vr: number;
}

function drawHeartPath(ctx: CanvasRenderingContext2D, size: number) {
  ctx.beginPath();
  const s = size * 0.55;
  ctx.moveTo(0, s * 0.4);
  ctx.bezierCurveTo(-s, -s * 0.3, -s * 0.55, -s * 1.15, 0, -s * 0.45);
  ctx.bezierCurveTo(s * 0.55, -s * 1.15, s, -s * 0.3, 0, s * 0.4);
  ctx.closePath();
}

export function FinalSurprise() {
  const [choice, setChoice] = useState<"none" | "yes" | "forever" | "think">("none");
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const rafRef = useRef<number | null>(null);

  const isCelebrating = choice === "yes" || choice === "forever";

  const spawnFireworkBurst = (canvas: HTMLCanvasElement, originX: number, originY: number) => {
    const colors = ["#FB7185", "#F43F5E", "#F6D5C6", "#E6B8A2", "#FDA4AF", "#FFF1F2"];
    for (let i = 0; i < 42; i++) {
      const angle = (Math.PI * 2 * i) / 42 + (Math.random() - 0.5) * 0.2;
      const speed = 2.2 + Math.random() * 5.2;
      particlesRef.current.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.2,
        size: 6 + Math.random() * 7,
        color: colors[i % colors.length],
        alpha: 1,
        decay: 0.008 + Math.random() * 0.007,
        isHeart: i % 2 === 0,
        rotation: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.08,
      });
    }
    // Also drop some top confetti
    for (let j = 0; j < 18; j++) {
      particlesRef.current.push({
        x: Math.random() * canvas.width,
        y: -10,
        vx: (Math.random() - 0.5) * 2,
        vy: 1.8 + Math.random() * 2.5,
        size: 7 + Math.random() * 6,
        color: colors[j % colors.length],
        alpha: 0.95,
        decay: 0.0045,
        isHeart: true,
        rotation: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.06,
      });
    }
  };

  useEffect(() => {
    if (!isCelebrating) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // Initial fireworks bursts
    spawnFireworkBurst(canvas, canvas.width * 0.3, canvas.height * 0.38);
    spawnFireworkBurst(canvas, canvas.width * 0.7, canvas.height * 0.32);

    const burstInterval = window.setInterval(() => {
      spawnFireworkBurst(
        canvas,
        canvas.width * (0.2 + Math.random() * 0.6),
        canvas.height * (0.2 + Math.random() * 0.4)
      );
    }, 1600);

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particlesRef.current = particlesRef.current.filter((p) => p.alpha > 0.02);
      for (const p of particlesRef.current) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.045; // Gentle gravity
        p.vx *= 0.99;
        p.rotation += p.vr;
        p.alpha -= p.decay;

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;

        if (p.isHeart) {
          drawHeartPath(ctx, p.size);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.28, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      rafRef.current = requestAnimationFrame(render);
    };

    rafRef.current = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("resize", resize);
      clearInterval(burstInterval);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      particlesRef.current = [];
    };
  }, [isCelebrating]);

  return (
    <section
      id="final-surprise"
      className="relative z-10 flex min-h-screen items-center justify-center overflow-hidden px-5 py-24"
    >
      {/* Heart Confetti & Fireworks Canvas */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 z-20 h-full w-full"
      />

      {/* Dramatic spotlight backdrop */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="h-[32rem] w-[32rem] rounded-full bg-[#7f1d3a]/25 blur-[140px]" />
      </div>

      <div className="relative z-30 mx-auto max-w-3xl text-center">
        <AnimatePresence mode="wait">
          {!isCelebrating ? (
            <motion.div
              key="proposal-question"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.85 }}
              className="glass-love rounded-[2.2rem] px-6 py-12 sm:px-12 sm:py-16"
            >
              <motion.div
                animate={{ scale: [1, 1.12, 1] }}
                transition={{ duration: 2.2, repeat: Infinity }}
                className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full border border-rose-300/35 bg-rose-500/20"
              >
                <Heart className="h-7 w-7 fill-rose-500 text-rose-200" />
              </motion.div>

              <div className="space-y-4">
                {loveConfig.finalSurprise.lines.map((line, idx) => (
                  <motion.p
                    key={line}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: idx * 0.18 }}
                    className={
                      idx === 0
                        ? "font-handwritten text-4xl text-rose-gold sm:text-5xl"
                        : idx === loveConfig.finalSurprise.lines.length - 1
                        ? "font-serif-editorial pt-3 text-2xl font-semibold leading-snug text-champagne sm:text-4xl"
                        : "font-serif-editorial text-xl text-rose-100/85 sm:text-2xl"
                    }
                  >
                    {line}
                  </motion.p>
                ))}
              </div>

              <div className="mt-10 flex flex-col items-center justify-center gap-3.5 sm:flex-row sm:flex-wrap">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setChoice("yes")}
                  className="w-full rounded-full bg-gradient-to-r from-[#9f1239] via-rose-600 to-rose-500 px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_32px_rgba(225,29,72,0.5)] transition sm:w-auto sm:text-base"
                >
                  {loveConfig.finalSurprise.buttons.yes}
                </motion.button>

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setChoice("forever")}
                  className="w-full rounded-full border border-[#f6d8cc]/45 bg-gradient-to-r from-[#5b0e2d] to-[#881337] px-7 py-3.5 text-sm font-semibold text-rose-50 shadow-lg transition sm:w-auto sm:text-base"
                >
                  {loveConfig.finalSurprise.buttons.forever}
                </motion.button>

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setChoice("think")}
                  className="w-full rounded-full border border-rose-200/25 bg-white/5 px-6 py-3.5 text-sm font-medium text-rose-100/85 transition hover:bg-white/10 sm:w-auto sm:text-base"
                >
                  {loveConfig.finalSurprise.buttons.think}
                </motion.button>
              </div>

              <AnimatePresence>
                {choice === "think" && (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-7 rounded-2xl border border-rose-300/25 bg-rose-500/10 px-5 py-4"
                  >
                    <p className="font-note text-xl text-rose-100 sm:text-2xl">
                      {loveConfig.finalSurprise.thinkResponse}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ) : (
            <motion.div
              key="celebration-reveal"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="glass-love rounded-[2.4rem] border-[#f6d8cc]/45 px-6 py-14 shadow-[0_0_80px_rgba(244,63,94,0.35)] sm:px-12 sm:py-16"
            >
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="mx-auto mb-6 inline-flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-rose-500 to-[#7f1d3a] shadow-[0_0_32px_rgba(244,63,94,0.7)]"
              >
                <Sparkles className="h-8 w-8 text-[#fff1f2]" />
              </motion.div>

              <h2 className="font-serif-editorial text-4xl font-bold tracking-wider text-champagne sm:text-6xl">
                {loveConfig.finalSurprise.celebration.coupleTitle}
              </h2>

              <p className="font-serif-editorial mt-5 text-2xl font-semibold tracking-wide text-[#f6d8cc] sm:text-3xl">
                {loveConfig.finalSurprise.celebration.promise}
              </p>

              <p className="font-handwritten mt-4 text-4xl text-rose-gold sm:text-5xl">
                {loveConfig.finalSurprise.celebration.foreverLine}
              </p>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => setChoice("none")}
                  className="rounded-full border border-rose-200/20 bg-white/5 px-5 py-2 text-xs text-rose-200/75 transition hover:bg-white/10 hover:text-white"
                >
                  Replay Moment
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
