/** Tiny synthesized soundscape — no external audio assets. */
export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.ambientGain = null;
    this.muted = false;
    try { this.muted = localStorage.getItem('satisfy-muted') === '1'; } catch (e) { /* noop */ }
    this.ambientStarted = false;
  }

  unlock() {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {}); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try {
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.muted ? 0 : 0.42;
      this.master.connect(this.ctx.destination);
      this.startAmbient();
    } catch (e) { this.ctx = null; }
  }

  startAmbient() {
    if (!this.ctx || this.ambientStarted) return;
    this.ambientStarted = true;
    const ctx = this.ctx;
    const bus = ctx.createGain(); bus.gain.value = 0.0; bus.connect(this.master);
    // slow fade-in
    bus.gain.linearRampToValueAtTime(0.55, ctx.currentTime + 3);
    this.ambientGain = bus;

    // low warm pad
    const padFilter = ctx.createBiquadFilter(); padFilter.type = 'lowpass'; padFilter.frequency.value = 420; padFilter.Q.value = 0.6;
    padFilter.connect(bus);
    const freqs = [55, 82.4, 110, 164.8];
    freqs.forEach((f, i) => {
      const o = ctx.createOscillator(); o.type = i % 2 ? 'triangle' : 'sine'; o.frequency.value = f;
      const g = ctx.createGain(); g.gain.value = [0.11, 0.07, 0.055, 0.03][i];
      const lfo = ctx.createOscillator(); lfo.frequency.value = 0.05 + i * 0.023;
      const lg = ctx.createGain(); lg.gain.value = g.gain.value * 0.55;
      lfo.connect(lg); lg.connect(g.gain);
      o.connect(g); g.connect(padFilter); o.start(); lfo.start();
    });

    // airy wind noise
    const len = ctx.sampleRate * 4;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    const noise = ctx.createBufferSource(); noise.buffer = buf; noise.loop = true;
    const nf = ctx.createBiquadFilter(); nf.type = 'bandpass'; nf.frequency.value = 520; nf.Q.value = 0.7;
    const ng = ctx.createGain(); ng.gain.value = 0.035;
    noise.connect(nf); nf.connect(ng); ng.connect(bus); noise.start();

    // gentle arpeggio motif (very quiet, alien)
    const notes = [329.6, 392.0, 493.9, 659.3, 587.3, 493.9, 392.0, 293.7];
    let step = 0;
    this.motif = setInterval(() => {
      if (this.muted || !this.ctx || this.ctx.state !== 'running') return;
      if (Math.random() < 0.35) { step++; return; }
      const f = notes[step % notes.length]; step++;
      const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = f;
      const g = ctx.createGain(); g.gain.value = 0;
      const t = ctx.currentTime;
      g.gain.linearRampToValueAtTime(0.028, t + 0.25);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 2.2);
      o.connect(g); g.connect(this.ambientGain);
      o.start(t); o.stop(t + 2.4);
    }, 2400);
  }

  setMuted(muted) {
    this.muted = !!muted;
    try { localStorage.setItem('satisfy-muted', this.muted ? '1' : '0'); } catch (e) { /* noop */ }
    if (this.master && this.ctx) {
      this.master.gain.cancelScheduledValues(this.ctx.currentTime);
      this.master.gain.linearRampToValueAtTime(this.muted ? 0 : 0.42, this.ctx.currentTime + 0.15);
    }
  }

  toggleMute() { this.setMuted(!this.muted); return this.muted; }

  tone(freq, dur, { type = 'sine', gain = 0.12, delay = 0, freqEnd = null, attack = 0.008 } = {}) {
    if (!this.ctx || this.muted) return;
    const ctx = this.ctx, t = ctx.currentTime + delay;
    const o = ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(freq, t);
    if (freqEnd) o.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), t + dur);
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(this.master); o.start(t); o.stop(t + dur + 0.03);
  }

  noiseBurst(dur, { gain = 0.12, delay = 0, freq = 900, q = 0.8, type = 'bandpass' } = {}) {
    if (!this.ctx || this.muted) return;
    const ctx = this.ctx, t = ctx.currentTime + delay;
    const len = Math.max(0.05, dur) * ctx.sampleRate;
    const buf = ctx.createBuffer(1, Math.ceil(len), ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = ctx.createBufferSource(); src.buffer = buf;
    const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
    const g = ctx.createGain(); g.gain.value = gain;
    src.connect(f); f.connect(g); g.connect(this.master); src.start(t);
  }

  play(name) {
    if (!this.ctx || this.muted) return;
    if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
    switch (name) {
      case 'click':
        this.tone(620, 0.05, { type: 'triangle', gain: 0.07, freqEnd: 760 }); break;
      case 'select':
        this.tone(440, 0.07, { type: 'triangle', gain: 0.08, freqEnd: 660 }); break;
      case 'open':
        this.tone(300, 0.1, { type: 'triangle', gain: 0.09, freqEnd: 480 });
        this.tone(600, 0.12, { type: 'sine', gain: 0.06, delay: 0.06, freqEnd: 900 }); break;
      case 'close':
        this.tone(480, 0.1, { type: 'triangle', gain: 0.08, freqEnd: 260 }); break;
      case 'rotate':
        this.tone(330, 0.045, { type: 'square', gain: 0.045, freqEnd: 240 }); break;
      case 'place':
        this.tone(96, 0.22, { type: 'sine', gain: 0.32, freqEnd: 46 });
        this.noiseBurst(0.16, { gain: 0.14, freq: 700, q: 0.6 });
        this.tone(740, 0.1, { type: 'triangle', gain: 0.07, delay: 0.04, freqEnd: 1080 });
        this.tone(1110, 0.14, { type: 'sine', gain: 0.045, delay: 0.1 }); break;
      case 'belt':
        for (let i = 0; i < 4; i++) this.tone(180 + i * 22, 0.05, { type: 'square', gain: 0.045, delay: i * 0.055 });
        this.tone(523, 0.14, { type: 'triangle', gain: 0.07, delay: 0.24 }); break;
      case 'link':
        this.tone(660, 0.12, { type: 'sine', gain: 0.1 });
        this.tone(880, 0.16, { type: 'sine', gain: 0.09, delay: 0.08 });
        this.tone(1320, 0.2, { type: 'sine', gain: 0.06, delay: 0.16 }); break;
      case 'error':
        this.tone(160, 0.11, { type: 'sawtooth', gain: 0.07 });
        this.tone(120, 0.16, { type: 'sawtooth', gain: 0.07, delay: 0.1 }); break;
      case 'feed':
        this.tone(420, 0.06, { type: 'triangle', gain: 0.08, freqEnd: 560 }); break;
      case 'mine':
        this.noiseBurst(0.07, { gain: 0.035, freq: 1250 + Math.random() * 500, q: 1.4 });
        this.tone(150 + Math.random() * 24, 0.05, { type: 'square', gain: 0.028, freqEnd: 95 }); break;
      case 'mineHit':
        this.noiseBurst(0.16, { gain: 0.11, freq: 780, q: 0.7 });
        this.tone(620, 0.12, { type: 'triangle', gain: 0.085, freqEnd: 980 });
        this.tone(310, 0.1, { type: 'sine', gain: 0.06, freqEnd: 210 }); break;
      case 'craft':
        this.tone(293.7, 0.1, { type: 'triangle', gain: 0.075 });
        this.tone(440, 0.11, { type: 'triangle', gain: 0.075, delay: 0.07 });
        this.tone(587.3, 0.14, { type: 'triangle', gain: 0.08, delay: 0.14 });
        this.tone(880, 0.26, { type: 'sine', gain: 0.07, delay: 0.21 });
        this.noiseBurst(0.2, { gain: 0.055, freq: 2100, q: 1.6, delay: 0.18 }); break;
      case 'recipe':
        this.tone(500, 0.05, { type: 'triangle', gain: 0.07 });
        this.tone(700, 0.07, { type: 'triangle', gain: 0.06, delay: 0.05 }); break;
      case 'delivery':
        this.tone(659, 0.18, { type: 'sine', gain: 0.11 });
        this.tone(988, 0.26, { type: 'sine', gain: 0.085, delay: 0.09 });
        this.noiseBurst(0.25, { gain: 0.05, freq: 2600, q: 2 }); break;
      case 'demolish':
        this.noiseBurst(0.3, { gain: 0.2, freq: 420, q: 0.5 });
        this.tone(170, 0.28, { type: 'sawtooth', gain: 0.11, freqEnd: 52 }); break;
      case 'refund':
        this.tone(880, 0.08, { type: 'triangle', gain: 0.07 });
        this.tone(1175, 0.12, { type: 'triangle', gain: 0.06, delay: 0.06 }); break;
      case 'jump':
        this.tone(290, 0.13, { type: 'sine', gain: 0.1, freqEnd: 560 });
        this.noiseBurst(0.12, { gain: 0.045, freq: 1800, q: 1 }); break;
      case 'land':
        this.tone(90, 0.1, { type: 'sine', gain: 0.16, freqEnd: 55 });
        this.noiseBurst(0.08, { gain: 0.06, freq: 500 }); break;
      case 'objective': {
        const seq = [523.25, 659.25, 783.99, 1046.5];
        seq.forEach((f, i) => this.tone(f, 0.3, { type: 'triangle', gain: 0.09, delay: i * 0.09 }));
        this.tone(261.6, 0.55, { type: 'sine', gain: 0.07, delay: 0.27 }); break;
      }
      case 'victory': {
        const seq = [392, 523.25, 659.25, 783.99, 1046.5, 1318.5];
        seq.forEach((f, i) => {
          this.tone(f, 0.5, { type: 'triangle', gain: 0.1, delay: i * 0.12 });
          this.tone(f / 2, 0.55, { type: 'sine', gain: 0.07, delay: i * 0.12 });
        });
        this.noiseBurst(1.2, { gain: 0.06, freq: 1200, q: 0.4, delay: 0.1 });
        this.tone(130.8, 1.6, { type: 'sine', gain: 0.12, delay: 0.5 }); break;
      }
      default: break;
    }
  }
}
