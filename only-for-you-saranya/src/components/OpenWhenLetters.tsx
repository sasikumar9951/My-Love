import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Heart, Mail, X } from "lucide-react";
import { loveConfig, OpenWhenLetter } from "../config/loveConfig";

const STORAGE_KEY_OPEN_WHEN = "saranya_open_when_read_v1";

export function OpenWhenLetters() {
  const [selectedLetter, setSelectedLetter] = useState<OpenWhenLetter | null>(null);
  const [readIds, setReadIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_OPEN_WHEN);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_OPEN_WHEN, JSON.stringify(readIds));
    } catch {
      // Ignore storage error
    }
  }, [readIds]);

  const handleOpenLetter = (letter: OpenWhenLetter) => {
    setSelectedLetter(letter);
    setReadIds((prev) => (prev.includes(letter.id) ? prev : [...prev, letter.id]));
  };

  return (
    <section id="open-when" className="relative z-10 px-5 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-rose-300/20 bg-rose-500/10 px-4 py-1 text-xs uppercase tracking-[0.25em] text-rose-200">
            <Mail className="h-3.5 w-3.5 text-rose-400" />
            Sealed Envelopes
          </span>
          <h2 className="font-serif-editorial mt-4 text-4xl font-semibold text-champagne sm:text-5xl">
            {loveConfig.openWhenLetters.heading}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-rose-100/75 sm:text-base">
            {loveConfig.openWhenLetters.subheading}
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {loveConfig.openWhenLetters.letters.map((letter, idx) => {
            const isRead = readIds.includes(letter.id);

            return (
              <motion.button
                key={letter.id}
                type="button"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: idx * 0.08 }}
                whileHover={{ y: -5, scale: 1.015 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleOpenLetter(letter)}
                className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#e6b8a2]/30 bg-gradient-to-br from-[#340a1d]/90 via-[#1f0713]/95 to-[#11050c] p-6 text-left shadow-[0_18px_40px_rgba(0,0,0,0.55)] transition hover:border-[#f6d8cc]/55 hover:shadow-[0_22px_50px_rgba(159,18,57,0.35)]"
              >
                {/* Envelope V-flap lines */}
                <svg
                  viewBox="0 0 300 90"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute inset-x-0 top-0 h-20 w-full opacity-55"
                >
                  <polygon
                    points="0,0 150,78 300,0"
                    fill="#4c0f29"
                    stroke="rgba(230,184,162,0.28)"
                    strokeWidth="1.2"
                  />
                </svg>

                {/* Wax Heart Seal */}
                <div className="relative z-10 flex items-center justify-between">
                  <span className="text-2xl">{letter.emoji}</span>

                  <motion.div
                    whileHover={{ rotate: [0, -8, 8, 0] }}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-[#f6d8cc]/50 bg-gradient-to-br from-rose-600 to-[#7f1d3a] shadow-[0_0_20px_rgba(244,63,94,0.5)] transition group-hover:scale-110"
                  >
                    <Heart className="h-5 w-5 fill-[#fce7df] text-[#fce7df]" />
                  </motion.div>
                </div>

                <div className="relative z-10 mt-6">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#e6b8a2]/80">
                    {letter.subtitle}
                  </p>
                  <h3 className="font-serif-editorial mt-1.5 text-2xl font-semibold leading-snug text-rose-50">
                    {letter.prompt}
                  </h3>
                </div>

                <div className="relative z-10 mt-5 flex items-center justify-between border-t border-rose-200/10 pt-3 text-xs">
                  <span className="text-rose-200/75 group-hover:text-rose-100">
                    Tap seal to open 💌
                  </span>
                  {isRead && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-rose-500/20 px-2.5 py-0.5 text-[11px] text-rose-200">
                      <Check className="h-3 w-3" />
                      Opened
                    </span>
                  )}
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Opened Letter Modal */}
      <AnimatePresence>
        {selectedLetter && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedLetter(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, y: 36, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.94 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass-love relative max-h-[88vh] w-full max-w-xl overflow-y-auto rounded-[2rem] border-[#f6d8cc]/40 px-6 py-8 sm:px-10 sm:py-10"
            >
              <button
                type="button"
                onClick={() => setSelectedLetter(null)}
                aria-label="Close letter"
                className="absolute right-5 top-5 rounded-full border border-rose-200/20 bg-white/5 p-2 text-rose-200 transition hover:bg-rose-600 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-rose-600 to-[#5b0e2d] text-xl shadow-lg">
                  {selectedLetter.emoji}
                </span>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.22em] text-[#e6b8a2]">
                    {selectedLetter.subtitle}
                  </p>
                  <h3 className="font-serif-editorial text-2xl font-semibold text-champagne">
                    {selectedLetter.prompt}
                  </h3>
                </div>
              </div>

              <div className="mt-6 space-y-4 border-t border-rose-200/15 pt-6">
                <p className="font-handwritten text-3xl text-rose-gold sm:text-4xl">
                  {selectedLetter.salutation}
                </p>

                {selectedLetter.message.map((para, idx) => (
                  <p
                    key={idx}
                    className="font-note text-xl leading-relaxed text-rose-50/95 sm:text-2xl"
                  >
                    {para}
                  </p>
                ))}

                <p className="font-handwritten pt-3 text-3xl text-rose-300 sm:text-4xl">
                  {selectedLetter.signOff}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
