import { loveConfig } from "../config/loveConfig";
import { MonogramHeart } from "./MonogramHeart";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-rose-200/15 bg-black/50 px-5 py-14 text-center backdrop-blur-md">
      <div className="mx-auto flex max-w-3xl flex-col items-center">
        <MonogramHeart size="lg" variant="infinity" />

        <div className="mt-6 flex flex-col items-center gap-2 text-xs tracking-[0.22em] text-[#e6b8a2] uppercase sm:flex-row sm:gap-6">
          <span>{loveConfig.footer.milestones[0]}</span>
          <span className="hidden text-rose-400/60 sm:inline">•</span>
          <span>{loveConfig.footer.milestones[1]}</span>
        </div>

        <div className="mt-6 space-y-1.5">
          <p className="font-serif-editorial text-lg text-rose-100/90">
            {loveConfig.footer.designedBy}
          </p>
          <p className="text-xs tracking-[0.2em] uppercase text-rose-300/75">
            {loveConfig.footer.dedicatedTo}
          </p>
        </div>
      </div>
    </footer>
  );
}
