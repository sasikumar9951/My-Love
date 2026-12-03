import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, RotateCcw, Sparkles } from "lucide-react";
import { loveConfig } from "../config/loveConfig";

const STORAGE_KEY_JAR = "saranya_100_reasons_deck_v1";

interface JarDeckState {
  remainingIndices: number[];
  drawnIndices: number[];
  currentIndex: number | null;
}

function shuffleIndices(count: number): number[] {
  const arr = Array.from({ length: count }, (_, i) => i);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function createFreshDeck(total: number): JarDeckState {
  return {
    remainingIndices: shuffleIndices(total),
    drawnIndices: [],
    currentIndex: null,
  };
}

export function HundredReasonsJar() {
  const notes = loveConfig.hundredReasons.notes;
  const totalCount = notes.length;

  const [deck, setDeck] = useState<JarDeckState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_JAR);
      if (saved) {
        const parsed = JSON.parse(saved) as JarDeckState;
        if (
          Array.isArray(parsed.remainingIndices) &&
          Array.isArray(parsed.drawnIndices) &&
          parsed.remainingIndices.length + parsed.drawnIndices.length === totalCount
        ) {
          return parsed;
        }
      }
    } catch {
      // Fallback to fresh deck
    }
    return createFreshDeck(totalCount);
  });

  const [isShaking, setIsShaking] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_JAR, JSON.stringify(deck));
    } catch {
      // Ignore storage error
    }
  }, [deck]);

  const visualSlips = useMemo(
    () =>
      Array.from({ length: 24 }, (_, i) => ({
        id: i,
        x: 24 + ((i * 23) % 112),
        y: 92 + ((i * 19) % 104),
        rotate: ((i * 37) % 50) - 25,
        color:
          i % 3 === 0
            ? "#FB7185"
            : i % 3 === 1
            ? "#F6D5C6"
            : "#FDA4AF",
      })),
    []
  );

  const handleTapJar = () => {
    if (deck.remainingIndices.length === 0) return;

    setIsShaking(true);
    window.setTimeout(() => setIsShaking(false), 480);

    setDeck((prev) => {
      if (prev.remainingIndices.length === 0) return prev;
      const [nextIdx, ...rest] = prev.remainingIndices;
      return {
        remainingIndices: rest,
        drawnIndices: [...prev.drawnIndices, nextIdx],
        currentIndex: nextIdx,
      };
    });
  };

  const handleResetJar = () => {
    setDeck(createFreshDeck(totalCount));
  };

  const drawnCount = deck.drawnIndices.length;
  const allRevealed = deck.remainingIndices.length === 0;
  const currentNote =
    deck.currentIndex !== null ? notes[deck.currentIndex] : null;
  const progressPct = Math.round((drawnCount / totalCount) * 100);

  return (
    <section id="reasons-jar" className="relative z-10 px-5 py-20 sm:py-28">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-rose-300/20 bg-rose-500/10 px-4 py-1 text-xs uppercase tracking-[0.25em] text-rose-200">
            <Sparkles className="h-3.5 w-3.5 text-rose-400" />
            Love Notes Jar
          </span>
          <h2 className="font-serif-editorial mt-4 text-4xl font-semibold text-champagne sm:text-5xl">
            {loveConfig.hundredReasons.heading}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-rose-100/75 sm:text-base">
            {loveConfig.hundredReasons.subheading}
          </p>
        </motion.div>

        <div className="glass-love mt-12 grid items-center gap-10 rounded-[2.2rem] px-6 py-10 md:grid-cols-2 md:px-10 md:py-12">
          {/* Animated Glass Jar */}
          <div className="flex flex-col items-center">
            <motion.button
              type="button"
              onClick={handleTapJar}
              disabled={allRevealed}
              animate={
                isShaking
                  ? { rotate: [0, -6, 6, -4, 4, 0], scale: [1, 1.04, 1] }
                  : { rotate: 0, scale: 1 }
              }
              transition={{ duration: 0.45 }}
              whileHover={!allRevealed ? { scale: 1.03 } : undefined}
              whileTap={!allRevealed ? { scale: 0.97 } : undefined}
              className="group relative cursor-pointer focus:outline-none disabled:cursor-default"
              aria-label="Tap the jar to reveal a love note"
            >
              <div className="pointer-events-none absolute inset-4 rounded-full bg-rose-500/20 blur-2xl transition group-hover:bg-rose-500/30" />

              <svg viewBox="0 0 180 240" className="relative h-64 w-48 sm:h-72 sm:w-52 overflow-visible">
                <defs>
                  <linearGradient id="jarGlass" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="rgba(255,241,242,0.22)" />
                    <stop offset="50%" stopColor="rgba(251,113,133,0.08)" />
                    <stop offset="100%" stopColor="rgba(230,184,162,0.18)" />
                  </linearGradient>
                  <linearGradient id="jarLid" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#D4958A" />
                    <stop offset="50%" stopColor="#FCE7DF" />
                    <stop offset="100%" stopColor="#B47267" />
                  </linearGradient>
                </defs>

                {/* Lid */}
                <rect x="44" y="14" width="92" height="20" rx="6" fill="url(#jarLid)" />
                <rect x="52" y="34" width="76" height="10" rx="3" fill="#881337" />

                {/* Ribbon around neck */}
                <path
                  d="M48 45 Q90 54 132 45"
                  fill="none"
                  stroke="#FB7185"
                  strokeWidth="4"
                />

                {/* Glass Jar Body */}
                <path
                  d="M48 44 L132 44 Q154 62 154 90 L154 202 Q154 224 130 224 L50 224 Q26 224 26 202 L26 90 Q26 62 48 44 Z"
                  fill="url(#jarGlass)"
                  stroke="rgba(246,216,204,0.55)"
                  strokeWidth="2.2"
                />

                {/* Folded paper notes inside jar */}
                {visualSlips.map((slip) => {
                  const hideThreshold = Math.floor((drawnCount / totalCount) * visualSlips.length);
                  if (slip.id < hideThreshold) return null;
                  return (
                    <rect
                      key={slip.id}
                      x={slip.x}
                      y={slip.y}
                      width="20"
                      height="11"
                      rx="2"
                      fill={slip.color}
                      fillOpacity="0.82"
                      transform={`rotate(${slip.rotate} ${slip.x + 10} ${slip.y + 5})`}
                    />
                  );
                })}

                {/* Label on jar */}
                <rect
                  x="48"
                  y="112"
                  width="84"
                  height="46"
                  rx="8"
                  fill="rgba(16,7,14,0.78)"
                  stroke="rgba(230,184,162,0.45)"
                  strokeWidth="1.2"
                />
                <text
                  x="90"
                  y="132"
                  textAnchor="middle"
                  fill="#F6D5C6"
                  fontFamily="Cormorant Garamond, Georgia, serif"
                  fontSize="13"
                  fontWeight="600"
                >
                  100 Reasons
                </text>
                <text
                  x="90"
                  y="148"
                  textAnchor="middle"
                  fill="#FDA4AF"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                  fontSize="9"
                  letterSpacing="1"
                >
                  FOR SARANYA ❤️
                </text>

                {/* Glass reflection highlight */}
                <path
                  d="M38 80 L38 196"
                  stroke="rgba(255,255,255,0.28)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              </svg>
            </motion.button>

            <div className="mt-4 w-full max-w-xs text-center">
              <div className="flex items-center justify-between text-xs text-rose-200/80">
                <span>{drawnCount} / {totalCount} Notes Read</span>
                <span>{progressPct}%</span>
              </div>
              <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-[#881337] via-rose-500 to-[#f6d5c6]"
                  animate={{ width: `${progressPct}%` }}
                  transition={{ duration: 0.4 }}
                />
              </div>
            </div>
          </div>

          {/* Revealed Paper Note Card */}
          <div className="flex flex-col items-center text-center md:items-start md:text-left">
            <AnimatePresence mode="wait">
              {currentNote ? (
                <motion.div
                  key={deck.currentIndex}
                  initial={{ opacity: 0, y: 18, rotate: -2, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -12, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="w-full rounded-3xl border border-[#f6d8cc]/45 bg-gradient-to-br from-[#fff5f2] to-[#fbe7e0] p-6 text-[#380b1d] shadow-2xl sm:p-8"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#881337]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#881337]">
                      <Heart className="h-3 w-3 fill-[#be123c] text-[#be123c]" />
                      Love Note #{drawnCount}
                    </span>
                    <span className="text-xs font-medium text-[#881337]/65">
                      {deck.remainingIndices.length} left in jar
                    </span>
                  </div>

                  <p className="font-note mt-5 text-2xl font-bold leading-snug text-[#4c0519] sm:text-3xl">
                    "{currentNote}"
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key="jar-empty-prompt"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="w-full rounded-3xl border border-dashed border-rose-300/30 bg-black/30 p-7 text-center"
                >
                  <Heart className="mx-auto h-8 w-8 text-rose-400" />
                  <p className="font-serif-editorial mt-3 text-2xl text-rose-100">
                    Tap the glass jar to pick your first love note!
                  </p>
                  <p className="mt-1.5 text-xs text-rose-200/70">
                    All 100 notes are shuffled and ready for you, Saranya.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3 md:justify-start">
              {!allRevealed ? (
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={handleTapJar}
                  className="rounded-full bg-gradient-to-r from-[#881337] via-rose-600 to-[#b4536a] px-6 py-3 text-sm font-semibold text-white shadow-lg transition"
                >
                  Pick Another Note 💌 ({deck.remainingIndices.length} left)
                </motion.button>
              ) : (
                <div className="space-y-3">
                  <p className="font-handwritten text-3xl text-rose-gold">
                    You unlocked all 100 reasons, en Pondatti! ❤️
                  </p>
                  <button
                    type="button"
                    onClick={handleResetJar}
                    className="inline-flex items-center gap-2 rounded-full border border-[#e6b8a2]/40 bg-rose-500/20 px-5 py-2.5 text-xs font-semibold text-rose-100 transition hover:bg-rose-500/35"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Refill Jar & Read Again
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
