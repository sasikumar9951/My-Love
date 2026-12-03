import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, RotateCcw, Sparkles } from "lucide-react";
import { loveConfig } from "../config/loveConfig";

const HOLD_DURATION_MS = loveConfig.holdMyHeart.holdSeconds * 1000;

export function HoldMyHeart() {
  const [isHolding, setIsHolding] = useState(false);
  const [progress, setProgress] = useState(0); // 0 to 1
  const [unlocked, setUnlocked] = useState(false);
  const [releasedEarly, setReleasedEarly] = useState(false);

  const startTimeRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isHolding || unlocked) return;

    startTimeRef.current = performance.now();

    const tick = (now: number) => {
      if (startTimeRef.current === null) return;
      const elapsed = now - startTimeRef.current;
      const ratio = Math.min(1, elapsed / HOLD_DURATION_MS);
      setProgress(ratio);

      if (ratio >= 1) {
        setUnlocked(true);
        setIsHolding(false);
        setReleasedEarly(false);
        return;
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [isHolding, unlocked]);

  const startHold = () => {
    if (unlocked) return;
    setReleasedEarly(false);
    setIsHolding(true);
  };

  const stopHold = () => {
    if (unlocked) return;
    if (isHolding) {
      setIsHolding(false);
      if (progress > 0.04 && progress < 1) {
        setReleasedEarly(true);
      }
      setProgress(0);
    }
  };

  const radius = 84;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - progress);
  const secondsElapsed = (progress * loveConfig.holdMyHeart.holdSeconds).toFixed(1);

  return (
    <section id="hold-my-heart" className="relative z-10 px-5 py-20 sm:py-28">
      <div className="mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="glass-love relative overflow-hidden rounded-[2.2rem] px-6 py-12 text-center sm:px-10 sm:py-16"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-rose-300/20 bg-rose-500/10 px-4 py-1 text-xs uppercase tracking-[0.25em] text-rose-200">
            <Heart className="h-3.5 w-3.5 fill-rose-400 text-rose-400" />
            Heartbeat Connection
          </span>
          <h2 className="font-serif-editorial mt-4 text-4xl font-semibold text-champagne sm:text-5xl">
            {loveConfig.holdMyHeart.heading}
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-rose-100/75 sm:text-base">
            {loveConfig.holdMyHeart.subheading}
          </p>

          <AnimatePresence mode="wait">
            {!unlocked ? (
              <motion.div
                key="holding-stage"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                className="mt-10 flex flex-col items-center"
              >
                <div className="relative flex h-52 w-52 items-center justify-center">
                  {/* Ambient pulse aura */}
                  <motion.div
                    className="pointer-events-none absolute inset-3 rounded-full bg-rose-500/25 blur-2xl"
                    animate={
                      isHolding
                        ? { scale: [1, 1.32, 1], opacity: [0.55, 0.95, 0.55] }
                        : { scale: [0.95, 1.08, 0.95], opacity: [0.3, 0.55, 0.3] }
                    }
                    transition={{
                      duration: isHolding ? 0.65 : 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />

                  {/* Circular progress ring */}
                  <svg
                    viewBox="0 0 200 200"
                    className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
                  >
                    <circle
                      cx="100"
                      cy="100"
                      r={radius}
                      fill="none"
                      stroke="rgba(251, 113, 133, 0.16)"
                      strokeWidth="6"
                    />
                    <circle
                      cx="100"
                      cy="100"
                      r={radius}
                      fill="none"
                      stroke="url(#holdRingGrad)"
                      strokeWidth="6"
                      strokeLinecap="round"
                      strokeDasharray={circumference}
                      strokeDashoffset={strokeDashoffset}
                    />
                    <defs>
                      <linearGradient id="holdRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#FB7185" />
                        <stop offset="100%" stopColor="#FCE7DF" />
                      </linearGradient>
                    </defs>
                  </svg>

                  {/* Press-and-hold interactive heart button */}
                  <motion.button
                    type="button"
                    onPointerDown={startHold}
                    onPointerUp={stopHold}
                    onPointerLeave={stopHold}
                    onPointerCancel={stopHold}
                    onKeyDown={(e) => {
                      if ((e.key === " " || e.key === "Enter") && !isHolding) {
                        e.preventDefault();
                        startHold();
                      }
                    }}
                    onKeyUp={(e) => {
                      if (e.key === " " || e.key === "Enter") {
                        stopHold();
                      }
                    }}
                    onContextMenu={(e) => e.preventDefault()}
                    animate={
                      isHolding
                        ? { scale: [1, 1.18, 0.98, 1.14, 1] }
                        : { scale: [1, 1.06, 1] }
                    }
                    transition={{
                      duration: isHolding ? 0.72 : 2.1,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    aria-label="Press and hold my heart for 5 seconds"
                    className="touch-none select-none relative z-10 flex h-32 w-32 cursor-pointer flex-col items-center justify-center rounded-full border border-[#f6d8cc]/40 bg-gradient-to-br from-[#881337] via-rose-600 to-[#4c0519] text-white shadow-[0_0_35px_rgba(244,63,94,0.55)] focus:outline-none"
                  >
                    <Heart className="h-12 w-12 fill-[#ffe4e6] text-[#ffe4e6]" />
                    <span className="mt-1 text-xs font-semibold tracking-wider text-rose-100">
                      {isHolding
                        ? `${secondsElapsed}s / ${loveConfig.holdMyHeart.holdSeconds}s`
                        : "HOLD"}
                    </span>
                  </motion.button>
                </div>

                <p className="mt-5 text-sm font-medium text-rose-100/90">
                  {isHolding
                    ? loveConfig.holdMyHeart.promptHolding
                    : releasedEarly
                    ? loveConfig.holdMyHeart.promptEarlyRelease
                    : loveConfig.holdMyHeart.promptIdle}
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="heart-unlocked"
                initial={{ opacity: 0, scale: 0.88, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="mt-10 flex flex-col items-center"
              >
                <motion.div
                  animate={{ scale: [1, 1.15, 1] }}
                  transition={{ duration: 1.6, repeat: Infinity }}
                  className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-rose-500 to-[#7f1d3a] shadow-[0_0_45px_rgba(244,63,94,0.75)]"
                >
                  <Sparkles className="h-9 w-9 text-rose-50" />
                </motion.div>

                <p className="font-handwritten mt-6 max-w-xl text-3xl leading-snug text-rose-gold sm:text-4xl">
                  "{loveConfig.holdMyHeart.revealMessage}"
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setUnlocked(false);
                    setProgress(0);
                    setReleasedEarly(false);
                  }}
                  className="mt-7 inline-flex items-center gap-1.5 rounded-full border border-rose-200/20 bg-white/5 px-4 py-1.5 text-xs text-rose-200/80 transition hover:bg-white/10 hover:text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Hold Again
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
