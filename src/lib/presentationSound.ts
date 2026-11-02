export type PresentationSound = "transition" | "click" | "reveal" | "launch" | "rocket";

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
 * Satisfying, tactile, modern mechanical slide transition click:
 * Consists of an ultra-crisp high-frequency attack impulse (1900Hz -> 900Hz)
 * paired with a warm, clean acoustic resonant body pop (520Hz) and subtle micro-snap.
 */
const playSatisfyingTransitionClick = () => {
  const ctx = getContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  // 1. Sharp mechanical transient impulse (high-frequency snap)
  const osc1 = ctx.createOscillator();
  const gain1 = ctx.createGain();
  osc1.type = "triangle";
  osc1.frequency.setValueAtTime(2100, now);
  osc1.frequency.exponentialRampToValueAtTime(850, now + 0.018);

  gain1.gain.setValueAtTime(0.0001, now);
  gain1.gain.exponentialRampToValueAtTime(0.075, now + 0.003);
  gain1.gain.exponentialRampToValueAtTime(0.0001, now + 0.022);

  osc1.connect(gain1);
  gain1.connect(ctx.destination);
  osc1.start(now);
  osc1.stop(now + 0.025);

  // 2. Warm acoustic body resonance pop (clean, satisfying thud)
  const osc2 = ctx.createOscillator();
  const gain2 = ctx.createGain();
  osc2.type = "sine";
  osc2.frequency.setValueAtTime(540, now + 0.002);
  osc2.frequency.exponentialRampToValueAtTime(220, now + 0.048);

  gain2.gain.setValueAtTime(0.0001, now + 0.002);
  gain2.gain.exponentialRampToValueAtTime(0.08, now + 0.008);
  gain2.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);

  osc2.connect(gain2);
  gain2.connect(ctx.destination);
  osc2.start(now + 0.002);
  osc2.stop(now + 0.055);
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
  play(kind: PresentationSound) {
    if (muted || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (kind === "click") tone(420, 0.07, 0.025);
    if (kind === "transition") {
      playSatisfyingTransitionClick();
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
