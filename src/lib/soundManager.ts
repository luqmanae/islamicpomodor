'use client';

type SoundName = 'tick' | 'bell' | 'start' | 'end' | 'notification';

class SoundManager {
  private ctx: AudioContext | null = null;
  private ambientNode: AudioBufferSourceNode | null = null;
  private ambientGain: GainNode | null = null;
  private initialized = false;

  private getCtx(): AudioContext {
    if (!this.ctx) {
      const AudioCtx = (window.AudioContext || (window as (Window & { webkitAudioContext?: typeof AudioContext })).webkitAudioContext) as typeof AudioContext;
    this.ctx = new AudioCtx();
    }
    return this.ctx;
  }

  async init() {
    if (this.initialized) return;
    this.initialized = true;
  }

  resume() {
    if (this.ctx?.state === 'suspended') {
      this.ctx.resume();
    }
  }

  playTone(
    frequency: number,
    duration: number,
    type: OscillatorType = 'sine',
    volume = 0.3
  ) {
    try {
      const ctx = this.getCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = type;
      osc.frequency.value = frequency;
      gain.gain.setValueAtTime(volume, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + duration);
    } catch {}
  }

  play(name: SoundName) {
    switch (name) {
      case 'tick':
        this.playTone(800, 0.05, 'square', 0.05);
        break;
      case 'bell':
        this.playTone(880, 0.6, 'sine', 0.4);
        setTimeout(() => this.playTone(660, 0.4, 'sine', 0.2), 200);
        break;
      case 'start':
        this.playTone(523, 0.15, 'sine', 0.25);
        setTimeout(() => this.playTone(659, 0.15, 'sine', 0.25), 150);
        break;
      case 'end':
        this.playTone(880, 0.3, 'sine', 0.35);
        setTimeout(() => this.playTone(784, 0.3, 'sine', 0.3), 300);
        setTimeout(() => this.playTone(698, 0.5, 'sine', 0.3), 600);
        break;
      case 'notification':
        this.playTone(440, 0.2, 'sine', 0.2);
        setTimeout(() => this.playTone(554, 0.3, 'sine', 0.2), 200);
        break;
    }
  }

  setAmbientVolume(volume: number) {
    if (this.ambientGain) {
      this.ambientGain.gain.setTargetAtTime(volume, this.getCtx().currentTime, 0.3);
    }
  }

  stopAmbient() {
    if (this.ambientNode) {
      try {
        this.ambientGain?.gain.setTargetAtTime(0, this.getCtx().currentTime, 0.5);
        setTimeout(() => {
          this.ambientNode?.stop();
          this.ambientNode = null;
        }, 600);
      } catch {}
    }
  }
}

export const soundManager = typeof window !== 'undefined' ? new SoundManager() : null;
