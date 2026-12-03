// Subtle, warm Web Audio API heartbeat ("lub-dub") sound effect
// Plays only after user interaction and respects mute state

class HeartbeatSoundEngine {
  private ctx: AudioContext | null = null;
  private lastPlayedAt = 0;

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private triggerPulse(ctx: AudioContext, delay: number, startFreq: number, peakGain: number) {
    const t = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = "sine";
    osc.frequency.setValueAtTime(startFreq, t);
    osc.frequency.exponentialRampToValueAtTime(34, t + 0.14);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(160, t);

    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(peakGain, t + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(t);
    osc.stop(t + 0.2);
  }

  public playLubDub(muted: boolean) {
    if (muted) return;
    const now = Date.now();
    if (now - this.lastPlayedAt < 550) return;
    this.lastPlayedAt = now;

    const ctx = this.ensureContext();
    if (!ctx) return;

    // "Lub" followed shortly by "Dub"
    this.triggerPulse(ctx, 0, 74, 0.22);
    this.triggerPulse(ctx, 0.2, 62, 0.16);
  }
}

export const heartbeatSound = new HeartbeatSoundEngine();
