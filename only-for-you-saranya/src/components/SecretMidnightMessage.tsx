import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Lock, MoonStar, Sparkles, Unlock } from "lucide-react";
import { loveConfig } from "../config/loveConfig";

function getCountdownParts(targetMs: number, nowMs: number) {
  const diff = targetMs - nowMs;
  if (diff <= 0) {
    return { isUnlocked: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  const totalSeconds = Math.floor(diff / 1000);
  return {
    isUnlocked: false,
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  };
}

export function SecretMidnightMessage() {
  const targetMs = new Date(loveConfig.secretMidnightMessage.unlockDateISO).getTime();
  const [nowMs, setNowMs] = useState(() => Date.now());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const { isUnlocked, days, hours, minutes, seconds } = getCountdownParts(
    targetMs,
    nowMs
  );

  const units = [
    { label: "Days", value: days },
    { label: "Hours", value: hours },
    { label: "Mins", value: minutes },
    { label: "Secs", value: seconds },
  ];

  return (
    <section id="midnight-secret" className="relative z-10 px-5 py-20 sm:py-28">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85 }}
          className="glass-love relative overflow-hidden rounded-[2.2rem] border-[#e6b8a2]/35 bg-gradient-to-b from-[#16081d]/95 via-[#0c0512]/95 to-[#220816]/90 px-6 py-12 text-center sm:px-12 sm:py-16"
        >
          {/* Midnight glow */}
          <div className="pointer-events-none absolute -top-24 left-1/2 h-56 w-80 -translate-x-1/2 rounded-full bg-rose-600/20 blur-[100px]" />

          <div className="relative z-10">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#e6b8a2]/30 bg-[#5b0e2d]/45 px-4 py-1 text-xs uppercase tracking-[0.25em] text-[#f6d8cc]">
              <MoonStar className="h-3.5 w-3.5 text-rose-300" />
              {loveConfig.secretMidnightMessage.unlockDisplayDate}
            </span>

            <h2 className="font-serif-editorial mt-4 text-4xl font-semibold text-champagne sm:text-5xl">
              {loveConfig.secretMidnightMessage.heading}
            </h2>

            {!isUnlocked ? (
              <div className="mt-8 flex flex-col items-center">
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
                  className="flex h-16 w-16 items-center justify-center rounded-full border border-[#e6b8a2]/40 bg-black/45 shadow-[0_0_28px_rgba(244,63,94,0.35)]"
                >
                  <Lock className="h-7 w-7 text-[#f6d8cc]" />
                </motion.div>

                <p className="font-handwritten mt-5 text-3xl leading-snug text-rose-gold sm:text-4xl">
                  "{loveConfig.secretMidnightMessage.waitingMessage}"
                </p>

                <div className="mx-auto mt-7 grid w-full max-w-md grid-cols-4 gap-2.5 sm:gap-4">
                  {units.map((u) => (
                    <div
                      key={u.label}
                      className="rounded-2xl border border-rose-200/15 bg-black/40 px-2 py-3 sm:px-4 sm:py-4"
                    >
                      <span className="block font-serif-editorial text-2xl font-bold text-champagne sm:text-4xl">
                        {String(u.value).padStart(2, "0")}
                      </span>
                      <span className="mt-1 block text-[10px] uppercase tracking-[0.2em] text-rose-200/65">
                        {u.label}
                      </span>
                    </div>
                  ))}
                </div>

                <p className="mt-6 text-xs tracking-wider text-rose-200/60">
                  Unlocks automatically at 12:00 AM IST on December 16, 2026 ✨
                </p>
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="mt-8 space-y-4"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-rose-500 to-[#7f1d3a] shadow-[0_0_32px_rgba(244,63,94,0.6)]">
                  <Unlock className="h-7 w-7 text-rose-50" />
                </div>

                <div className="inline-flex items-center gap-1.5 rounded-full bg-rose-500/20 px-3 py-1 text-xs text-rose-200">
                  <Sparkles className="h-3.5 w-3.5 text-[#f6d8cc]" />
                  Midnight Surprise Unlocked
                </div>

                <h3 className="font-handwritten text-4xl text-rose-gold sm:text-5xl">
                  {loveConfig.secretMidnightMessage.unlockedTitle}
                </h3>

                <div className="mx-auto max-w-2xl space-y-3 pt-2">
                  {loveConfig.secretMidnightMessage.unlockedParagraphs.map((para, i) => (
                    <p
                      key={i}
                      className="font-note text-xl leading-relaxed text-rose-50/95 sm:text-2xl"
                    >
                      {para}
                    </p>
                  ))}
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
