import { useState } from "react";
import { motion } from "framer-motion";
import { CalendarHeart, Heart, Sparkles } from "lucide-react";
import { loveConfig } from "../config/loveConfig";

export function SpecialDatesTimeline() {
  const [activeId, setActiveId] = useState<string>(loveConfig.timeline[0].id);

  return (
    <section id="timeline" className="relative z-10 px-5 py-20 sm:py-28">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-rose-300/20 bg-rose-500/10 px-4 py-1 text-xs uppercase tracking-[0.25em] text-rose-200">
            <CalendarHeart className="h-3.5 w-3.5 text-rose-400" />
            Our Special Dates
          </span>
          <h2 className="font-serif-editorial mt-4 text-4xl font-semibold text-champagne sm:text-5xl">
            Moments Written In Time
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-rose-100/70 sm:text-base">
            Every chapter with you feels like cinema. Tap a milestone to feel that moment again.
          </p>
        </motion.div>

        <div className="relative mt-14">
          {/* Vertical glowing timeline spine */}
          <div className="absolute left-5 top-4 bottom-4 w-px bg-gradient-to-b from-rose-400/60 via-[#e6b8a2]/45 to-rose-500/20 md:left-1/2 md:-translate-x-1/2" />

          <div className="space-y-8 md:space-y-12">
            {loveConfig.timeline.map((item, idx) => {
              const isActive = activeId === item.id;
              const isLeft = idx % 2 === 0;

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.7, delay: idx * 0.12 }}
                  className={`relative flex items-start gap-6 md:items-center ${
                    isLeft ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Node marker */}
                  <button
                    type="button"
                    onClick={() => setActiveId(item.id)}
                    aria-label={`Select ${item.date}`}
                    className={`relative z-10 mt-5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition duration-300 md:mt-0 md:absolute md:left-1/2 md:-translate-x-1/2 ${
                      isActive
                        ? "border-[#f6d5c6] bg-gradient-to-br from-rose-500 to-[#7F1D3A] text-white shadow-[0_0_24px_rgba(244,63,94,0.65)] scale-110"
                        : "border-rose-300/30 bg-[#140914] text-rose-300 hover:border-rose-300"
                    }`}
                  >
                    <Heart
                      className={`h-4 w-4 ${isActive ? "fill-white" : "fill-rose-400/40"}`}
                    />
                  </button>

                  {/* Card */}
                  <div
                    className={`w-full md:w-[calc(50%-2.75rem)] ${
                      isLeft ? "md:pr-2" : "md:pl-2"
                    }`}
                  >
                    <motion.div
                      whileHover={{ y: -3 }}
                      onClick={() => setActiveId(item.id)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") setActiveId(item.id);
                      }}
                      className={`cursor-pointer rounded-3xl p-6 transition-all duration-300 sm:p-7 ${
                        isActive
                          ? "glass-love border-[#e6b8a2]/45 shadow-[0_18px_45px_rgba(136,19,55,0.35)]"
                          : "glass-love-soft hover:border-rose-300/35"
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-full border border-[#e6b8a2]/30 bg-[#5b0e2d]/45 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.2em] text-[#f6d8cc]">
                          {item.badge}
                        </span>
                        <span className="text-xs font-medium tracking-wider text-rose-300/85">
                          {item.date}
                        </span>
                      </div>

                      <h3 className="font-serif-editorial mt-4 text-2xl font-semibold text-rose-50 sm:text-[1.7rem]">
                        {item.title}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-rose-100/85 sm:text-base">
                        "{item.message}"
                      </p>

                      {isActive && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          className="mt-4 flex items-center gap-2 border-t border-rose-200/15 pt-3 text-xs italic text-[#e6b8a2]"
                        >
                          <Sparkles className="h-3.5 w-3.5 shrink-0 text-rose-400" />
                          <span>{item.highlightNote}</span>
                        </motion.div>
                      )}
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
