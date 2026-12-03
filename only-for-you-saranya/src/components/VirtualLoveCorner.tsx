import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Gift, Heart, Sparkles } from "lucide-react";
import { loveConfig } from "../config/loveConfig";

type CornerMode = "none" | "hug" | "kiss" | "surprise";

export function VirtualLoveCorner() {
  const [activeMode, setActiveMode] = useState<CornerMode>("none");
  const [kissBurstKey, setKissBurstKey] = useState(0);
  const [giftOpened, setGiftOpened] = useState(false);

  const handleSelect = (mode: CornerMode) => {
    setActiveMode(mode);
    if (mode === "kiss") {
      setKissBurstKey((k) => k + 1);
    }
    if (mode === "surprise") {
      setGiftOpened(false);
      window.setTimeout(() => setGiftOpened(true), 420);
    }
  };

  return (
    <section id="virtual-love" className="relative z-10 px-5 py-20 sm:py-28">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-rose-300/20 bg-rose-500/10 px-4 py-1 text-xs uppercase tracking-[0.25em] text-rose-200">
            <Sparkles className="h-3.5 w-3.5 text-rose-400" />
            {loveConfig.virtualLoveCorner.heading}
          </span>
          <h2 className="font-serif-editorial mt-4 text-4xl font-semibold text-champagne sm:text-5xl">
            Send Yourself My Love
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-rose-100/75 sm:text-base">
            {loveConfig.virtualLoveCorner.subheading}
          </p>
        </motion.div>

        {/* Three interactive buttons */}
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <motion.button
            type="button"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => handleSelect("hug")}
            className={`w-full rounded-full border px-6 py-3.5 text-sm font-semibold tracking-wide transition sm:w-auto ${
              activeMode === "hug"
                ? "border-[#f6d8cc] bg-gradient-to-r from-[#881337] to-rose-600 text-white shadow-[0_0_28px_rgba(244,63,94,0.45)]"
                : "border-rose-300/25 bg-white/5 text-rose-100 hover:bg-rose-500/15"
            }`}
          >
            {loveConfig.virtualLoveCorner.hug.buttonLabel}
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => handleSelect("kiss")}
            className={`w-full rounded-full border px-6 py-3.5 text-sm font-semibold tracking-wide transition sm:w-auto ${
              activeMode === "kiss"
                ? "border-[#f6d8cc] bg-gradient-to-r from-[#881337] to-rose-600 text-white shadow-[0_0_28px_rgba(244,63,94,0.45)]"
                : "border-rose-300/25 bg-white/5 text-rose-100 hover:bg-rose-500/15"
            }`}
          >
            {loveConfig.virtualLoveCorner.kiss.buttonLabel}
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => handleSelect("surprise")}
            className={`w-full rounded-full border px-6 py-3.5 text-sm font-semibold tracking-wide transition sm:w-auto ${
              activeMode === "surprise"
                ? "border-[#f6d8cc] bg-gradient-to-r from-[#881337] to-rose-600 text-white shadow-[0_0_28px_rgba(244,63,94,0.45)]"
                : "border-rose-300/25 bg-white/5 text-rose-100 hover:bg-rose-500/15"
            }`}
          >
            {loveConfig.virtualLoveCorner.surprise.buttonLabel}
          </motion.button>
        </div>

        {/* Interactive Stage */}
        <AnimatePresence mode="wait">
          {activeMode !== "none" && (
            <motion.div
              key={activeMode}
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.97 }}
              transition={{ duration: 0.45 }}
              className="glass-love relative mt-10 overflow-hidden rounded-[2rem] px-6 py-10 text-center sm:px-10 sm:py-12"
            >
              {/* HUG ANIMATION */}
              {activeMode === "hug" && (
                <div className="flex flex-col items-center">
                  <div className="relative flex h-44 w-56 items-center justify-center">
                    <motion.div
                      animate={{ scale: [0.95, 1.18, 0.95], opacity: [0.35, 0.75, 0.35] }}
                      transition={{ duration: 2.5, repeat: Infinity }}
                      className="absolute h-36 w-36 rounded-full bg-rose-500/30 blur-2xl"
                    />

                    {/* Cute animated hugging silhouettes SVG */}
                    <svg viewBox="0 0 220 170" className="relative h-40 w-52 overflow-visible">
                      {/* Left figure (Sasikumar) leaning right */}
                      <motion.g
                        animate={{ x: [0, 5, 0] }}
                        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                      >
                        <circle cx="88" cy="48" r="19" fill="#E6B8A2" />
                        <path
                          d="M68 42 C70 25, 102 22, 107 41 C98 35, 77 35, 68 42 Z"
                          fill="#1C0C15"
                        />
                        <path
                          d="M64 138 C64 95, 74 74, 93 74 C108 74, 117 95, 115 138 Z"
                          fill="#881337"
                        />
                        {/* Arm wrapping around */}
                        <motion.path
                          d="M95 86 C122 86, 140 96, 134 108 C128 116, 108 110, 96 100"
                          fill="none"
                          stroke="#E6B8A2"
                          strokeWidth="10"
                          strokeLinecap="round"
                        />
                      </motion.g>

                      {/* Right figure (Saranya) leaning left */}
                      <motion.g
                        animate={{ x: [0, -5, 0] }}
                        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                      >
                        <circle cx="132" cy="54" r="18" fill="#F6D5C6" />
                        <path
                          d="M115 48 C117 28, 152 30, 154 64 C156 80, 150 96, 146 98 C147 75, 142 52, 115 48 Z"
                          fill="#1C0C15"
                        />
                        <path
                          d="M106 138 C104 98, 112 78, 130 78 C148 78, 156 98, 154 138 Z"
                          fill="#FB7185"
                        />
                        <path
                          d="M124 92 C102 90, 88 96, 86 106"
                          fill="none"
                          stroke="#F6D5C6"
                          strokeWidth="9"
                          strokeLinecap="round"
                        />
                      </motion.g>

                      {/* Floating heart above */}
                      <motion.path
                        d="M110 30 C110 30 98 22 98 14 C98 10 101 7 105 7 C107.4 7 109.2 8.4 110 10.2 C110.8 8.4 112.6 7 115 7 C119 7 122 10 122 14 C122 22 110 30 110 30 Z"
                        fill="#FB7185"
                        animate={{ y: [0, -10, 0], scale: [1, 1.15, 1] }}
                        style={{ transformOrigin: "110px 18px" }}
                        transition={{ duration: 1.8, repeat: Infinity }}
                      />
                    </svg>
                  </div>

                  <p className="font-handwritten mt-2 text-3xl text-rose-gold sm:text-4xl">
                    Warmest Tight Hug 🫂❤️
                  </p>
                  <p className="mt-2 max-w-md text-sm text-rose-100/85 sm:text-base">
                    {loveConfig.virtualLoveCorner.hug.message}
                  </p>
                </div>
              )}

              {/* KISS ANIMATION */}
              {activeMode === "kiss" && (
                <div key={kissBurstKey} className="relative flex min-h-[13rem] flex-col items-center justify-center">
                  {/* Floating kisses & hearts */}
                  {Array.from({ length: 14 }, (_, i) => {
                    const left = 8 + ((i * 17) % 84);
                    const icon = i % 3 === 0 ? "😘" : i % 3 === 1 ? "💋" : "❤️";
                    return (
                      <motion.span
                        key={i}
                        initial={{ opacity: 0, y: 80, scale: 0.5 }}
                        animate={{
                          opacity: [0, 1, 1, 0],
                          y: [-10, -165 - (i % 4) * 20],
                          x: [0, i % 2 === 0 ? 18 : -18],
                          scale: [0.6, 1.25, 1],
                        }}
                        transition={{
                          duration: 2.6 + (i % 3) * 0.4,
                          delay: i * 0.14,
                          repeat: Infinity,
                        }}
                        style={{ left: `${left}%` }}
                        className="pointer-events-none absolute bottom-2 text-2xl sm:text-3xl"
                      >
                        {icon}
                      </motion.span>
                    );
                  })}

                  <motion.div
                    animate={{ scale: [1, 1.16, 1] }}
                    transition={{ duration: 1.4, repeat: Infinity }}
                    className="relative z-10 text-5xl sm:text-6xl"
                  >
                    😘
                  </motion.div>
                  <p className="font-handwritten relative z-10 mt-4 text-3xl text-rose-gold sm:text-4xl">
                    Muahhh! Endless Kisses For You
                  </p>
                  <p className="relative z-10 mt-2 max-w-md text-sm text-rose-100/85 sm:text-base">
                    {loveConfig.virtualLoveCorner.kiss.message}
                  </p>
                </div>
              )}

              {/* SURPRISE GIFT BOX */}
              {activeMode === "surprise" && (
                <div className="flex flex-col items-center">
                  <div className="relative mt-2 flex h-36 w-40 flex-col items-center justify-end">
                    {/* Lid */}
                    <motion.div
                      animate={
                        giftOpened
                          ? { y: -44, rotate: -18, x: -16, opacity: 0.9 }
                          : { y: 0, rotate: 0, x: 0 }
                      }
                      transition={{ type: "spring", stiffness: 180, damping: 14 }}
                      className="relative z-20 flex h-8 w-36 items-center justify-center rounded-lg border border-[#f6d8cc]/50 bg-gradient-to-r from-[#9f1239] via-rose-600 to-[#9f1239] shadow-lg"
                    >
                      <div className="h-full w-6 bg-[#f6d8cc]/85" />
                      {/* Bow */}
                      <div className="absolute -top-4 flex items-center gap-0.5">
                        <span className="h-4 w-5 rounded-full border-2 border-[#f6d8cc] bg-rose-400/40" />
                        <span className="h-4 w-5 rounded-full border-2 border-[#f6d8cc] bg-rose-400/40" />
                      </div>
                    </motion.div>

                    {/* Box Base */}
                    <div className="relative z-10 flex h-20 w-32 items-center justify-center rounded-b-xl border border-[#f6d8cc]/35 bg-gradient-to-b from-[#6d1035] to-[#3b071e] shadow-2xl">
                      <div className="h-full w-6 bg-[#f6d8cc]/80" />
                    </div>

                    {/* Bursting hearts when opened */}
                    <AnimatePresence>
                      {giftOpened && (
                        <>
                          {[-40, -15, 15, 40].map((offsetX, idx) => (
                            <motion.div
                              key={idx}
                              initial={{ opacity: 0, y: 0, x: 0, scale: 0.4 }}
                              animate={{ opacity: [0, 1, 0], y: -90 - idx * 8, x: offsetX, scale: 1.1 }}
                              transition={{ duration: 1.6, repeat: Infinity, delay: idx * 0.25 }}
                              className="pointer-events-none absolute top-8 z-30"
                            >
                              <Heart className="h-4 w-4 fill-rose-400 text-rose-200" />
                            </motion.div>
                          ))}
                        </>
                      )}
                    </AnimatePresence>
                  </div>

                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={giftOpened ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                    transition={{ duration: 0.6 }}
                    className="mt-6 max-w-lg"
                  >
                    <div className="inline-flex items-center gap-1.5 rounded-full bg-rose-500/20 px-3 py-1 text-xs text-rose-200">
                      <Gift className="h-3.5 w-3.5 text-[#f6d8cc]" />
                      Your Surprise Revealed
                    </div>
                    <p className="font-handwritten mt-3 text-3xl leading-snug text-rose-gold sm:text-4xl">
                      "{loveConfig.virtualLoveCorner.surprise.revealMessage}"
                    </p>
                  </motion.div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
