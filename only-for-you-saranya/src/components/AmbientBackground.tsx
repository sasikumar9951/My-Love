import { useMemo } from "react";
import { motion } from "framer-motion";

interface Star {
  id: number;
  left: string;
  top: string;
  size: number;
  duration: number;
  delay: number;
}

interface Petal {
  id: number;
  left: string;
  size: number;
  duration: number;
  delay: number;
  driftX: number;
  rotateEnd: number;
}

export function AmbientBackground() {
  const stars = useMemo<Star[]>(() => {
    return Array.from({ length: 42 }, (_, i) => ({
      id: i,
      left: `${(i * 37 + 13) % 100}%`,
      top: `${(i * 53 + 7) % 100}%`,
      size: (i % 3) + 1.2,
      duration: 2.6 + (i % 5) * 0.8,
      delay: (i % 7) * 0.45,
    }));
  }, []);

  const petals = useMemo<Petal[]>(() => {
    return Array.from({ length: 12 }, (_, i) => ({
      id: i,
      left: `${(i * 19 + 5) % 96}%`,
      size: 10 + (i % 4) * 3,
      duration: 14 + (i % 5) * 3,
      delay: i * 1.4,
      driftX: i % 2 === 0 ? 45 : -45,
      rotateEnd: i % 2 === 0 ? 220 : -220,
    }));
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Ambient midnight + burgundy + rose gold lighting */}
      <div className="absolute -top-40 -left-32 h-[30rem] w-[30rem] rounded-full bg-[#5b0e2d]/30 blur-[130px]" />
      <div className="absolute top-1/3 -right-32 h-[28rem] w-[28rem] rounded-full bg-rose-600/15 blur-[130px]" />
      <div className="absolute -bottom-36 left-1/4 h-[26rem] w-[26rem] rounded-full bg-[#d4958a]/12 blur-[140px]" />

      {/* Twinkling starfield */}
      {stars.map((star) => (
        <motion.span
          key={star.id}
          className="absolute rounded-full bg-rose-100"
          style={{
            left: star.left,
            top: star.top,
            width: star.size,
            height: star.size,
          }}
          animate={{
            opacity: [0.15, 0.85, 0.15],
            scale: [0.9, 1.35, 0.9],
          }}
          transition={{
            duration: star.duration,
            delay: star.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Subtle falling rose petals */}
      {petals.map((petal) => (
        <motion.div
          key={petal.id}
          className="absolute -top-10 opacity-45"
          style={{ left: petal.left }}
          animate={{
            y: ["0vh", "110vh"],
            x: [0, petal.driftX, -petal.driftX * 0.5, petal.driftX * 0.4],
            rotate: [0, petal.rotateEnd],
            opacity: [0, 0.5, 0.45, 0],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <svg
            width={petal.size}
            height={petal.size * 1.25}
            viewBox="0 0 20 25"
            fill="none"
          >
            <path
              d="M10 1 C16 6, 19 14, 10 24 C1 14, 4 6, 10 1 Z"
              fill="url(#petalGrad)"
              fillOpacity="0.65"
            />
            <defs>
              <linearGradient id="petalGrad" x1="0" y1="0" x2="20" y2="25">
                <stop offset="0%" stopColor="#FB7185" />
                <stop offset="100%" stopColor="#881337" />
              </linearGradient>
            </defs>
          </svg>
        </motion.div>
      ))}
    </div>
  );
}
