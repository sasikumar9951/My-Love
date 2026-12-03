import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FastForward, Heart, MailOpen, RotateCcw } from "lucide-react";
import { loveConfig } from "../config/loveConfig";

export function LoveLetter() {
  const [isOpen, setIsOpen] = useState(false);
  const [typedCount, setTypedCount] = useState(0);
  const [instantComplete, setInstantComplete] = useState(false);

  const fullTextBlocks = useMemo(() => {
    return [
      loveConfig.loveLetter.salutation,
      ...loveConfig.loveLetter.paragraphs,
      loveConfig.loveLetter.closing,
      loveConfig.loveLetter.signature,
    ];
  }, []);

  const totalChars = useMemo(
    () => fullTextBlocks.reduce((acc, block) => acc + block.length, 0),
    [fullTextBlocks]
  );

  useEffect(() => {
    if (!isOpen || instantComplete) return;
    if (typedCount >= totalChars) return;

    const timer = window.setInterval(() => {
      setTypedCount((prev) => {
        if (prev >= totalChars) {
          clearInterval(timer);
          return prev;
        }
        return prev + 2;
      });
    }, 26);

    return () => clearInterval(timer);
  }, [isOpen, instantComplete, typedCount, totalChars]);

  const effectiveCount = instantComplete ? totalChars : typedCount;
  const isFinished = effectiveCount >= totalChars;

  const handleOpenEnvelope = () => {
    setIsOpen(true);
    setInstantComplete(false);
    setTypedCount(0);
  };

  const handleReplay = () => {
    setInstantComplete(false);
    setTypedCount(0);
  };

  const handleCloseEnvelope = () => {
    setIsOpen(false);
    setInstantComplete(false);
    setTypedCount(0);
  };

  // Slice blocks progressively based on effectiveCount
  let remaining = effectiveCount;
  const renderedBlocks = fullTextBlocks.map((block) => {
    if (remaining <= 0) return "";
    const slice = block.slice(0, remaining);
    remaining -= block.length;
    return slice;
  });

  return (
    <section id="love-letter" className="relative z-10 px-5 py-20 sm:py-28">
      <div className="mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-rose-300/20 bg-rose-500/10 px-4 py-1 text-xs uppercase tracking-[0.25em] text-rose-200">
            <MailOpen className="h-3.5 w-3.5 text-rose-400" />
            Handwritten For You
          </span>
          <h2 className="font-serif-editorial mt-4 text-4xl font-semibold text-champagne sm:text-5xl">
            {loveConfig.loveLetter.sectionTitle}
          </h2>
        </motion.div>

        <div className="mt-12 flex flex-col items-center">
          <AnimatePresence mode="wait">
            {!isOpen ? (
              <motion.div
                key="closed-envelope"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95, y: -20 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-md"
              >
                <button
                  type="button"
                  onClick={handleOpenEnvelope}
                  className="group relative block w-full cursor-pointer text-left focus:outline-none"
                >
                  {/* Envelope body */}
                  <div className="relative mx-auto aspect-[16/11] w-full overflow-hidden rounded-3xl border border-[#e6b8a2]/35 bg-gradient-to-br from-[#3b0b20] via-[#260715] to-[#13050d] shadow-[0_25px_60px_rgba(0,0,0,0.7)] transition duration-500 group-hover:-translate-y-1.5 group-hover:shadow-[0_30px_70px_rgba(159,18,57,0.35)]">
                    {/* Inner diagonal envelope flaps */}
                    <svg
                      viewBox="0 0 400 275"
                      preserveAspectRatio="none"
                      className="absolute inset-0 h-full w-full"
                    >
                      <polygon
                        points="0,0 200,150 400,0"
                        fill="#4c0f29"
                        stroke="rgba(230,184,162,0.28)"
                        strokeWidth="1.5"
                      />
                      <polygon
                        points="0,275 200,135 400,275"
                        fill="#2d0819"
                        stroke="rgba(230,184,162,0.22)"
                        strokeWidth="1.2"
                      />
                      <line
                        x1="0"
                        y1="0"
                        x2="165"
                        y2="132"
                        stroke="rgba(230,184,162,0.18)"
                        strokeWidth="1"
                      />
                      <line
                        x1="400"
                        y1="0"
                        x2="235"
                        y2="132"
                        stroke="rgba(230,184,162,0.18)"
                        strokeWidth="1"
                      />
                    </svg>

                    {/* To label */}
                    <div className="absolute top-5 left-6 z-10">
                      <p className="text-[10px] uppercase tracking-[0.26em] text-[#e6b8a2]/75">
                        Private Delivery
                      </p>
                      <p className="font-handwritten mt-0.5 text-2xl text-rose-100">
                        For {loveConfig.couple.girlfriend} ❤️
                      </p>
                    </div>

                    {/* Wax Heart Seal */}
                    <motion.div
                      animate={{ scale: [1, 1.08, 1] }}
                      transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                      className="absolute left-1/2 top-[53%] z-20 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#f3d1c2]/60 bg-gradient-to-br from-rose-600 via-[#881337] to-[#4c0519] shadow-[0_0_28px_rgba(244,63,94,0.65)] transition group-hover:scale-110"
                    >
                      <Heart className="h-7 w-7 fill-[#fce7df] text-[#fce7df]" />
                    </motion.div>

                    <div className="absolute bottom-4 inset-x-0 text-center z-10">
                      <span className="rounded-full border border-[#e6b8a2]/25 bg-black/40 px-4 py-1 text-xs tracking-wider text-rose-100/90 backdrop-blur-sm">
                        {loveConfig.loveLetter.envelopePrompt}
                      </span>
                    </div>
                  </div>
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="opened-letter"
                initial={{ opacity: 0, y: 40, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.96 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="w-full"
              >
                <div className="glass-love relative overflow-hidden rounded-[2rem] border-[#e6b8a2]/35 px-6 py-8 sm:px-11 sm:py-12">
                  {/* Subtle top wax emblem */}
                  <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-rose-200/15 pb-4">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-rose-600 to-[#5b0e2d] shadow-md">
                        <Heart className="h-4 w-4 fill-rose-100 text-rose-100" />
                      </span>
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.22em] text-[#e6b8a2]">
                          03 December 2026
                        </p>
                        <p className="text-xs text-rose-200/65">
                          From {loveConfig.couple.boyfriend} to {loveConfig.couple.girlfriend}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      {!isFinished && (
                        <button
                          type="button"
                          onClick={() => setInstantComplete(true)}
                          className="inline-flex items-center gap-1 rounded-full border border-rose-300/25 bg-rose-500/15 px-3 py-1 text-xs text-rose-100 transition hover:bg-rose-500/30"
                        >
                          <FastForward className="h-3 w-3" />
                          Read All
                        </button>
                      )}
                      {isFinished && (
                        <button
                          type="button"
                          onClick={handleReplay}
                          className="inline-flex items-center gap-1 rounded-full border border-rose-200/20 bg-white/5 px-3 py-1 text-xs text-rose-200 transition hover:bg-white/10"
                        >
                          <RotateCcw className="h-3 w-3" />
                          Replay
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={handleCloseEnvelope}
                        className="rounded-full border border-rose-200/15 bg-white/5 px-3 py-1 text-xs text-rose-200/75 transition hover:bg-white/10 hover:text-white"
                      >
                        Seal
                      </button>
                    </div>
                  </div>

                  {/* Letter Body */}
                  <div className="space-y-4 text-left">
                    {renderedBlocks[0] && (
                      <p className="font-handwritten text-3xl text-rose-gold sm:text-4xl">
                        {renderedBlocks[0]}
                      </p>
                    )}

                    <div className="space-y-3.5 pt-2">
                      {loveConfig.loveLetter.paragraphs.map((_, idx) => {
                        const text = renderedBlocks[idx + 1];
                        if (!text) return null;
                        return (
                          <p
                            key={idx}
                            className="font-note text-xl leading-relaxed tracking-wide text-rose-50/95 sm:text-2xl"
                          >
                            {text}
                          </p>
                        );
                      })}
                    </div>

                    <div className="pt-4">
                      {renderedBlocks[fullTextBlocks.length - 2] && (
                        <p className="font-serif-editorial text-lg font-semibold italic text-[#e6b8a2] sm:text-xl">
                          {renderedBlocks[fullTextBlocks.length - 2]}
                        </p>
                      )}
                      {renderedBlocks[fullTextBlocks.length - 1] && (
                        <p className="font-handwritten mt-1 text-3xl text-rose-300 sm:text-4xl">
                          {renderedBlocks[fullTextBlocks.length - 1]}
                        </p>
                      )}
                    </div>

                    {!isFinished && (
                      <span className="inline-block h-5 w-0.5 animate-pulse bg-rose-400 align-middle" />
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
