import { useEffect, useMemo, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { Lock, Music, Sparkles, Volume2, VolumeX } from "lucide-react";
import { loveConfig } from "../config/loveConfig";
import { ambientMelody } from "../utils/ambientMelody";
import { heartbeatSound } from "../utils/heartbeatSound";

interface SecretEntryScreenProps {
  onUnlock: () => void;
}

interface TouchHeart {
  id: number;
  x: number;
  y: number;
  driftX: number;
  size: number;
}

interface ExplosionHeart {
  id: number;
  angle: number;
  distance: number;
  size: number;
  color: string;
}

const INTRO_LINES = [
  "November 3, 2026...",
  "Oru paiyan avanoda love-ah sonna naal...",
  "November 16, 2026...",
  "Andha ponnum avanai pudichirukunu sonna naal...",
  "And now, a little surprise for her...",
];

function CornerRose({
  className,
  delay = 0,
  flipX = false,
  flipY = false,
}: {
  className: string;
  delay?: number;
  flipX?: boolean;
  flipY?: boolean;
}) {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0, scale: 0.88 }}
      animate={{
        opacity: [0.38, 0.58, 0.38],
        rotate: [0, flipX ? -2.5 : 2.5, 0],
        scale: 1,
      }}
      transition={{
        opacity: { duration: 6, repeat: Infinity, delay, ease: "easeInOut" },
        rotate: { duration: 7, repeat: Infinity, delay, ease: "easeInOut" },
        scale: { duration: 1.4, ease: "easeOut" },
      }}
      style={{
        transform: `scale(${flipX ? -1 : 1}, ${flipY ? -1 : 1})`,
      }}
      className={`pointer-events-none absolute z-10 h-32 w-32 sm:h-48 sm:w-48 ${className}`}
    >
      <svg viewBox="0 0 180 180" className="h-full w-full overflow-visible">
        <defs>
          <radialGradient id="roseBloomGrad" cx="45%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#FDA4AF" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#9F1239" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#3B071E" stopOpacity="0.4" />
          </radialGradient>
          <linearGradient id="roseGoldStem" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FCE7DF" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#D4958A" stopOpacity="0.2" />
          </linearGradient>
        </defs>

        {/* Delicate trailing stems & leaves */}
        <path
          d="M12 10 Q48 48 92 42 Q122 38 156 14"
          fill="none"
          stroke="url(#roseGoldStem)"
          strokeWidth="1.4"
        />
        <path
          d="M16 14 Q30 72 18 128"
          fill="none"
          stroke="url(#roseGoldStem)"
          strokeWidth="1.2"
        />
        <path
          d="M66 44 C78 30, 96 34, 92 48 C82 52, 70 50, 66 44 Z"
          fill="#5B0E2D"
          fillOpacity="0.55"
          stroke="#E6B8A2"
          strokeOpacity="0.3"
          strokeWidth="0.8"
        />
        <path
          d="M28 74 C44 68, 52 84, 38 92 C28 90, 22 82, 28 74 Z"
          fill="#5B0E2D"
          fillOpacity="0.55"
          stroke="#E6B8A2"
          strokeOpacity="0.3"
          strokeWidth="0.8"
        />

        {/* Layered Rose Petals */}
        <g transform="translate(36, 36)">
          <circle cx="0" cy="0" r="24" fill="url(#roseBloomGrad)" />
          <path
            d="M-16,-4 C-18,-20 8,-24 14,-8 C20,8 2,20 -12,12 C-20,6 -16,-4 -16,-4 Z"
            fill="#881337"
            fillOpacity="0.78"
            stroke="#F6D5C6"
            strokeOpacity="0.45"
            strokeWidth="0.9"
          />
          <path
            d="M-9,-3 C-10,-13 6,-15 10,-4 C13,6 0,13 -8,7 Z"
            fill="#BE123C"
            fillOpacity="0.82"
            stroke="#FCE7DF"
            strokeOpacity="0.5"
            strokeWidth="0.8"
          />
          <path
            d="M-4,-1 C-4,-7 4,-7 5,-1 C6,4 -1,6 -4,2 Z"
            fill="#FB7185"
            fillOpacity="0.9"
          />
        </g>

        {/* Secondary Rosebud */}
        <g transform="translate(106, 28) scale(0.65)">
          <circle cx="0" cy="0" r="18" fill="url(#roseBloomGrad)" />
          <path
            d="M-10,-2 C-12,-14 6,-16 10,-4 C12,6 -2,14 -10,6 Z"
            fill="#9F1239"
            fillOpacity="0.8"
            stroke="#F6D5C6"
            strokeOpacity="0.4"
            strokeWidth="1"
          />
        </g>
      </svg>
    </motion.div>
  );
}

