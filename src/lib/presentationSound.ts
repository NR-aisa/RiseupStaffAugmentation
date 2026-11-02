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

/** Synthesize an authentic acoustic rocket thruster + flight whoosh sound */
const playRocketFlightSound = () => {
  const ctx = getContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  const duration = 2.4;

  // 1. Noise buffer for rocket engine jet combustion
  const bufferSize = Math.floor(ctx.sampleRate * duration);
  const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const output = noiseBuffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    output[i] = Math.random() * 2 - 1;
  }

  const whiteNoise = ctx.createBufferSource();
  whiteNoise.buffer = noiseBuffer;

  // Bandpass filter to sculpt the jet roar
  const bandpass = ctx.createBiquadFilter();
  bandpass.type = "bandpass";
  bandpass.frequency.setValueAtTime(140, now);
  bandpass.frequency.exponentialRampToValueAtTime(580, now + 0.9);
  bandpass.frequency.exponentialRampToValueAtTime(220, now + duration);
  bandpass.Q.setValueAtTime(1.8, now);

  const noiseGain = ctx.createGain();
  noiseGain.gain.setValueAtTime(0.0001, now);
  noiseGain.gain.exponentialRampToValueAtTime(0.05, now + 0.3);
  noiseGain.gain.exponentialRampToValueAtTime(0.07, now + 0.8);
  noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  whiteNoise.connect(bandpass);
  bandpass.connect(noiseGain);
  noiseGain.connect(ctx.destination);

  whiteNoise.start(now);
  whiteNoise.stop(now + duration);

  // 2. Sub-bass engine rumble
  const subOsc = ctx.createOscillator();
  const subGain = ctx.createGain();
  subOsc.type = "triangle";
  subOsc.frequency.setValueAtTime(75, now);
  subOsc.frequency.exponentialRampToValueAtTime(130, now + 0.7);
  subOsc.frequency.exponentialRampToValueAtTime(60, now + duration);

  subGain.gain.setValueAtTime(0.0001, now);
  subGain.gain.exponentialRampToValueAtTime(0.045, now + 0.2);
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
      tone(260, 0.17, 0.035);
      tone(390, 0.2, 0.025, 0.045);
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
