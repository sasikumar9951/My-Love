// Gentle romantic ambient piano-pad synthesizer using Web Audio API
// Used seamlessly as a fallback when no custom MP3 file is provided in public/music/

class AmbientMelodyPlayer {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private timerId: number | null = null;
  private isPlaying = false;
  private step = 0;
  private volume = 0.4;

  // Romantic Fmaj7 -> Dm9 -> Bbmaj7 -> Csus4 progression (in Hz)
  private chords = [
    [174.61, 220.0, 261.63, 329.63, 440.0], // Fmaj7
    [146.83, 220.0, 261.63, 329.63, 349.23], // Dm9
    [116.54, 174.61, 220.0, 293.66, 349.23], // Bbmaj7
    [130.81, 174.61, 196.0, 261.63, 329.63], // Csus4/C
  ];

  private ensureContext() {
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.volume * 0.25;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
  }

  private playNote(freq: number, duration: number, delayOffset = 0, gainPeak = 0.16) {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime + delayOffset;

    const osc = this.ctx.createOscillator();
    const subOsc = this.ctx.createOscillator();
    const noteGain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);

    subOsc.type = "triangle";
    subOsc.frequency.setValueAtTime(freq * 2, now);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1100, now);

    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.18);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    const subGain = this.ctx.createGain();
    subGain.gain.value = 0.08;

    osc.connect(filter);
    subOsc.connect(subGain);
    subGain.connect(filter);
    filter.connect(noteGain);
    noteGain.connect(this.masterGain);

    osc.start(now);
    subOsc.start(now);
    osc.stop(now + duration + 0.05);
    subOsc.stop(now + duration + 0.05);
  }

  public start() {
    if (this.isPlaying) return;
    this.ensureContext();
    this.isPlaying = true;

    const tick = () => {
      if (!this.isPlaying) return;
      const chordIndex = Math.floor(this.step / 4) % this.chords.length;
      const noteIndex = this.step % 4;
      const chord = this.chords[chordIndex];

      // Warm bass pad on beat 0
      if (noteIndex === 0) {
        this.playNote(chord[0], 3.8, 0, 0.14);
        this.playNote(chord[1], 3.4, 0.08, 0.09);
      }

      // Gentle arpeggiated melody note
      const melodyFreq = chord[(noteIndex + 1) % chord.length];
      this.playNote(melodyFreq, 2.2, 0.02, 0.12);

      // Occasional high sparkle harmonic
      if (noteIndex === 2) {
        this.playNote(chord[chord.length - 1] * 2, 1.9, 0.35, 0.05);
      }

      this.step += 1;
    };

    tick();
    this.timerId = window.setInterval(tick, 950);
  }

  public stop() {
    this.isPlaying = false;
    if (this.timerId !== null) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
  }

  public setVolume(val: number) {
    this.volume = val;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(val * 0.25, this.ctx.currentTime, 0.08);
    }
  }
}

export const ambientMelody = new AmbientMelodyPlayer();
