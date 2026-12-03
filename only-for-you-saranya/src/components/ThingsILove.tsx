import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Eye, Heart, Sparkles } from "lucide-react";
import { loveConfig } from "../config/loveConfig";

export function ThingsILove() {
  const [revealedIds, setRevealedIds] = useState<string[]>([]);

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const revealAll = () => {
    setRevealedIds(loveConfig.reasonsILoveYou.map((r) => r.id));
  };

  return (
    <section id="things-i-love" className="relative z-10 px-5 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-rose-300/20 bg-rose-500/10 px-4 py-1 text-xs uppercase tracking-[0.25em] text-rose-200">
            <Heart className="h-3.5 w-3.5 fill-rose-400 text-rose-400" />
            Things I Love About You
          </span>
          <h2 className="font-serif-editorial mt-4 text-4xl font-semibold text-champagne sm:text-5xl">
            Seven Pieces Of My Heart
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-rose-100/75 sm:text-base">
            Tap each glowing heart to unlock why I fall for you a little more every day.
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <span className="rounded-full border border-rose-200/15 bg-white/5 px-3.5 py-1 text-xs text-rose-200/80">
              {revealedIds.length} / {loveConfig.reasonsILoveYou.length} Hearts Unlocked
            </span>
            {revealedIds.length < loveConfig.reasonsILoveYou.length && (
              <button
                type="button"
                onClick={revealAll}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#e6b8a2]/30 bg-rose-500/15 px-3.5 py-1 text-xs text-rose-100 transition hover:bg-rose-500/25"
              >
                <Eye className="h-3.5 w-3.5" />
                Unlock All Hearts
              </button>
            )}
          </div>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {loveConfig.reasonsILoveYou.map((reason, idx) => {
            const isRevealed = revealedIds.includes(reason.id);
            const isLastCentered =
              idx === loveConfig.reasonsILoveYou.length - 1 ? "lg:col-start-2" : "";

            return (
              <motion.div
                key={reason.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: idx * 0.06 }}
                className={`flex justify-center ${isLastCentered}`}
              >
                <motion.button
                  type="button"
                  onClick={() => toggleReveal(reason.id)}
                  whileHover={{ y: -4, scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  className="group relative flex h-64 w-full max-w-[300px] items-center justify-center focus:outline-none"
                >
                  {/* Heart-shaped SVG frame */}
                  <svg
                    viewBox="0 0 240 215"
                    className={`absolute inset-0 h-full w-full transition-all duration-500 ${
                      isRevealed
                        ? "drop-shadow-[0_0_26px_rgba(244,63,94,0.5)]"
                        : "drop-shadow-[0_12px_28px_rgba(0,0,0,0.65)] group-hover:drop-shadow-[0_0_22px_rgba(251,113,133,0.4)]"
                    }`}
                  >
                    <defs>
                      <linearGradient
                        id={`heartCardGrad-${reason.id}`}
                        x1="0%"
                        y1="0%"
                        x2="100%"
                        y2="100%"
                      >
                        <stop
                          offset="0%"
                          stopColor={isRevealed ? "#881337" : "#280917"}
                        />
                        <stop
                          offset="100%"
                          stopColor={isRevealed ? "#3b071e" : "#12060f"}
                        />
                      </linearGradient>
                    </defs>
                    <path
                      d="M120 202 C120 202 16 138 16 68 C16 32 43 10 73 10 C94 10 111 21 120 36 C129 21 146 10 167 10 C197 10 224 32 224 68 C224 138 120 202 120 202 Z"
                      fill={`url(#heartCardGrad-${reason.id})`}
                      stroke={isRevealed ? "#F6D5C6" : "rgba(230,184,162,0.4)"}
                      strokeWidth={isRevealed ? "2.4" : "1.6"}
                    />
                  </svg>

                  {/* Burst hearts on reveal */}
                  <AnimatePresence>
                    {isRevealed && (
                      <>
                        {[-34, 0, 34].map((xOff, bIdx) => (
                          <motion.span
                            key={bIdx}
                            initial={{ opacity: 0.9, y: 0, x: 0, scale: 0.5 }}
                            animate={{ opacity: 0, y: -56 - bIdx * 8, x: xOff, scale: 1.15 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.85, ease: "easeOut" }}
                            className="pointer-events-none absolute top-10 text-rose-300"
                          >
                            <Heart className="h-4 w-4 fill-rose-400" />
                          </motion.span>
                        ))}
                      </>
                    )}
                  </AnimatePresence>

                  {/* Content inside heart */}
                  <div className="relative z-10 flex max-w-[180px] -translate-y-2 flex-col items-center px-3 text-center">
                    {!isRevealed ? (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex flex-col items-center gap-2"
                      >
                        <motion.div
                          animate={{ scale: [1, 1.15, 1] }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className="flex h-10 w-10 items-center justify-center rounded-full bg-rose-500/20 text-rose-300"
                        >
                          <Heart className="h-5 w-5 fill-rose-400/70" />
                        </motion.div>
                        <span className="text-[11px] uppercase tracking-[0.2em] text-[#e6b8a2]">
                          Heart #{idx + 1}
                        </span>
                        <span className="text-xs text-rose-100/75">
                          Tap to reveal ❤️
                        </span>
                      </motion.div>
                    ) : (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.86 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.45, ease: "easeOut" }}
                        className="flex flex-col items-center gap-1.5"
                      >
                        <Sparkles className="h-3.5 w-3.5 text-[#f6d8cc]" />
                        <p className="font-serif-editorial text-lg font-semibold leading-snug text-white">
                          {reason.title}
                        </p>
                        <p className="font-note text-sm leading-tight text-rose-200/90">
                          {reason.whisper}
                        </p>
                      </motion.div>
                    )}
                  </div>
                </motion.button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
