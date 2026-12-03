import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AmbientBackground } from "./components/AmbientBackground";
import { CinematicIntro } from "./components/CinematicIntro";
import { FinalSurprise } from "./components/FinalSurprise";
import { Footer } from "./components/Footer";
import { FutureTogether } from "./components/FutureTogether";
import { HoldMyHeart } from "./components/HoldMyHeart";
import { HundredReasonsJar } from "./components/HundredReasonsJar";
import { LoveClock } from "./components/LoveClock";
import { LoveLetter } from "./components/LoveLetter";
import { MemoryGallery } from "./components/MemoryGallery";
import { MusicController } from "./components/MusicController";
import { OpenWhenLetters } from "./components/OpenWhenLetters";
import { SecretEntryScreen } from "./components/SecretEntryScreen";
import { SecretMidnightMessage } from "./components/SecretMidnightMessage";
import { SpecialDatesTimeline } from "./components/SpecialDatesTimeline";
import { ThingsILove } from "./components/ThingsILove";
import { VirtualLoveCorner } from "./components/VirtualLoveCorner";
import { loveConfig } from "./config/loveConfig";

const navLinks = [
  { href: "#timeline", label: "Our Dates" },
  { href: "#love-clock", label: "Love Clock" },
  { href: "#love-letter", label: "Letter" },
  { href: "#open-when", label: "Open When" },
  { href: "#reasons-jar", label: "100 Reasons" },
  { href: "#memory-gallery", label: "Memories" },
  { href: "#hold-my-heart", label: "Hold Heart" },
  { href: "#midnight-secret", label: "Midnight" },
  { href: "#final-surprise", label: "Surprise" },
];

export function App() {
  const [unlocked, setUnlocked] = useState(false);
  const [musicTrigger, setMusicTrigger] = useState(0);

  const handleUnlock = () => {
    setUnlocked(true);
    setMusicTrigger((t) => t + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="relative min-h-screen bg-[#07050a] text-[#fdf2f5]">
      <AmbientBackground />

      <AnimatePresence>
        {!unlocked && <SecretEntryScreen onUnlock={handleUnlock} />}
      </AnimatePresence>

      {unlocked && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="relative z-10"
        >
          {/* Minimalist floating top bar */}
          <header className="sticky top-3 z-30 mx-auto max-w-5xl px-4">
            <nav
              aria-label="Romantic chapters"
              className="glass-love flex items-center justify-between gap-2 rounded-full px-4 py-2 sm:px-6"
            >
              <a
                href="#intro"
                className="font-serif-editorial shrink-0 text-sm font-semibold tracking-wider text-rose-gold sm:text-base"
              >
                {loveConfig.couple.initialsDisplay} ❤️
              </a>
              <div className="no-scrollbar flex items-center gap-1 overflow-x-auto sm:gap-1.5">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="shrink-0 rounded-full px-2.5 py-1 text-[11px] font-medium tracking-wide text-rose-100/75 transition hover:bg-white/10 hover:text-white sm:text-xs"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </nav>
          </header>

          <main>
            <CinematicIntro />
            <SpecialDatesTimeline />
            <LoveClock />
            <LoveLetter />
            <OpenWhenLetters />
            <ThingsILove />
            <HundredReasonsJar />
            <MemoryGallery />
            <VirtualLoveCorner />
            <HoldMyHeart />
            <FutureTogether />
            <SecretMidnightMessage />
            <FinalSurprise />
          </main>

          <Footer />
        </motion.div>
      )}

      <MusicController autoStartTrigger={musicTrigger} visible={unlocked} />
    </div>
  );
}

export default App;
