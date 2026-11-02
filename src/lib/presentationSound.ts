export type PresentationSound = "transition" | "click" | "reveal" | "launch" | "rocket" | "counterTick" | "counterSwell";

const STORAGE_KEY = "riseup-presentation-sound";
const listeners = new Set<(muted: boolean) => void>();
let context: AudioContext | null = null;
let muted = false;

if (typeof window !== "undefined") {
  try {
    muted = window.localStorage.getItem(STORAGE_KEY) === "off";
  } catch {
    muted = false;
  }
  // Browsers block audio until the first user gesture; unlock it then.
  const unlock = () => {
    if (!muted) getContext()?.resume().catch(() => undefined);
  };
  window.addEventListener("pointerdown", unlock, { once: true });
  window.addEventListener("keydown", unlock, { once: true });
}

const getContext = () => {
  if (context) return context;
  const AudioContextConstructor = window.AudioContext;
  if (!AudioContextConstructor) return null;
  context = new AudioContextConstructor();
  return context;
};

const tone = (frequency: number, duration: number, volume: number, delay = 0) => {
  const audioContext = getContext();
  if (!audioContext) return;
  const start = audioContext.currentTime + delay;
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();
  oscillator.type = "sine";
  oscillator.frequency.setValueAtTime(frequency, start);
  oscillator.frequency.exponentialRampToValueAtTime(Math.max(80, frequency * 0.78), start + duration);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.018);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  oscillator.connect(gain);
  gain.connect(audioContext.destination);
  oscillator.start(start);
  oscillator.stop(start + duration + 0.02);
};

/**
 * Satisfying rising monetary tick for dynamic number counting:
 * Ascends musically in pitch as the count progresses (e.g. from 0 towards 35,000).
 */
const playCounterTick = (progress = 0) => {
  const ctx = getContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  // Base frequency ascends smoothly from 500Hz up to 1400Hz as the counter climbs
  const freq = 520 + progress * 880;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(freq, now);
  osc.frequency.exponentialRampToValueAtTime(freq * 0.9, now + 0.02);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.035, now + 0.002);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.025);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.028);
};

/**
 * Satisfying soft golden swell chime when the monetary count hits the full $35,000 mark.
 */
const playCounterCompleteSwell = () => {
  const ctx = getContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  // Rich double-harmonic chime
  [660, 990, 1320].forEach((freq, idx) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now + idx * 0.03);

    gain.gain.setValueAtTime(0.0001, now + idx * 0.03);
    gain.gain.exponentialRampToValueAtTime(0.035 / (idx + 1), now + idx * 0.03 + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.03 + 0.5);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + idx * 0.03);
    osc.stop(now + idx * 0.03 + 0.55);
  });
};

/**
 * Ultra-crisp, tight, high-end mechanical slide click with silky airy whoosh
 */
const playSlideSlidingTransitionSound = () => {
  const ctx = getContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  const slideDuration = 0.22;

  // 1. Ultra-sharp mechanical micro-click (tight, crisp, snappy)
  const oscClick = ctx.createOscillator();
  const gainClick = ctx.createGain();
  oscClick.type = "sine";
  oscClick.frequency.setValueAtTime(3200, now);
  oscClick.frequency.exponentialRampToValueAtTime(1200, now + 0.009);

  gainClick.gain.setValueAtTime(0.0001, now);
  gainClick.gain.exponentialRampToValueAtTime(0.08, now + 0.0015);
  gainClick.gain.exponentialRampToValueAtTime(0.0001, now + 0.012);

  oscClick.connect(gainClick);
  gainClick.connect(ctx.destination);
  oscClick.start(now);
  oscClick.stop(now + 0.015);

  // 2. High-frequency tactile friction snap
  const snapBufferSize = Math.floor(ctx.sampleRate * 0.018);
  const snapBuffer = ctx.createBuffer(1, snapBufferSize, ctx.sampleRate);
  const snapData = snapBuffer.getChannelData(0);
  for (let i = 0; i < snapBufferSize; i++) {
    snapData[i] = (Math.random() * 2 - 1) * Math.exp(-i / (snapBufferSize * 0.25));
  }

  const snapSource = ctx.createBufferSource();
  snapSource.buffer = snapBuffer;

  const snapFilter = ctx.createBiquadFilter();
  snapFilter.type = "highpass";
  snapFilter.frequency.setValueAtTime(2400, now);

  const snapGain = ctx.createGain();
  snapGain.gain.setValueAtTime(0.0001, now);
  snapGain.gain.exponentialRampToValueAtTime(0.06, now + 0.001);
  snapGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.018);

  snapSource.connect(snapFilter);
  snapFilter.connect(snapGain);
  snapGain.connect(ctx.destination);
  snapSource.start(now);
  snapSource.stop(now + 0.02);

  // 3. Silky, airy slide whoosh
  const whooshBufferSize = Math.floor(ctx.sampleRate * slideDuration);
  const whooshBuffer = ctx.createBuffer(1, whooshBufferSize, ctx.sampleRate);
  const whooshData = whooshBuffer.getChannelData(0);
  for (let i = 0; i < whooshBufferSize; i++) {
    whooshData[i] = Math.random() * 2 - 1;
  }

  const whooshSource = ctx.createBufferSource();
  whooshSource.buffer = whooshBuffer;

  const whooshFilter = ctx.createBiquadFilter();
  whooshFilter.type = "bandpass";
  whooshFilter.frequency.setValueAtTime(800, now);
  whooshFilter.frequency.exponentialRampToValueAtTime(2200, now + 0.08);
  whooshFilter.frequency.exponentialRampToValueAtTime(650, now + slideDuration);
  whooshFilter.Q.setValueAtTime(1.8, now);

  const whooshGain = ctx.createGain();
  whooshGain.gain.setValueAtTime(0.0001, now);
  whooshGain.gain.exponentialRampToValueAtTime(0.038, now + 0.05);
  whooshGain.gain.exponentialRampToValueAtTime(0.0001, now + slideDuration);

  whooshSource.connect(whooshFilter);
  whooshFilter.connect(whooshGain);
  whooshGain.connect(ctx.destination);

  whooshSource.start(now);
  whooshSource.stop(now + slideDuration);
};

