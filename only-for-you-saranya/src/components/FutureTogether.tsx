import { useMemo } from "react";
import { motion } from "framer-motion";
import { MoonStar, Sparkles, Star } from "lucide-react";
import { loveConfig } from "../config/loveConfig";

export function FutureTogether() {
  const skyStars = useMemo(
    () =>
      Array.from({ length: 34 }, (_, i) => ({
        id: i,
        x: `${(i * 29 + 11) % 96}%`,
        y: `${(i * 43 + 9) % 92}%`,
        size: 1.5 + (i % 3),
        delay: (i % 6) * 0.4,
        duration: 2.2 + (i % 4) * 0.7,
      })),
    []
  );

  return (
    <section id="future-together" className="relative z-10 px-5 py-20 sm:py-28">
      <div className="mx-auto max-w-5xl">
        <div className="glass-love relative overflow-hidden rounded-[2.4rem] border-[#e6b8a2]/30 bg-gradient-to-b from-[#13081c]/90 via-[#0b0612]/95 to-[#1b0815]/90 px-6 py-14 sm:px-12 sm:py-20">
          {/* Night sky twinkling stars */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            {skyStars.map((s) => (
              <motion.span
                key={s.id}
                className="absolute rounded-full bg-rose-100"
                style={{ left: s.x, top: s.y, width: s.size, height: s.size }}
                animate={{ opacity: [0.2, 1, 0.2], scale: [0.8, 1.4, 0.8] }}
                transition={{ duration: s.duration, delay: s.delay, repeat: Infinity }}
              />
            ))}

            {/* Glowing crescent moon */}
            <motion.div
              animate={{ y: [0, -6, 0], opacity: [0.75, 1, 0.75] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute right-8 top-8 sm:right-14 sm:top-12"
            >
              <div className="relative">
                <div className="absolute inset-0 rounded-full bg-[#f6d8cc]/25 blur-xl" />
                <MoonStar className="relative h-10 w-10 text-[#f6d8cc]/80 sm:h-12 sm:w-12" />
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8 }}
            className="relative z-10 text-center"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[#e6b8a2]/30 bg-[#5b0e2d]/45 px-4 py-1 text-xs uppercase tracking-[0.25em] text-[#f6d8cc]">
              <Sparkles className="h-3.5 w-3.5 text-rose-300" />
              Dreaming Under The Stars
            </span>
            <h2 className="font-serif-editorial mt-4 text-4xl font-semibold text-champagne sm:text-5xl">
              {loveConfig.futureTogether.heading}
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-rose-100/75 sm:text-base">
              {loveConfig.futureTogether.subheading}
            </p>
          </motion.div>

          {/* Wishes Constellation List */}
          <div className="relative z-10 mx-auto mt-12 max-w-2xl space-y-4">
            {loveConfig.futureTogether.wishes.map((wish, idx) => (
              <motion.div
                key={wish}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -24 : 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: idx * 0.1 }}
                className="flex items-center gap-4 rounded-2xl border border-rose-200/15 bg-black/35 px-5 py-4 backdrop-blur-md transition hover:border-[#e6b8a2]/40"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-rose-500/30 to-[#5b0e2d]/60 text-[#f6d8cc]">
                  <Star className="h-4 w-4 fill-[#f6d8cc]/70" />
                </div>
                <p className="font-serif-editorial text-xl text-rose-50 sm:text-2xl">
                  {wish}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="font-handwritten relative z-10 mx-auto mt-12 max-w-2xl text-center text-3xl leading-snug text-rose-gold sm:text-4xl"
          >
            "{loveConfig.futureTogether.closingLine}"
          </motion.p>
        </div>
      </div>
    </section>
  );
}
