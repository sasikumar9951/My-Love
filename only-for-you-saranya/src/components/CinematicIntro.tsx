import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, RotateCcw } from "lucide-react";
import { loveConfig } from "../config/loveConfig";

export function CinematicIntro() {
  const lines = loveConfig.cinematicIntro.lines;
  const [visibleCount, setVisibleCount] = useState(1);
  const [showCouple, setShowCouple] = useState(false);

  const runSequence = () => {
    setVisibleCount(1);
    setShowCouple(false);
  };

  useEffect(() => {
    if (visibleCount < lines.length) {
      const t = window.setTimeout(() => {
        setVisibleCount((c) => c + 1);
      }, 1150);
      return () => clearTimeout(t);
    }
    const finalTimer = window.setTimeout(() => {
      setShowCouple(true);
    }, 950);
    return () => clearTimeout(finalTimer);
  }, [visibleCount, lines.length]);

  return (
    <section
      id="intro"
      className="relative flex min-h-screen flex-col items-center justify-center px-5 py-20 text-center"
    >
      <div className="mx-auto max-w-3xl">
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="mb-8 text-xs uppercase tracking-[0.34em] text-[#e6b8a2]/80"
        >
          {loveConfig.dates.labels.firstMonthProposal} • First Month Proposal Anniversary
        </motion.p>

        {/* Sequential poetic lines */}
        <div className="space-y-4 sm:space-y-5 min-h-[12rem] flex flex-col justify-center">
          {lines.map((line, index) => {
            const isShown = index < visibleCount;
            return (
              <motion.p
                key={line}
                initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
                animate={
                  isShown
                    ? { opacity: 1, y: 0, filter: "blur(0px)" }
                    : { opacity: 0, y: 18, filter: "blur(6px)" }
                }
                transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
                className={`font-serif-editorial tracking-wide ${
                  index === lines.length - 1
                    ? "text-2xl italic text-rose-200 sm:text-3xl"
                    : "text-xl text-rose-100/85 sm:text-2xl"
                }`}
              >
                {line}
              </motion.p>
            );
          })}
        </div>

        {/* Couple Reveal + Animated Infinity Symbol connecting both names */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          animate={
            showCouple
              ? { opacity: 1, scale: 1, y: 0 }
              : { opacity: 0, scale: 0.94, y: 24 }
          }
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10"
        >
          {/* Names connected by glowing infinity SVG */}
          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-5">
            <span className="font-serif-editorial text-4xl font-semibold tracking-wide text-champagne sm:text-5xl md:text-6xl">
              {loveConfig.couple.boyfriend}
            </span>

            <div className="relative flex items-center justify-center">
              <motion.div
                className="absolute inset-0 rounded-full bg-rose-500/25 blur-xl"
                animate={{ scale: [0.9, 1.2, 0.9], opacity: [0.5, 0.9, 0.5] }}
                transition={{ duration: 2.8, repeat: Infinity }}
              />
              <svg
                viewBox="0 0 160 72"
                className="relative h-14 w-32 sm:h-16 sm:w-36 overflow-visible"
              >
                <defs>
                  <linearGradient id="introInfGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#F6D5C6" />
                    <stop offset="50%" stopColor="#FB7185" />
                    <stop offset="100%" stopColor="#F6D5C6" />
                  </linearGradient>
                </defs>
                <motion.path
                  d="M80 36 C60 10, 18 10, 18 36 C18 62, 60 62, 80 36 C100 10, 142 10, 142 36 C142 62, 100 62, 80 36 Z"
                  fill="none"
                  stroke="url(#introInfGrad)"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeDasharray="480"
                  initial={{ strokeDashoffset: 480 }}
                  animate={showCouple ? { strokeDashoffset: 0 } : { strokeDashoffset: 480 }}
                  transition={{ duration: 2, ease: "easeInOut" }}
                />
                <motion.path
                  d="M80 46 C80 46 68 38 68 30.5 C68 26.8 71 24 74.5 24 C76.8 24 78.9 25.3 80 27.1 C81.1 25.3 83.2 24 85.5 24 C89 24 92 26.8 92 30.5 C92 38 80 46 80 46 Z"
                  fill="#F43F5E"
                  stroke="#FFF1F2"
                  strokeWidth="1"
                  animate={{ scale: [1, 1.15, 1] }}
                  style={{ transformOrigin: "80px 35px" }}
                  transition={{ duration: 1.6, repeat: Infinity }}
                />
              </svg>
            </div>

            <span className="font-serif-editorial text-4xl font-semibold tracking-wide text-champagne sm:text-5xl md:text-6xl">
              {loveConfig.couple.girlfriend}
            </span>
          </div>

          <h2 className="mt-4 text-sm font-medium uppercase tracking-[0.3em] text-rose-300/80">
            {loveConfig.cinematicIntro.coupleReveal}
          </h2>

          <p className="font-handwritten mt-5 text-4xl text-rose-gold sm:text-5xl">
            {loveConfig.cinematicIntro.tagline}
          </p>

          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={runSequence}
              className="inline-flex items-center gap-1.5 rounded-full border border-rose-200/15 bg-white/5 px-4 py-1.5 text-xs text-rose-200/75 transition hover:bg-white/10 hover:text-rose-100"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Replay Story
            </button>
          </div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.a
        href="#timeline"
        aria-label="Scroll to our special dates"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-8 flex flex-col items-center gap-1 text-xs uppercase tracking-[0.25em] text-rose-200/60 transition hover:text-rose-100"
      >
        <span>Scroll</span>
        <ChevronDown className="h-4 w-4 text-rose-300" />
      </motion.a>
    </section>
  );
}