/** Synthesize an authentic acoustic rocket pre-ignition rumble + blast-off whoosh sound */
const playRocketFlightSound = () => {
  const ctx = getContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  const duration = 3.4;

  const bufferSize = Math.floor(ctx.sampleRate * duration);
  const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const output = noiseBuffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    output[i] = Math.random() * 2 - 1;
  }

  const whiteNoise = ctx.createBufferSource();
  whiteNoise.buffer = noiseBuffer;

  const bandpass = ctx.createBiquadFilter();
  bandpass.type = "bandpass";
  bandpass.frequency.setValueAtTime(110, now);
  bandpass.frequency.linearRampToValueAtTime(140, now + 1.2);
  bandpass.frequency.exponentialRampToValueAtTime(640, now + 2.3);
  bandpass.frequency.exponentialRampToValueAtTime(260, now + duration);
  bandpass.Q.setValueAtTime(1.8, now);

  const noiseGain = ctx.createGain();
  noiseGain.gain.setValueAtTime(0.0001, now);
  noiseGain.gain.exponentialRampToValueAtTime(0.025, now + 0.3);
  noiseGain.gain.linearRampToValueAtTime(0.035, now + 1.2);
  noiseGain.gain.exponentialRampToValueAtTime(0.08, now + 2.1);
  noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  whiteNoise.connect(bandpass);
  bandpass.connect(noiseGain);
  noiseGain.connect(ctx.destination);

  whiteNoise.start(now);
  whiteNoise.stop(now + duration);

  const subOsc = ctx.createOscillator();
  const subGain = ctx.createGain();
  subOsc.type = "triangle";
  subOsc.frequency.setValueAtTime(65, now);
  subOsc.frequency.linearRampToValueAtTime(80, now + 1.2);
  subOsc.frequency.exponentialRampToValueAtTime(140, now + 2.0);
  subOsc.frequency.exponentialRampToValueAtTime(50, now + duration);

  subGain.gain.setValueAtTime(0.0001, now);
  subGain.gain.exponentialRampToValueAtTime(0.035, now + 0.3);
  subGain.gain.linearRampToValueAtTime(0.045, now + 1.2);
  subGain.gain.exponentialRampToValueAtTime(0.07, now + 2.0);
  subGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  subOsc.connect(subGain);
  subGain.connect(ctx.destination);

  subOsc.start(now);
  subOsc.stop(now + duration);
};

export const presentationSound = {
  isMuted: () => muted,
  subscribe(listener: (nextMuted: boolean) => void) {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },
  setMuted(nextMuted: boolean) {
    muted = nextMuted;
    try {
      window.localStorage.setItem(STORAGE_KEY, nextMuted ? "off" : "on");
    } catch {
      // Sound still works for the current session when storage is unavailable.
    }
    if (!nextMuted) {
      const audioContext = getContext();
      audioContext?.resume().catch(() => undefined);
    }
    listeners.forEach((listener) => listener(muted));
  },
  play(kind: PresentationSound, param?: number) {
    if (muted || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (kind === "click") tone(420, 0.07, 0.025);
    if (kind === "transition") {
      playSlideSlidingTransitionSound();
    }
    if (kind === "counterTick") {
      playCounterTick(param ?? 0);
    }
    if (kind === "counterSwell") {
      playCounterCompleteSwell();
    }
    if (kind === "reveal") {
      tone(440, 0.12, 0.03);
      tone(660, 0.18, 0.025, 0.08);
    }
    if (kind === "launch") {
      tone(180, 0.22, 0.04);
      tone(520, 0.3, 0.03, 0.08);
    }
    if (kind === "rocket") {
      playRocketFlightSound();
    }
  },
};
