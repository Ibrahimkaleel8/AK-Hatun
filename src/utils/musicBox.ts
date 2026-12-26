/**
 * Gentle Web Audio music-box rendition of "Happy Birthday"
 * Used automatically when no custom MP3 audioUrl is configured on the cassette tape.
 */
class BirthdayMusicBox {
  private ctx: AudioContext | null = null;
  private isPlaying = false;
  private timeouts: number[] = [];

  // Notes in Hz for "Happy Birthday to You"
  private readonly melody: Array<[number, number]> = [
    [261.63, 0.32], // C4
    [261.63, 0.22], // C4
    [293.66, 0.5],  // D4
    [261.63, 0.5],  // C4
    [349.23, 0.5],  // F4
    [329.63, 0.95], // E4

    [261.63, 0.32], // C4
    [261.63, 0.22], // C4
    [293.66, 0.5],  // D4
    [261.63, 0.5],  // C4
    [392.0, 0.5],   // G4
    [349.23, 0.95], // F4

    [261.63, 0.32], // C4
    [261.63, 0.22], // C4
    [523.25, 0.5],  // C5
    [440.0, 0.5],   // A4
    [349.23, 0.5],  // F4
    [329.63, 0.5],  // E4
    [293.66, 0.95], // D4

    [466.16, 0.32], // Bb4
    [466.16, 0.22], // Bb4
    [440.0, 0.5],   // A4
    [349.23, 0.5],  // F4
    [392.0, 0.5],   // G4
    [349.23, 1.1],  // F4
  ];

  private playNote(freq: number, duration: number) {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const overtone = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    overtone.type = 'triangle';
    overtone.frequency.setValueAtTime(freq * 2, now);

    const overtoneGain = this.ctx.createGain();
    overtoneGain.gain.setValueAtTime(0.06, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.16, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + duration + 0.35);

    osc.connect(gain);
    overtone.connect(overtoneGain);
    overtoneGain.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + duration + 0.4);
    overtone.stop(now + duration + 0.4);
  }

  public start(onStop?: () => void) {
    if (this.isPlaying) return;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    this.isPlaying = true;
    const scheduleLoop = () => {
      if (!this.isPlaying) return;
      let offsetMs = 0;
      for (const [freq, dur] of this.melody) {
        const id = window.setTimeout(() => {
          if (this.isPlaying) {
            this.playNote(freq, dur);
          }
        }, offsetMs);
        this.timeouts.push(id);
        offsetMs += dur * 1000;
      }
      const loopId = window.setTimeout(() => {
        if (this.isPlaying) {
          scheduleLoop();
        } else {
          onStop?.();
        }
      }, offsetMs + 900);
      this.timeouts.push(loopId);
    };

    scheduleLoop();
  }

  public stop() {
    this.isPlaying = false;
    for (const id of this.timeouts) {
      window.clearTimeout(id);
    }
    this.timeouts = [];
  }
}

export const musicBox = new BirthdayMusicBox();
