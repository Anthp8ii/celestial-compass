// Web Audio API based synthesized celestial ambient soundscapes
class CosmicAudioService {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private ambientGain: GainNode | null = null;
  private isPlaying: boolean = false;
  private oscillators: OscillatorNode[] = [];
  private sparkleInterval: number | null = null;

  private initContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.setValueAtTime(0.22, this.ctx.currentTime);
        this.masterGain.connect(this.ctx.destination);
      }
    }
  }

  public toggleAmbientSound(): boolean {
    this.initContext();
    if (!this.ctx || !this.masterGain) return false;

    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    if (this.isPlaying) {
      this.stopAmbientSound();
      return false;
    } else {
      this.startAmbientSound();
      return true;
    }
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }

  public playChime(frequency: number = 528) {
    this.initContext();
    if (!this.ctx || !this.masterGain) return;
    try {
      if (this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(frequency, now);

      // Soft attack to prevent clicking, gentle exponential tail
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.12, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.2);

      osc.connect(gain);
      gain.connect(this.masterGain);

      osc.start(now);
      osc.stop(now + 2.25);
    } catch {
      // Audio autoplay policy or error
    }
  }

  private startAmbientSound() {
    if (!this.ctx || !this.masterGain) return;
    this.stopAmbientSoundImmediate();

    const now = this.ctx.currentTime;

    // Dedicated ambient bus with smooth fade-in
    const ambientBus = this.ctx.createGain();
    ambientBus.gain.setValueAtTime(0.0001, now);
    ambientBus.gain.linearRampToValueAtTime(0.35, now + 1.8);

    // Warm low-pass filter with gentle breathing LFO
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(650, now);
    filter.Q.setValueAtTime(0.8, now);

    const filterLfo = this.ctx.createOscillator();
    const filterLfoGain = this.ctx.createGain();
    filterLfo.type = 'sine';
    filterLfo.frequency.setValueAtTime(0.07, now);
    filterLfoGain.gain.setValueAtTime(220, now);
    filterLfo.connect(filterLfoGain);
    filterLfoGain.connect(filter.frequency);
    filterLfo.start(now);

    filter.connect(ambientBus);
    ambientBus.connect(this.masterGain);
    this.ambientGain = ambientBus;

    // Lush, consonant Cmaj9 cosmic pad (warm sine layers with subtle detuning)
    const padVoices = [
      { freq: 130.81, detune: -3, vol: 0.28 }, // C3
      { freq: 130.81, detune: 3, vol: 0.24 },  // C3 chorus
      { freq: 196.0, detune: -2, vol: 0.2 },   // G3
      { freq: 261.63, detune: 2, vol: 0.16 },  // C4
      { freq: 329.63, detune: -2, vol: 0.12 }, // E4
      { freq: 392.0, detune: 3, vol: 0.09 },   // G4
      { freq: 587.33, detune: 0, vol: 0.05 },  // D5 (air/shimmer)
    ];

    const newOscs: OscillatorNode[] = [filterLfo];

    padVoices.forEach((voice, idx) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const voiceGain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(voice.freq, now);
      osc.detune.setValueAtTime(voice.detune, now);
      voiceGain.gain.setValueAtTime(voice.vol, now);

      // Subtle slow amplitude swell (properly routed through lfoGain)
      const lfo = this.ctx.createOscillator();
      const lfoGain = this.ctx.createGain();
      lfo.type = 'sine';
      lfo.frequency.setValueAtTime(0.08 + idx * 0.025, now);
      lfoGain.gain.setValueAtTime(voice.vol * 0.25, now);
      lfo.connect(lfoGain);
      lfoGain.connect(voiceGain.gain);
      lfo.start(now);

      osc.connect(voiceGain);
      voiceGain.connect(filter);
      osc.start(now);

      newOscs.push(osc, lfo);
    });

    // Gentle occasional pentatonic starlight shimmer
    const shimmerNotes = [523.25, 587.33, 659.25, 783.99, 987.77, 1046.5];
    this.sparkleInterval = window.setInterval(() => {
      if (!this.isPlaying || !this.ctx || !this.ambientGain) return;
      const note = shimmerNotes[Math.floor(Math.random() * shimmerNotes.length)];
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(note, t);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.055, t + 0.35);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 3.4);
      osc.connect(g);
      g.connect(this.ambientGain);
      osc.start(t);
      osc.stop(t + 3.5);
    }, 4800);

    this.oscillators = newOscs;
    this.isPlaying = true;
  }

  private stopAmbientSoundImmediate() {
    if (this.sparkleInterval !== null) {
      clearInterval(this.sparkleInterval);
      this.sparkleInterval = null;
    }
    this.oscillators.forEach(osc => {
      try {
        osc.stop();
        osc.disconnect();
      } catch {
        // Ignored
      }
    });
    this.oscillators = [];
    this.ambientGain = null;
    this.isPlaying = false;
  }

  public stopAmbientSound() {
    if (this.sparkleInterval !== null) {
      clearInterval(this.sparkleInterval);
      this.sparkleInterval = null;
    }
    this.isPlaying = false;

    const oscsToStop = this.oscillators;
    const bus = this.ambientGain;
    this.oscillators = [];
    this.ambientGain = null;

    if (this.ctx && bus) {
      const now = this.ctx.currentTime;
      bus.gain.cancelScheduledValues(now);
      bus.gain.setValueAtTime(Math.max(bus.gain.value, 0.0001), now);
      bus.gain.linearRampToValueAtTime(0.0001, now + 0.55);

      window.setTimeout(() => {
        oscsToStop.forEach(osc => {
          try {
            osc.stop();
            osc.disconnect();
          } catch {
            // Ignored
          }
        });
      }, 600);
    } else {
      oscsToStop.forEach(osc => {
        try {
          osc.stop();
          osc.disconnect();
        } catch {
          // Ignored
        }
      });
    }
  }
}

export const cosmicAudio = new CosmicAudioService();
