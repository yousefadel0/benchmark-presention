/**
 * Minimalist Web Audio Synthesizer for high-end UI feedback
 * Pure synthesized tones (no external audio assets required)
 */

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = typeof window !== 'undefined' && typeof localStorage !== 'undefined' 
      ? localStorage.getItem('minimax_sound_muted') === 'true' 
      : false;
  }

  init() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  toggleMute() {
    this.muted = !this.muted;
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('minimax_sound_muted', this.muted);
    }
    if (!this.muted) {
      this.playTone(660, 0.08, 'sine');
    }
    return this.muted;
  }

  isMuted() {
    return this.muted;
  }

  playTone(freq = 440, duration = 0.05, type = 'sine', gainVal = 0.05) {
    if (this.muted) return;
    try {
      this.init();
      if (!this.ctx) return;
      
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      
      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
      
      gain.gain.setValueAtTime(gainVal, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + duration);
      
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      
      osc.start();
      osc.stop(this.ctx.currentTime + duration);
    } catch (e) {
      // AudioContext might be blocked until user gesture
    }
  }

  // Futuristic micro-click for buttons & navigation
  playClick() {
    this.playTone(800, 0.03, 'triangle', 0.03);
  }

  // Slide transition whoosh/tone
  playSlideTransition() {
    if (this.muted) return;
    try {
      this.init();
      if (!this.ctx) return;
      
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(320, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(540, this.ctx.currentTime + 0.12);
      
      gain.gain.setValueAtTime(0.04, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.12);
      
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      
      osc.start();
      osc.stop(this.ctx.currentTime + 0.12);
    } catch (e) {}
  }

  // Success chime for 100% scores & test passes
  playSuccess() {
    if (this.muted) return;
    setTimeout(() => this.playTone(523.25, 0.1, 'sine', 0.04), 0);
    setTimeout(() => this.playTone(659.25, 0.1, 'sine', 0.04), 80);
    setTimeout(() => this.playTone(783.99, 0.2, 'sine', 0.05), 160);
  }

  // Failure warning chime
  playFailure() {
    if (this.muted) return;
    setTimeout(() => this.playTone(392.00, 0.1, 'sawtooth', 0.03), 0);
    setTimeout(() => this.playTone(329.63, 0.2, 'sawtooth', 0.03), 100);
  }

  // Modal open pop
  playModalOpen() {
    this.playTone(440, 0.06, 'sine', 0.04);
  }
}

export const sound = new SoundEngine();
