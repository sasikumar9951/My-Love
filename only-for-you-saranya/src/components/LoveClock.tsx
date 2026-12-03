import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Clock, Heart, RotateCcw, Settings2, Sparkles } from "lucide-react";
import { loveConfig } from "../config/loveConfig";

interface TimeBreakdown {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

const STORAGE_KEY_TIME = "saranya_love_clock_start_time";

function normalizeTimeString(timeStr: string): string {
  // Expects HH:MM or HH:MM:SS
  const parts = timeStr.split(":");
  const hh = (parts[0] || "00").padStart(2, "0");
  const mm = (parts[1] || "00").padStart(2, "0");
  const ss = (parts[2] || "00").padStart(2, "0");
  return `${hh}:${mm}:${ss}`;
}

function getISTTimestamp(dateISO: string, timeStr: string): number {
  const fullTime = normalizeTimeString(timeStr);
  return new Date(`${dateISO}T${fullTime}${loveConfig.dates.timezoneOffset}`).getTime();
}

function computeDiff(targetMs: number, nowMs: number, mode: "since" | "until"): TimeBreakdown {
  const rawDiff = mode === "since" ? nowMs - targetMs : targetMs - nowMs;
  const isPast = rawDiff <= 0;
  const clamped = Math.max(0, rawDiff);

  const totalSeconds = Math.floor(clamped / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds, isPast };
}

function AnimatedDigit({ value, label }: { value: number; label: string }) {
  const padded = String(value).padStart(2, "0");
  return (
    <div className="flex flex-col items-center rounded-2xl border border-rose-200/15 bg-black/35 px-2.5 py-3 sm:px-4 sm:py-3.5">
      <div className="relative h-9 overflow-hidden sm:h-11">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={padded}
            initial={{ y: 14, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -14, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="block font-serif-editorial text-2xl font-bold tracking-wider text-champagne sm:text-4xl"
          >
            {padded}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="mt-1 text-[10px] uppercase tracking-[0.2em] text-rose-200/65">
        {label}
      </span>
    </div>
  );
}

export function LoveClock() {
  const [startTime, setStartTime] = useState<string>(() => {
    try {
      return localStorage.getItem(STORAGE_KEY_TIME) || loveConfig.dates.defaultStartTime.slice(0, 5);
    } catch {
      return loveConfig.dates.defaultStartTime.slice(0, 5);
    }
  });
  const [showConfig, setShowConfig] = useState(false);
  const [nowMs, setNowMs] = useState<number>(() => Date.now());

  useEffect(() => {
    const interval = window.setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleTimeChange = (nextVal: string) => {
    setStartTime(nextVal);
    try {
      localStorage.setItem(STORAGE_KEY_TIME, nextVal);
    } catch {
      // Ignore storage errors
    }
  };

  const resetToMidnight = () => {
    const def = loveConfig.dates.defaultStartTime.slice(0, 5);
    handleTimeChange(def);
  };

  const proposalTarget = getISTTimestamp(loveConfig.dates.proposalDateISO, startTime);
  const acceptanceTarget = getISTTimestamp(loveConfig.dates.acceptanceDateISO, startTime);
  const firstLoveAnnivTarget = getISTTimestamp(loveConfig.dates.firstMonthLoveISO, startTime);

  const sinceProposal = computeDiff(proposalTarget, nowMs, "since");
  const sinceAcceptance = computeDiff(acceptanceTarget, nowMs, "since");
  const untilAnniversary = computeDiff(firstLoveAnnivTarget, nowMs, "until");

  return (
    <section id="love-clock" className="relative z-10 px-5 py-20 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-rose-300/20 bg-rose-500/10 px-4 py-1 text-xs uppercase tracking-[0.25em] text-rose-200">
            <Clock className="h-3.5 w-3.5 text-rose-400" />
            Our Love Clock • IST
          </span>
          <h2 className="font-serif-editorial mt-4 text-4xl font-semibold text-champagne sm:text-5xl">
            Every Second With You Matters
          </h2>
          <p className="mt-2 text-xs tracking-wider text-rose-200/65 sm:text-sm">
            Running live in {loveConfig.dates.timezoneLabel} • Start time: {normalizeTimeString(startTime)} IST
          </p>

          <div className="mt-4 flex justify-center">
            <button
              type="button"
              onClick={() => setShowConfig((s) => !s)}
              className="inline-flex items-center gap-1.5 rounded-full border border-rose-200/15 bg-white/5 px-3.5 py-1.5 text-xs text-rose-200/75 transition hover:bg-white/10 hover:text-rose-100"
            >
              <Settings2 className="h-3.5 w-3.5 text-[#e6b8a2]" />
              Configure Start Time (IST)
            </button>
          </div>

          <AnimatePresence>
            {showConfig && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mx-auto mt-4 max-w-sm overflow-hidden"
              >
                <div className="glass-love-soft flex flex-wrap items-center justify-center gap-3 rounded-2xl px-4 py-3 text-xs">
                  <label htmlFor="ist-start-time" className="text-rose-200/80">
                    Exact Time (IST):
                  </label>
                  <input
                    id="ist-start-time"
                    type="time"
                    value={startTime.slice(0, 5)}
                    onChange={(e) => handleTimeChange(e.target.value || "00:00")}
                    className="rounded-lg border border-rose-300/25 bg-black/50 px-2.5 py-1 text-rose-50 focus:border-rose-400 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={resetToMidnight}
                    className="inline-flex items-center gap-1 rounded-lg bg-rose-500/20 px-2.5 py-1 text-rose-100 transition hover:bg-rose-500/35"
                  >
                    <RotateCcw className="h-3 w-3" />
                    Midnight
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Two elapsed counters */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {/* Proposal elapsed */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="glass-love rounded-3xl p-6 sm:p-7"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs uppercase tracking-[0.2em] text-[#e6b8a2]">
                {loveConfig.dates.labels.proposalDate}
              </span>
              <Heart className="h-4 w-4 fill-rose-500 text-rose-400" />
            </div>
            <h3 className="font-serif-editorial mt-2 text-2xl font-semibold text-rose-50">
              {loveConfig.loveClock.proposedLabel}
            </h3>
            <div className="mt-6 grid grid-cols-4 gap-2.5 sm:gap-3">
              <AnimatedDigit value={sinceProposal.days} label="Days" />
              <AnimatedDigit value={sinceProposal.hours} label="Hours" />
              <AnimatedDigit value={sinceProposal.minutes} label="Mins" />
              <AnimatedDigit value={sinceProposal.seconds} label="Secs" />
            </div>
          </motion.div>

          {/* Acceptance elapsed */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="glass-love rounded-3xl p-6 sm:p-7"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs uppercase tracking-[0.2em] text-[#e6b8a2]">
                {loveConfig.dates.labels.acceptanceDate}
              </span>
              <Heart className="h-4 w-4 fill-rose-400 text-rose-300" />
            </div>
            <h3 className="font-serif-editorial mt-2 text-2xl font-semibold text-rose-50">
              {loveConfig.loveClock.acceptedLabel}
            </h3>
            <div className="mt-6 grid grid-cols-4 gap-2.5 sm:gap-3">
              <AnimatedDigit value={sinceAcceptance.days} label="Days" />
              <AnimatedDigit value={sinceAcceptance.hours} label="Hours" />
              <AnimatedDigit value={sinceAcceptance.minutes} label="Mins" />
              <AnimatedDigit value={sinceAcceptance.seconds} label="Secs" />
            </div>
          </motion.div>
        </div>

        {/* Countdown to Dec 16, 2026 */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="glass-love relative mt-8 overflow-hidden rounded-3xl border-[#e6b8a2]/35 p-6 text-center sm:p-9"
        >
          <div className="pointer-events-none absolute -top-24 left-1/2 h-48 w-96 -translate-x-1/2 rounded-full bg-rose-600/20 blur-3xl" />

          <div className="relative z-10">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-300/25 bg-[#5b0e2d]/50 px-3.5 py-1 text-xs uppercase tracking-[0.2em] text-rose-100">
              <Sparkles className="h-3.5 w-3.5 text-[#e6b8a2]" />
              {loveConfig.dates.labels.firstMonthLove}
            </span>

            <h3 className="font-serif-editorial mt-4 text-3xl font-semibold text-rose-gold sm:text-4xl">
              {loveConfig.loveClock.countdownHeading}
            </h3>
            <p className="mt-2 text-xs text-rose-100/70 sm:text-sm">
              {loveConfig.loveClock.countdownSubtext}
            </p>

            {untilAnniversary.isPast ? (
              <p className="font-handwritten mt-6 text-3xl text-rose-200 sm:text-4xl">
                {loveConfig.loveClock.anniversaryReachedText}
              </p>
            ) : (
              <div className="mx-auto mt-6 grid max-w-lg grid-cols-4 gap-2.5 sm:gap-4">
                <AnimatedDigit value={untilAnniversary.days} label="Days" />
                <AnimatedDigit value={untilAnniversary.hours} label="Hours" />
                <AnimatedDigit value={untilAnniversary.minutes} label="Mins" />
                <AnimatedDigit value={untilAnniversary.seconds} label="Secs" />
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
