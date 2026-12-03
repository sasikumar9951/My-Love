import { motion } from "framer-motion";
import { loveConfig } from "../config/loveConfig";

interface MonogramHeartProps {
  size?: "sm" | "md" | "lg";
  variant?: "heart" | "infinity";
}

export function MonogramHeart({ size = "md", variant = "heart" }: MonogramHeartProps) {
  const dimensions =
    size === "sm"
      ? "w-20 h-14"
      : size === "lg"
      ? "w-44 h-32 sm:w-52 sm:h-36"
      : "w-32 h-24";

  if (variant === "infinity") {
    return (
      <div className={`relative inline-flex items-center justify-center ${dimensions}`}>
        <motion.div
          className="absolute inset-0 rounded-full bg-rose-500/20 blur-2xl"
          animate={{ opacity: [0.4, 0.85, 0.4], scale: [0.95, 1.08, 0.95] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
        />
        <svg viewBox="0 0 220 110" className="w-full h-full overflow-visible">
          <defs>
            <linearGradient id="infRoseGold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FCE7DF" />
              <stop offset="50%" stopColor="#FB7185" />
              <stop offset="100%" stopColor="#E6B8A2" />
            </linearGradient>
            <filter id="infGlow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="3.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Infinity loop */}
          <motion.path
            d="M110 55 C85 20, 32 20, 32 55 C32 90, 85 90, 110 55 C135 20, 188 20, 188 55 C188 90, 135 90, 110 55 Z"
            fill="none"
            stroke="url(#infRoseGold)"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeDasharray="600"
            filter="url(#infGlow)"
            initial={{ strokeDashoffset: 600, opacity: 0.4 }}
            whileInView={{ strokeDashoffset: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2.2, ease: "easeInOut" }}
          />

          {/* Heart at center */}
          <motion.path
            d="M110 71 C110 71 91 59 91 46.5 C91 40.5 95.8 36 101.4 36 C105.1 36 108.4 38 110 40.8 C111.6 38 114.9 36 118.6 36 C124.2 36 129 40.5 129 46.5 C129 59 110 71 110 71 Z"
            fill="#9F1239"
            stroke="#FCE7DF"
            strokeWidth="1.4"
            animate={{ scale: [1, 1.09, 1] }}
            style={{ transformOrigin: "110px 53px" }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* Left Initial */}
          <text
            x="61"
            y="62"
            textAnchor="middle"
            fill="#FCE7DF"
            fontFamily="Cormorant Garamond, Georgia, serif"
            fontSize="24"
            fontWeight="600"
          >
            {loveConfig.couple.initialsLeft}
          </text>

          {/* Right Initial */}
          <text
            x="159"
            y="62"
            textAnchor="middle"
            fill="#FCE7DF"
            fontFamily="Cormorant Garamond, Georgia, serif"
            fontSize="24"
            fontWeight="600"
          >
            {loveConfig.couple.initialsRight}
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div className="relative inline-flex items-center justify-center gap-3 sm:gap-4 select-none">
      <motion.div
        className="absolute inset-0 rounded-full bg-rose-600/20 blur-2xl"
        animate={{ scale: [0.92, 1.12, 0.92], opacity: [0.4, 0.75, 0.4] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.span
        initial={{ opacity: 0, x: -12 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className="relative font-serif-editorial text-4xl sm:text-5xl font-semibold tracking-wider text-rose-gold"
      >
        {loveConfig.couple.initialsLeft}
      </motion.span>

      <motion.svg
        viewBox="0 0 64 64"
        className="relative w-11 h-11 sm:w-13 sm:h-13 glow-heart-shadow"
        animate={{ scale: [1, 1.14, 1, 1.08, 1] }}
        transition={{ duration: 2.1, repeat: Infinity, ease: "easeInOut" }}
      >
        <defs>
          <linearGradient id="monoHeartGrad" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FB7185" />
            <stop offset="55%" stopColor="#BE123C" />
            <stop offset="100%" stopColor="#5B0E2D" />
          </linearGradient>
        </defs>
        <path
          d="M32 55 C32 55 9 40.5 9 23 C9 15 15.2 9 22.6 9 C27 9 30.6 11.4 32 14.5 C33.4 11.4 37 9 41.4 9 C48.8 9 55 15 55 23 C55 40.5 32 55 32 55 Z"
          fill="url(#monoHeartGrad)"
          stroke="#F6D5C6"
          strokeWidth="1.8"
        />
      </motion.svg>

      <motion.span
        initial={{ opacity: 0, x: 12 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className="relative font-serif-editorial text-4xl sm:text-5xl font-semibold tracking-wider text-rose-gold"
      >
        {loveConfig.couple.initialsRight}
      </motion.span>
    </div>
  );
}