export function SecretEntryScreen({ onUnlock }: SecretEntryScreenProps) {
  const prefersReducedMotion = useReducedMotion();

  const [introDone, setIntroDone] = useState<boolean>(Boolean(prefersReducedMotion));
  const [visibleIntroLines, setVisibleIntroLines] = useState<number>(1);
  const [soundMuted, setSoundMuted] = useState(false);
  const [previewMusicPlaying, setPreviewMusicPlaying] = useState(false);
  const [passcodeInput, setPasscodeInput] = useState("");
  const [passcodeError, setPasscodeError] = useState("");
  const [isEntering, setIsEntering] = useState(false);
  const [showLoveBurstMsg, setShowLoveBurstMsg] = useState(false);
  const [touchHearts, setTouchHearts] = useState<TouchHeart[]>([]);
  const [explosionHearts, setExplosionHearts] = useState<ExplosionHeart[]>([]);

  const previewAudioRef = useRef<HTMLAudioElement | null>(null);
  const heartIdRef = useRef(0);

  // Smooth pointer/touch parallax values
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const parallaxX = useSpring(rawX, { stiffness: 70, damping: 20 });
  const parallaxY = useSpring(rawY, { stiffness: 70, damping: 20 });
  const deepParallaxX = useSpring(rawX, { stiffness: 45, damping: 24 });
  const deepParallaxY = useSpring(rawY, { stiffness: 45, damping: 24 });

  // Sequential cinematic opening lines
  useEffect(() => {
    if (introDone) return;

    if (visibleIntroLines < INTRO_LINES.length) {
      const timer = window.setTimeout(() => {
        setVisibleIntroLines((prev) => prev + 1);
      }, 1150);
      return () => clearTimeout(timer);
    }

    const doneTimer = window.setTimeout(() => {
      setIntroDone(true);
    }, 1500);
    return () => clearTimeout(doneTimer);
  }, [introDone, visibleIntroLines]);

  // Cleanup any preview audio on unmount
  useEffect(() => {
    return () => {
      previewAudioRef.current?.pause();
      ambientMelody.stop();
    };
  }, []);

  // Ambient stars, golden dust & rose petals (reduced count for mobile/reduced-motion)
  const bgParticles = useMemo(() => {
    const count = prefersReducedMotion ? 10 : 28;
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: `${(i * 31 + 9) % 96}%`,
      top: `${(i * 47 + 7) % 94}%`,
      size: i % 4 === 0 ? 3.2 : 1.8 + (i % 2),
      isGold: i % 3 === 0,
      duration: 2.8 + (i % 5) * 0.7,
      delay: (i % 6) * 0.45,
    }));
  }, [prefersReducedMotion]);

  const floatingPetals = useMemo(() => {
    const count = prefersReducedMotion ? 0 : 10;
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: `${(i * 21 + 6) % 94}%`,
      size: 11 + (i % 4) * 3,
      duration: 12 + (i % 4) * 3,
      delay: i * 1.1,
      drift: i % 2 === 0 ? 38 : -38,
    }));
  }, [prefersReducedMotion]);

  const floatingMiniHearts = useMemo(() => {
    const count = prefersReducedMotion ? 0 : 8;
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: `${10 + ((i * 19) % 82)}%`,
      bottom: `${8 + ((i * 17) % 45)}%`,
      duration: 6 + (i % 3) * 1.8,
      delay: i * 0.8,
      size: 10 + (i % 3) * 4,
    }));
  }, [prefersReducedMotion]);

  const orbitParticles = useMemo(
    () =>
      Array.from({ length: 10 }, (_, i) => ({
        id: i,
        angle: (360 / 10) * i,
        radius: i % 2 === 0 ? 84 : 96,
        size: i % 2 === 0 ? 4 : 3,
      })),
    []
  );

  const handlePointerMove = (clientX: number, clientY: number) => {
    if (prefersReducedMotion) return;
    const nx = (clientX / window.innerWidth - 0.5) * 18;
    const ny = (clientY / window.innerHeight - 0.5) * 18;
    rawX.set(nx);
    rawY.set(ny);
  };

  const spawnTouchHearts = (x: number, y: number) => {
    if (prefersReducedMotion) return;
    const batch: TouchHeart[] = Array.from({ length: 4 }, (_, i) => ({
      id: ++heartIdRef.current,
      x: x + (Math.random() - 0.5) * 26,
      y: y + (Math.random() - 0.5) * 14,
      driftX: (i - 1.5) * 16 + (Math.random() - 0.5) * 14,
      size: 13 + Math.random() * 8,
    }));
    setTouchHearts((prev) => [...prev.slice(-16), ...batch]);
    window.setTimeout(() => {
      const ids = new Set(batch.map((b) => b.id));
      setTouchHearts((prev) => prev.filter((item) => !ids.has(item.id)));
    }, 1150);
  };

  const handleScreenTap = (e: React.PointerEvent<HTMLElement>) => {
    // Ignore taps directly on top-right controls or passcode input
    const target = e.target as HTMLElement;
    if (target.closest("button") || target.closest("input")) return;

    spawnTouchHearts(e.clientX, e.clientY);
    heartbeatSound.playLubDub(soundMuted);
  };

  const togglePreviewMusic = async () => {
    if (previewMusicPlaying) {
      previewAudioRef.current?.pause();
      ambientMelody.stop();
      setPreviewMusicPlaying(false);
      return;
    }

    if (loveConfig.audio.src) {
      try {
        if (!previewAudioRef.current) {
          const audio = new Audio(loveConfig.audio.src);
          audio.loop = true;
          audio.volume = loveConfig.audio.defaultVolume;
          previewAudioRef.current = audio;
        }
        await previewAudioRef.current.play();
        setPreviewMusicPlaying(true);
        return;
      } catch {
        // Fallback to ambient melody
      }
    }

    if (loveConfig.audio.enableAmbientSynthFallback) {
      ambientMelody.setVolume(loveConfig.audio.defaultVolume);
      ambientMelody.start();
      setPreviewMusicPlaying(true);
    }
  };

  const triggerExplosion = () => {
    const colors = ["#FB7185", "#F43F5E", "#FCE7DF", "#E6B8A2", "#FDA4AF"];
    // Heart-parametric burst coordinates
    const burst: ExplosionHeart[] = Array.from({ length: 28 }, (_, i) => {
      const t = (Math.PI * 2 * i) / 28;
      const hx = 16 * Math.pow(Math.sin(t), 3);
      const hy = -(
        13 * Math.cos(t) -
        5 * Math.cos(2 * t) -
        2 * Math.cos(3 * t) -
        Math.cos(4 * t)
      );
      const angle = Math.atan2(hy, hx);
      const mag = Math.hypot(hx, hy);
      return {
        id: i,
        angle,
        distance: mag * (9 + Math.random() * 4),
        size: 12 + (i % 4) * 4,
        color: colors[i % colors.length],
      };
    });
    setExplosionHearts(burst);
  };

  const handleEnterLoveStory = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (isEntering) return;

    if (loveConfig.security.enabled) {
      if (passcodeInput.trim() !== loveConfig.security.passcode) {
        setPasscodeError("Hmm, adhu illa di chellam! Try the hint below ❤️");
        return;
      }
    }

    setPasscodeError("");
    setIsEntering(true);
    setShowLoveBurstMsg(true);
    heartbeatSound.playLubDub(soundMuted);
    triggerExplosion();

    // Stop any preview audio right before main MusicController takes over seamlessly
    window.setTimeout(() => {
      previewAudioRef.current?.pause();
      ambientMelody.stop();
      onUnlock();
    }, 1450);
  };

  return (
    <motion.section
      initial={{ opacity: 1 }}
      animate={
        isEntering && showLoveBurstMsg
          ? { opacity: [1, 1, 0], scale: [1, 1, 1.04] }
          : { opacity: 1, scale: 1 }
      }
      transition={{ duration: 1.45, times: [0, 0.72, 1], ease: [0.22, 1, 0.36, 1] }}
      onPointerMove={(e) => handlePointerMove(e.clientX, e.clientY)}
      onTouchMove={(e) => {
        const touch = e.touches[0];
        if (touch) handlePointerMove(touch.clientX, touch.clientY);
      }}
      onPointerDown={handleScreenTap}
      className="fixed inset-0 z-50 flex min-h-[100dvh] w-full flex-col justify-between overflow-x-hidden overflow-y-auto bg-[radial-gradient(ellipse_at_top,#2a0718_0%,#12040d_45%,#050308_100%)] pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]"
    >
      {/* Ambient cinematic spotlight & soft pink/burgundy lighting */}
      <motion.div
        aria-hidden="true"
        style={{ x: deepParallaxX, y: deepParallaxY }}
        className="pointer-events-none fixed inset-0 overflow-hidden"
      >
        <div className="absolute left-1/2 top-[34%] h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#7f1d3a]/35 blur-[130px] sm:h-[36rem] sm:w-[36rem]" />
        <div className="absolute left-1/2 top-[42%] h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-rose-500/20 blur-[95px]" />
        <div className="absolute -bottom-28 left-1/4 h-72 w-72 rounded-full bg-[#e6b8a2]/12 blur-[120px]" />
      </motion.div>

      {/* Stars & Golden Particles with subtle parallax */}
      <motion.div
        aria-hidden="true"
        style={{ x: parallaxX, y: parallaxY }}
        className="pointer-events-none fixed inset-0 overflow-hidden"
      >
        {bgParticles.map((p) => (
          <motion.span
            key={p.id}
            className={`absolute rounded-full ${
              p.isGold
                ? "bg-[#f6d5c6] shadow-[0_0_8px_rgba(246,213,198,0.85)]"
                : "bg-rose-100"
            }`}
            style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
            animate={{ opacity: [0.15, 0.9, 0.15], scale: [0.85, 1.35, 0.85] }}
            transition={{ duration: p.duration, delay: p.delay, repeat: Infinity }}
          />
        ))}

        {/* Animated Shooting Star */}
        {!prefersReducedMotion && (
          <motion.div
            initial={{ x: "-10vw", y: "12vh", opacity: 0 }}
            animate={{
              x: ["-10vw", "110vw"],
              y: ["10vh", "44vh"],
              opacity: [0, 0.95, 0.85, 0],
            }}
            transition={{
              duration: 2.3,
              repeat: Infinity,
              repeatDelay: 6.5,
              ease: "easeOut",
            }}
            className="absolute h-[1.5px] w-28 rotate-[18deg] bg-gradient-to-r from-transparent via-[#f6d8cc] to-white shadow-[0_0_12px_rgba(255,241,242,0.9)]"
          />
        )}

        {/* Drifting Rose Petals */}
        {floatingPetals.map((petal) => (
          <motion.div
            key={petal.id}
            className="absolute -top-8 opacity-55"
            style={{ left: petal.left }}
            animate={{
              y: ["0dvh", "108dvh"],
              x: [0, petal.drift, -petal.drift * 0.4],
              rotate: [0, 260],
              opacity: [0, 0.65, 0.5, 0],
            }}
            transition={{
              duration: petal.duration,
              delay: petal.delay,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <svg width={petal.size} height={petal.size * 1.25} viewBox="0 0 20 25">
              <path
                d="M10 1 C16 6, 19 14, 10 24 C1 14, 4 6, 10 1 Z"
                fill="#FB7185"
                fillOpacity="0.65"
              />
            </svg>
          </motion.div>
        ))}

        {/* Tiny Glowing Floating Hearts */}
        {floatingMiniHearts.map((mh) => (
          <motion.div
            key={mh.id}
            style={{ left: mh.left, bottom: mh.bottom }}
            animate={{ y: [0, -70, -130], opacity: [0, 0.7, 0], scale: [0.7, 1.1, 0.8] }}
            transition={{
              duration: mh.duration,
              delay: mh.delay,
              repeat: Infinity,
              ease: "easeOut",
            }}
            className="absolute"
          >
            <svg
              width={mh.size}
              height={mh.size}
              viewBox="0 0 24 24"
              className="drop-shadow-[0_0_8px_rgba(251,113,133,0.7)]"
            >
              <path
                d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                fill="#FB7185"
                fillOpacity="0.65"
              />
            </svg>
          </motion.div>
        ))}
      </motion.div>

      {/* Corner Animated Rose Illustrations */}
      <CornerRose className="left-0 top-0" delay={0} />
      <CornerRose className="right-0 top-0" delay={1.2} flipX />
      <CornerRose className="bottom-0 left-0" delay={2.1} flipY />
      <CornerRose className="bottom-0 right-0" delay={0.7} flipX flipY />

      {/* Interactive Touch Hearts Layer */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-40 overflow-hidden">
        {touchHearts.map((h) => (
          <motion.div
            key={h.id}
            initial={{ opacity: 0.95, x: h.x, y: h.y, scale: 0.4 }}
            animate={{
              opacity: 0,
              x: h.x + h.driftX,
              y: h.y - 85,
              scale: 1.15,
            }}
            transition={{ duration: 1.05, ease: "easeOut" }}
            className="absolute -translate-x-1/2 -translate-y-1/2"
          >
            <svg
              width={h.size}
              height={h.size}
              viewBox="0 0 24 24"
              className="drop-shadow-[0_0_10px_rgba(251,113,133,0.85)]"
            >
              <path
                d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                fill="#FDA4AF"
              />
            </svg>
          </motion.div>
        ))}
      </div>

      {/* Top Bar: Music & Heartbeat Sound Mute Controls */}
      <div className="relative z-30 flex items-center justify-end gap-2 px-4 pt-4 sm:px-7 sm:pt-6">
        <button
          type="button"
          onClick={togglePreviewMusic}
          aria-label={previewMusicPlaying ? "Pause music preview" : "Play music preview"}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#e6b8a2]/25 bg-black/35 px-3 py-1.5 text-[11px] font-medium text-rose-100/85 backdrop-blur-md transition hover:border-rose-300/50 hover:bg-rose-950/50"
        >
          <Music className={`h-3.5 w-3.5 text-[#f6d5c6] ${previewMusicPlaying ? "animate-pulse" : ""}`} />
          <span className="hidden sm:inline">{previewMusicPlaying ? "Music On" : "Music"}</span>
        </button>

        <button
          type="button"
          onClick={() => setSoundMuted((m) => !m)}
          aria-label={soundMuted ? "Unmute heartbeat sound" : "Mute heartbeat sound"}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#e6b8a2]/25 bg-black/35 px-3 py-1.5 text-[11px] font-medium text-rose-100/85 backdrop-blur-md transition hover:border-rose-300/50 hover:bg-rose-950/50"
        >
          {soundMuted ? (
            <VolumeX className="h-3.5 w-3.5 text-rose-300/75" />
          ) : (
            <Volume2 className="h-3.5 w-3.5 text-[#f6d5c6]" />
          )}
          <span className="hidden sm:inline">{soundMuted ? "Muted" : "Heartbeat"}</span>
        </button>
      </div>

      {/* Center Stage */}
      <div className="relative z-20 mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center px-5 py-3 text-center">
        <AnimatePresence mode="wait">
          {!introDone ? (
            <motion.div
              key="cinematic-opening"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, filter: "blur(10px)" }}
              transition={{ duration: 0.7 }}
              className="flex flex-col items-center justify-center space-y-5 py-10"
            >
              <div className="space-y-4 sm:space-y-5">
                {INTRO_LINES.map((line, idx) => {
                  const isVisible = idx < visibleIntroLines;
                  const isDate = idx === 0 || idx === 2;
                  const isFinal = idx === INTRO_LINES.length - 1;
                  return (
                    <motion.p
                      key={line}
                      initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
                      animate={
                        isVisible
                          ? { opacity: 1, y: 0, filter: "blur(0px)" }
                          : { opacity: 0, y: 16, filter: "blur(6px)" }
                      }
                      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                      className={
                        isDate
                          ? "text-xs font-semibold uppercase tracking-[0.34em] text-[#e6b8a2] sm:text-sm"
                          : isFinal
                          ? "font-handwritten pt-2 text-3xl text-rose-gold sm:text-5xl"
                          : "font-serif-editorial text-xl italic text-rose-100/90 sm:text-3xl"
                      }
                    >
                      {line}
                    </motion.p>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setIntroDone(true)}
                className="mt-8 rounded-full border border-rose-200/20 bg-white/5 px-4 py-1.5 text-[11px] uppercase tracking-[0.24em] text-rose-200/75 backdrop-blur-sm transition hover:bg-white/10 hover:text-white"
              >
                Skip Intro →
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="main-welcome-stage"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
              className="flex w-full flex-col items-center"
            >
              {/* Small Uppercase Heading */}
              <motion.p
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.8 }}
                className="text-[10px] font-semibold uppercase tracking-[0.34em] text-[#e6b8a2]/90 sm:text-xs"
              >
                A LOVE STORY WRITTEN ONLY FOR YOU
              </motion.p>

              {/* Luxurious 3D-Style Glowing Heart Monogram (S & S) + Orbit Rings + Infinity */}
              <div className="relative my-3 flex h-40 w-40 items-center justify-center sm:my-4 sm:h-48 sm:w-48">
                {/* Rotating Outer Ring 1 */}
                <motion.svg
                  viewBox="0 0 220 220"
                  animate={prefersReducedMotion ? undefined : { rotate: 360 }}
                  transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
                  className="pointer-events-none absolute inset-0 h-full w-full"
                >
                  <circle
                    cx="110"
                    cy="110"
                    r="102"
                    fill="none"
                    stroke="rgba(230, 184, 162, 0.34)"
                    strokeWidth="1"
                    strokeDasharray="6 8"
                  />
                  <circle cx="110" cy="8" r="2.5" fill="#F6D5C6" />
                  <circle cx="110" cy="212" r="2.5" fill="#FB7185" />
                </motion.svg>

                {/* Counter-rotating Inner Ring 2 */}
                <motion.svg
                  viewBox="0 0 220 220"
                  animate={prefersReducedMotion ? undefined : { rotate: -360 }}
                  transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
                  className="pointer-events-none absolute inset-2.5 h-[calc(100%-20px)] w-[calc(100%-20px)]"
                >
                  <circle
                    cx="110"
                    cy="110"
                    r="94"
                    fill="none"
                    stroke="rgba(251, 113, 133, 0.25)"
                    strokeWidth="0.9"
                    strokeDasharray="24 10 3 10"
                  />
                </motion.svg>

                {/* Surrounding Soft Glowing Particles */}
                {!prefersReducedMotion &&
                  orbitParticles.map((op) => {
                    const rad = (op.angle * Math.PI) / 180;
                    const x = Math.cos(rad) * op.radius;
                    const y = Math.sin(rad) * op.radius;
                    return (
                      <motion.span
                        key={op.id}
                        style={{
                          width: op.size,
                          height: op.size,
                          transform: `translate(${x}px, ${y}px)`,
                        }}
                        animate={{ opacity: [0.25, 0.95, 0.25], scale: [0.8, 1.4, 0.8] }}
                        transition={{
                          duration: 2.2 + (op.id % 3) * 0.5,
                          delay: op.id * 0.2,
                          repeat: Infinity,
                        }}
                        className="pointer-events-none absolute rounded-full bg-[#f6d5c6] shadow-[0_0_10px_rgba(246,213,198,0.9)]"
                      />
                    );
                  })}

                {/* 3D Metallic Heart with S & S */}
                <motion.div
                  animate={
                    isEntering
                      ? { scale: [1, 1.24, 1.04, 1.3, 1.1] }
                      : prefersReducedMotion
                      ? undefined
                      : { scale: [1, 1.07, 1.01, 1.1, 1] }
                  }
                  transition={
                    isEntering
                      ? { duration: 0.9, ease: "easeOut" }
                      : { duration: 1.75, repeat: Infinity, ease: "easeInOut" }
                  }
                  className="relative flex h-28 w-28 items-center justify-center sm:h-32 sm:w-32"
                >
                  <div className="absolute inset-0 rounded-full bg-rose-600/35 blur-2xl" />
                  <svg viewBox="0 0 120 112" className="relative h-full w-full overflow-visible drop-shadow-[0_14px_28px_rgba(190,18,60,0.65)]">
                    <defs>
                      <radialGradient id="heart3DBody" cx="35%" cy="28%" r="72%">
                        <stop offset="0%" stopColor="#FDA4AF" />
                        <stop offset="32%" stopColor="#E11D48" />
                        <stop offset="72%" stopColor="#881337" />
                        <stop offset="100%" stopColor="#3B071E" />
                      </radialGradient>
                      <linearGradient id="roseGoldRim" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#FFF5F2" />
                        <stop offset="35%" stopColor="#E6B8A2" />
                        <stop offset="70%" stopColor="#F6D5C6" />
                        <stop offset="100%" stopColor="#B8746A" />
                      </linearGradient>
                    </defs>

                    {/* Outer Rose-Gold Metallic Heart */}
                    <path
                      d="M60 103 C60 103 10 71 10 35.5 C10 18.5 23.5 7 38.5 7 C48.2 7 56.2 12.2 60 19.5 C63.8 12.2 71.8 7 81.5 7 C96.5 7 110 18.5 110 35.5 C110 71 60 103 60 103 Z"
                      fill="url(#heart3DBody)"
                      stroke="url(#roseGoldRim)"
                      strokeWidth="3.4"
                    />

                    {/* Specular 3D Top Highlight */}
                    <path
                      d="M26 24 C32 15, 44 14, 50 21"
                      fill="none"
                      stroke="rgba(255,255,255,0.45)"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />

                    {/* S & S Initials */}
                    <text
                      x="60"
                      y="57"
                      textAnchor="middle"
                      fill="#FFF5F7"
                      fontFamily="Cormorant Garamond, Georgia, serif"
                      fontSize="24"
                      fontWeight="700"
                      letterSpacing="1.5"
                    >
                      S &amp; S
                    </text>
                  </svg>
                </motion.div>

                {/* Heart-Shaped Particle Explosion on Enter */}
                {explosionHearts.map((eh) => {
                  const tx = Math.cos(eh.angle) * eh.distance;
                  const ty = Math.sin(eh.angle) * eh.distance;
                  return (
                    <motion.span
                      key={eh.id}
                      initial={{ opacity: 1, x: 0, y: 0, scale: 0.4 }}
                      animate={{ opacity: 0, x: tx, y: ty, scale: 1.25 }}
                      transition={{ duration: 1.15, ease: "easeOut" }}
                      className="pointer-events-none absolute z-30"
                    >
                      <svg width={eh.size} height={eh.size} viewBox="0 0 24 24">
                        <path
                          d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                          fill={eh.color}
                        />
                      </svg>
                    </motion.span>
                  );
                })}
              </div>

              {/* Subtle Infinity Symbol Beneath Monogram */}
              <svg viewBox="0 0 90 34" className="mb-2 h-5 w-14 opacity-80 sm:h-6 sm:w-16">
                <path
                  d="M45 17 C34 4, 10 4, 10 17 C10 30, 34 30, 45 17 C56 4, 80 4, 80 17 C80 30, 56 30, 45 17 Z"
                  fill="none"
                  stroke="#E6B8A2"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>

              {/* Handwritten Subtitle */}
              <p className="font-handwritten text-2xl text-[#f6d5c6] sm:text-3xl">
                To the love of my life...
              </p>

              {/* Large Calligraphy Heading */}
              <h1 className="font-handwritten mt-0.5 text-5xl leading-tight text-rose-gold drop-shadow-[0_4px_24px_rgba(244,63,94,0.35)] sm:text-7xl">
                Saranya ❤️
              </h1>

              {/* Tanglish Welcome Lines */}
              <div className="mt-2.5 max-w-lg space-y-1 text-sm leading-relaxed text-rose-100/90 sm:mt-3 sm:space-y-1.5 sm:text-base">
                <p>Oru maasam munnadi aarambicha namma azhagana love story...</p>
                <p>Innaiku unakkaga un Sasikumar ready panniruka oru chinna surprise!</p>
                <p className="pt-0.5 font-medium text-rose-200">
                  Ready-ah di Pondatti? 🥹❤️
                </p>
              </div>

              {/* Special Dates */}
              <p className="mt-3 text-xs font-medium tracking-[0.3em] text-[#e6b8a2] sm:mt-4 sm:text-sm">
                03.11.2026 <span className="text-rose-400">♡</span> 16.11.2026
              </p>

              {/* Surprise Action / Passcode (if enabled) / Love Burst Reveal */}
              <AnimatePresence mode="wait">
                {showLoveBurstMsg ? (
                  <motion.div
                    key="love-burst-msg"
                    initial={{ opacity: 0, scale: 0.85, y: 8 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.55 }}
                    className="mt-6 py-3"
                  >
                    <p className="font-handwritten text-4xl text-rose-gold drop-shadow-[0_0_24px_rgba(244,63,94,0.7)] sm:text-5xl">
                      Love You Di Pondatti!
                    </p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="enter-form"
                    onSubmit={handleEnterLoveStory}
                    className="mt-5 flex w-full flex-col items-center gap-3 sm:mt-6"
                  >
                    {loveConfig.security.enabled && (
                      <div className="w-full max-w-xs space-y-1.5">
                        <div className="relative flex items-center">
                          <Lock className="absolute left-3.5 h-3.5 w-3.5 text-[#e6b8a2]" />
                          <input
                            type="password"
                            value={passcodeInput}
                            onChange={(e) => setPasscodeInput(e.target.value)}
                            placeholder="Secret code..."
                            className="w-full rounded-full border border-[#e6b8a2]/35 bg-black/40 py-2 pl-9 pr-4 text-center text-xs tracking-widest text-rose-50 placeholder:tracking-normal placeholder:text-rose-200/45 focus:border-rose-400 focus:outline-none backdrop-blur-md"
                          />
                        </div>
                        <p className="text-[11px] text-rose-200/60">
                          Hint: {loveConfig.security.hint}
                        </p>
                        {passcodeError && (
                          <p className="text-xs text-rose-400">{passcodeError}</p>
                        )}
                      </div>
                    )}

                    <div className="relative inline-flex items-center justify-center">
                      {/* Ambient floating sparkles around button */}
                      {!prefersReducedMotion && (
                        <>
                          <motion.span
                            animate={{ y: [-3, -10, -3], opacity: [0.4, 1, 0.4] }}
                            transition={{ duration: 2.2, repeat: Infinity }}
                            className="pointer-events-none absolute -left-5 -top-2 text-[#f6d5c6]"
                          >
                            <Sparkles className="h-4 w-4" />
                          </motion.span>
                          <motion.span
                            animate={{ y: [2, -8, 2], opacity: [0.4, 1, 0.4] }}
                            transition={{ duration: 2.6, delay: 0.7, repeat: Infinity }}
                            className="pointer-events-none absolute -right-5 -bottom-1 text-rose-300"
                          >
                            <Sparkles className="h-3.5 w-3.5" />
                          </motion.span>
                        </>
                      )}

                      <motion.button
                        type="submit"
                        whileHover={{ scale: 1.045 }}
                        whileTap={{ scale: 0.96 }}
                        className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full border border-[#f6d5c6]/55 bg-gradient-to-r from-[#881337] via-[#be123c] to-[#d4958a] px-8 py-3.5 text-sm font-semibold tracking-wide text-white shadow-[0_0_32px_rgba(225,29,72,0.5),inset_0_1px_1px_rgba(255,241,242,0.4)] transition sm:px-10 sm:py-4 sm:text-base"
                      >
                        <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                        <span className="relative">Enter Our Love Story ❤️</span>
                      </motion.button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>

              {/* Personalized Handwritten Signature */}
              <div className="mt-5 leading-tight sm:mt-6">
                <p className="font-serif-editorial text-xs italic tracking-wider text-rose-200/75 sm:text-sm">
                  With endless love,
                </p>
                <p className="font-handwritten mt-0.5 text-3xl text-[#f6d5c6] sm:text-4xl">
                  Un Sasikumar ❤️
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Cinematic Tagline */}
      <footer className="relative z-20 px-4 pb-4 text-center sm:pb-6">
        <p className="text-[10px] uppercase tracking-[0.28em] text-[#e6b8a2]/65 sm:text-xs">
          One Girl. One Heart. One Beautiful Love Story.
        </p>
      </footer>
    </motion.section>
  );
}
