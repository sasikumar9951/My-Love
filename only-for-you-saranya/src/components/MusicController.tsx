import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Music, Pause, Play, Upload, Volume2, VolumeX, X } from "lucide-react";
import { loveConfig } from "../config/loveConfig";
import { ambientMelody } from "../utils/ambientMelody";

interface MusicControllerProps {
  autoStartTrigger: number;
  visible: boolean;
}

export function MusicController({ autoStartTrigger, visible }: MusicControllerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState<number>(loveConfig.audio.defaultVolume);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [usingFallbackSynth, setUsingFallbackSynth] = useState(false);
  const [songName, setSongName] = useState<string>(loveConfig.audio.songTitle);
  const [customAudioUrl, setCustomAudioUrl] = useState<string | null>(null);

  // Initialize HTMLAudioElement
  useEffect(() => {
    const audio = new Audio();
    audio.loop = true;
    audio.volume = volume;
    if (loveConfig.audio.src) {
      audio.src = loveConfig.audio.src;
    }
    audioRef.current = audio;

    return () => {
      audio.pause();
      ambientMelody.stop();
      if (customAudioUrl) {
        URL.revokeObjectURL(customAudioUrl);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Sync volume & mute
  useEffect(() => {
    const effectiveVol = isMuted ? 0 : volume;
    if (audioRef.current) {
      audioRef.current.volume = effectiveVol;
    }
    ambientMelody.setVolume(effectiveVol);
  }, [volume, isMuted]);

  const startPlayback = async () => {
    const audio = audioRef.current;
    if (audio && (customAudioUrl || loveConfig.audio.src)) {
      try {
        await audio.play();
        ambientMelody.stop();
        setUsingFallbackSynth(false);
        setIsPlaying(true);
        return;
      } catch {
        // Audio file may not exist yet or browser blocked; fall back to ambient synth if enabled
      }
    }

    if (loveConfig.audio.enableAmbientSynthFallback) {
      ambientMelody.setVolume(isMuted ? 0 : volume);
      ambientMelody.start();
      setUsingFallbackSynth(true);
      setIsPlaying(true);
    }
  };

  const pausePlayback = () => {
    audioRef.current?.pause();
    ambientMelody.stop();
    setIsPlaying(false);
  };

  const togglePlay = () => {
    if (isPlaying) {
      pausePlayback();
    } else {
      void startPlayback();
    }
  };

  // Start automatically when entry button is clicked
  useEffect(() => {
    if (autoStartTrigger > 0) {
      void startPlayback();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoStartTrigger]);

  const handleUploadAudio = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !audioRef.current) return;

    if (customAudioUrl) {
      URL.revokeObjectURL(customAudioUrl);
    }
    const url = URL.createObjectURL(file);
    setCustomAudioUrl(url);
    setSongName(file.name.replace(/\.[^/.]+$/, ""));
    ambientMelody.stop();
    setUsingFallbackSynth(false);

    audioRef.current.src = url;
    audioRef.current.load();
    audioRef.current
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => setIsPlaying(false));
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-4 right-4 z-40 sm:bottom-6 sm:right-6">
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            transition={{ duration: 0.22 }}
            className="glass-love mb-3 w-72 rounded-2xl p-4 text-rose-50"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="text-[11px] uppercase tracking-[0.2em] text-rose-300/80">
                  {usingFallbackSynth ? "Ambient Piano Mode" : "Now Playing"}
                </p>
                <p className="truncate font-serif-editorial text-lg font-semibold text-rose-50">
                  {songName}
                </p>
                <p className="text-xs text-rose-200/70">{loveConfig.audio.artist}</p>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close music settings"
                className="rounded-full p-1 text-rose-200/70 transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 flex items-center gap-3">
              <button
                type="button"
                onClick={() => setIsMuted((m) => !m)}
                aria-label={isMuted ? "Unmute" : "Mute"}
                className="rounded-full bg-white/5 p-2 text-rose-200 transition hover:bg-white/10"
              >
                {isMuted || volume === 0 ? (
                  <VolumeX className="h-4 w-4" />
                ) : (
                  <Volume2 className="h-4 w-4" />
                )}
              </button>
              <input
                type="range"
                min={0}
                max={1}
                step={0.02}
                value={isMuted ? 0 : volume}
                onChange={(e) => {
                  const next = parseFloat(e.target.value);
                  setVolume(next);
                  if (next > 0 && isMuted) setIsMuted(false);
                }}
                aria-label="Music volume"
                className="h-1.5 w-full cursor-pointer accent-rose-400"
              />
            </div>

            <div className="mt-4 border-t border-rose-200/10 pt-3">
              <input
                ref={fileInputRef}
                type="file"
                accept="audio/*"
                onChange={handleUploadAudio}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-rose-300/25 bg-rose-500/15 px-3 py-2 text-xs font-medium text-rose-100 transition hover:bg-rose-500/25"
              >
                <Upload className="h-3.5 w-3.5" />
                Choose Custom Song (MP3/M4A)
              </button>
              <p className="mt-1.5 text-center text-[10px] text-rose-200/55">
                Tip: Or place your song at <code>public/music/our-song.mp3</code>
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating pill */}
      <div className="glass-love flex items-center gap-1.5 rounded-full p-1.5 pr-3 shadow-2xl">
        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? "Pause music" : "Play music"}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-rose-500 to-[#7F1D3A] text-white shadow-lg shadow-rose-950/60 transition active:scale-95"
        >
          {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 translate-x-0.5" />}
        </button>

        <button
          type="button"
          onClick={() => setDrawerOpen((o) => !o)}
          className="flex items-center gap-2 rounded-full px-2 py-1 text-left transition hover:bg-white/5"
        >
          <Music className={`h-3.5 w-3.5 text-rose-300 ${isPlaying ? "animate-pulse" : ""}`} />
          <span className="max-w-[92px] truncate text-xs font-medium text-rose-100">
            {isPlaying ? songName : "Play Song"}
          </span>
        </button>
      </div>
    </div>
  );
}
