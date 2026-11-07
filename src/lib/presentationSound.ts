import { nodeRevealSoundData } from "./nodeRevealSoundData";
import { slashCutSoundData } from "./slashCutSoundData";

export type PresentationSound =
  | "transition"
  | "click"
  | "reveal"
  | "launch"
  | "rocket"
  | "counterTick"
  | "counterSwell"
  | "marimbaDrop"
  | "hoverNode"
  | "nodeReveal"
  | "slashCut"
  | "whooshFast"
  | "tagPop"
  | "pendulumDrop"
  | "cardSlideSnap"
  | "cardWhooshOut";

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
}

const getContext = () => {
  if (context) {
    if (context.state === "suspended") {
      context.resume().catch(() => undefined);
    }
    return context;
  }
  const AudioContextConstructor = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!AudioContextConstructor) return null;
  context = new AudioContextConstructor();
  if (context.state === "suspended") {
    context.resume().catch(() => undefined);
  }
  return context;
};

// Global automatic unlocker: ensure any interaction wakes the AudioContext
if (typeof window !== "undefined") {
  const unlockAudio = () => {
    const ctx = getContext();
    if (ctx && ctx.state === "suspended") {
      ctx.resume().catch(() => undefined);
    }
  };
  window.addEventListener("pointerdown", unlockAudio, { passive: true });
  window.addEventListener("keydown", unlockAudio, { passive: true });
  window.addEventListener("click", unlockAudio, { passive: true });
  window.addEventListener("touchstart", unlockAudio, { passive: true });
}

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
 * Concept 1: Liquid Marimba / Glass Droplet Ascend
 * Plays a warm, crystalline wooden bar resonance with soft harmonic overtone
 * that smoothly ascends in pentatonic pitch as the counter climbs to $35,000.
 */
const PENTATONIC_SCALE = [
  261.63, 293.66, 329.63, 392.00, 440.00, // C4, D4, E4, G4, A4
  523.25, 587.33, 659.25, 783.99, 880.00, // C5, D5, E5, G5, A5
  1046.50, 1174.66, 1318.51, 1567.98       // C6, D6, E6, G6
];

const playLiquidMarimbaDrop = (progress = 0) => {
  const ctx = getContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  // Pick ascending note based on count progress
  const noteIndex = Math.min(
    PENTATONIC_SCALE.length - 1,
    Math.floor(progress * (PENTATONIC_SCALE.length - 1))
  );
  const fundamental = PENTATONIC_SCALE[noteIndex];

  // 1. Fundamental warm wooden tone (Marimba bar strike)
  const osc1 = ctx.createOscillator();
  const gain1 = ctx.createGain();
  osc1.type = "sine";
  osc1.frequency.setValueAtTime(fundamental, now);
  // Subtle wooden pitch bend at impact
  osc1.frequency.exponentialRampToValueAtTime(fundamental * 0.985, now + 0.08);

  gain1.gain.setValueAtTime(0.0001, now);
  gain1.gain.exponentialRampToValueAtTime(0.045, now + 0.003);
  gain1.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);

  osc1.connect(gain1);
  gain1.connect(ctx.destination);
  osc1.start(now);
  osc1.stop(now + 0.1);

  // 2. Liquid Glass droplet harmonic shimmer (3rd harmonic)
  const osc2 = ctx.createOscillator();
  const gain2 = ctx.createGain();
  osc2.type = "sine";
  osc2.frequency.setValueAtTime(fundamental * 3, now);
  osc2.frequency.exponentialRampToValueAtTime(fundamental * 2.8, now + 0.04);

  gain2.gain.setValueAtTime(0.0001, now);
  gain2.gain.exponentialRampToValueAtTime(0.018, now + 0.002);
  gain2.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);

  osc2.connect(gain2);
  gain2.connect(ctx.destination);
  osc2.start(now);
  osc2.stop(now + 0.05);
};

/**
 * Satisfying acoustic glass droplet / soft crystal ping on hovering mind map nodes.
 */
const playHoverNodeSound = (pitchIndex = 0) => {
  const ctx = getContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  // Harmonious pentatonic frequencies based on node index (C6, D6, E6, G6)
  const freqs = [1046.5, 1174.66, 1318.51, 1567.98];
  const fundamental = freqs[Math.abs(Math.round(pitchIndex)) % freqs.length];

  // 1. Crystal bell fundamental with soft exponential decay
  const osc1 = ctx.createOscillator();
  const gain1 = ctx.createGain();
  osc1.type = "sine";
  osc1.frequency.setValueAtTime(fundamental, now);

  gain1.gain.setValueAtTime(0.0001, now);
  gain1.gain.exponentialRampToValueAtTime(0.016, now + 0.003);
  gain1.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);

  osc1.connect(gain1);
  gain1.connect(ctx.destination);
  osc1.start(now);
  osc1.stop(now + 0.095);

  // 2. High harmonic sparkle (2.5x harmonic)
  const osc2 = ctx.createOscillator();
  const gain2 = ctx.createGain();
  osc2.type = "sine";
  osc2.frequency.setValueAtTime(fundamental * 2.5, now);

  gain2.gain.setValueAtTime(0.0001, now);
  gain2.gain.exponentialRampToValueAtTime(0.008, now + 0.002);
  gain2.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);

  osc2.connect(gain2);
  gain2.connect(ctx.destination);
  osc2.start(now);
  osc2.stop(now + 0.05);
};

let nodeRevealBufferPromise: Promise<AudioBuffer | null> | null = null;

const getNodeRevealBuffer = async (ctx: AudioContext): Promise<AudioBuffer | null> => {
  if (!nodeRevealBufferPromise) {
    nodeRevealBufferPromise = (async () => {
      try {
        const resp = await fetch(nodeRevealSoundData);
        const arrayBuf = await resp.arrayBuffer();
        const decoded = await ctx.decodeAudioData(arrayBuf);
        return decoded;
      } catch (err) {
        console.warn("Failed to decode reference audio sample", err);
        return null;
      }
    })();
  }
  return nodeRevealBufferPromise;
};

/**
 * Authentic high-definition acoustic whoosh/reveal cue based on user reference audio.
 * Plays the crisp sample with subtle musical pitch steps and warm harmonic polish.
 */
const playNodeRevealSound = async (nodeIndex = 0) => {
  const ctx = getContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  try {
    const audioBuf = await getNodeRevealBuffer(ctx);
    if (audioBuf) {
      const source = ctx.createBufferSource();
      source.buffer = audioBuf;

      // Subtle upward musical pitch progression across the 4 nodes
      const pitchRatios = [1.0, 1.0595, 1.1225, 1.1892];
      source.playbackRate.setValueAtTime(pitchRatios[nodeIndex % pitchRatios.length], now);

      // Warm output gain with clean quick envelope to avoid any clipping
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.35, now + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + Math.min(audioBuf.duration, 0.45));

      // Crisp acoustic presence filter
      const presenceFilter = ctx.createBiquadFilter();
      presenceFilter.type = "highshelf";
      presenceFilter.frequency.setValueAtTime(3200, now);
      presenceFilter.gain.setValueAtTime(3.0, now);

      source.connect(presenceFilter);
      presenceFilter.connect(gain);
      gain.connect(ctx.destination);

      source.start(now);
      source.stop(now + 0.48);
      return;
    }
  } catch {
    // Fallback if audio buffer fails to load
  }

  // Fallback tone
  tone(480 + (nodeIndex % 4) * 50, 0.12, 0.08);
};

/**
 * Satisfying soft golden swell chime when the monetary count hits the full $35,000 mark.
 */
const playCounterCompleteSwell = () => {
  const ctx = getContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  // Rich quadruple-harmonic acoustic resolution chord (C maj9: C, E, G, B, D)
  [523.25, 659.25, 783.99, 987.77, 1174.66].forEach((freq, idx) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    const startOffset = now + idx * 0.025;
    osc.frequency.setValueAtTime(freq, startOffset);

    gain.gain.setValueAtTime(0.0001, startOffset);
    gain.gain.exponentialRampToValueAtTime(0.035 / (idx * 0.4 + 1), startOffset + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, startOffset + 0.65);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(startOffset);
    osc.stop(startOffset + 0.7);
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

/**
 * Crisp, subtle "pop / tap" bubble acoustic for independent child tags
 * as they unfold into the mind map clusters.
 */
const playTagPopSound = (tagIndex = 0) => {
  const ctx = getContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  // Gentle ascending bubble frequencies (G5 to E6)
  const freqs = [783.99, 880.0, 987.77, 1046.5, 1174.66, 1318.51];
  const fundamental = freqs[Math.abs(Math.round(tagIndex)) % freqs.length];

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(fundamental, now);
  // Fast downward chirp gives authentic bubble "pup / pop" quality
  osc.frequency.exponentialRampToValueAtTime(fundamental * 0.55, now + 0.035);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.038, now + 0.002);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.048);
};

/**
 * Sharp, visceral sword-slash / whip-cut sound for strikethrough rate cancellation.
 */
let slashAudio: HTMLAudioElement | null = null;
const playSlashCutSound = (index = 0) => {
  if (typeof window === "undefined") return;
  try {
    if (!slashAudio) {
      slashAudio = new Audio(slashCutSoundData);
    }
    const soundClone = slashAudio.cloneNode() as HTMLAudioElement;
    soundClone.volume = 0.85;
    soundClone.currentTime = 0;
    soundClone.play().catch(() => undefined);
  } catch {
    // ignore
  }
};

const playFastWhooshSound = () => {
  const ctx = getContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  const duration = 0.22;
  const bufferSize = Math.floor(ctx.sampleRate * duration);
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  const noise = ctx.createBufferSource();
  noise.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(800, now);
  filter.frequency.exponentialRampToValueAtTime(2800, now + 0.09);
  filter.frequency.exponentialRampToValueAtTime(600, now + duration);
  filter.Q.setValueAtTime(3.0, now);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.045, now + 0.08);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  noise.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);

  noise.start(now);
  noise.stop(now + duration);
};

/**
 * Deep mechanical pendulum signboard catch sound:
 * Initial soft metal chain tautness + warm wooden swing woosh.
 */
const playPendulumDropSound = () => {
  const ctx = getContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  // 1. Cable / chain taut snap (metallic high tap)
  const oscTap = ctx.createOscillator();
  const gainTap = ctx.createGain();
  oscTap.type = "triangle";
  oscTap.frequency.setValueAtTime(2400, now);
  oscTap.frequency.exponentialRampToValueAtTime(400, now + 0.04);

  gainTap.gain.setValueAtTime(0.0001, now);
  gainTap.gain.exponentialRampToValueAtTime(0.06, now + 0.002);
  gainTap.gain.exponentialRampToValueAtTime(0.0001, now + 0.06);

  oscTap.connect(gainTap);
  gainTap.connect(ctx.destination);
  oscTap.start(now);
  oscTap.stop(now + 0.07);

  // 2. Heavy wooden/acrylic signboard body swing resonance (warm low thud + whoosh)
  const oscThud = ctx.createOscillator();
  const gainThud = ctx.createGain();
  oscThud.type = "sine";
  oscThud.frequency.setValueAtTime(140, now + 0.01);
  oscThud.frequency.exponentialRampToValueAtTime(65, now + 0.35);

  gainThud.gain.setValueAtTime(0.0001, now + 0.01);
  gainThud.gain.exponentialRampToValueAtTime(0.08, now + 0.04);
  gainThud.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);

  oscThud.connect(gainThud);
  gainThud.connect(ctx.destination);
  oscThud.start(now + 0.01);
  oscThud.stop(now + 0.5);
};

/**
 * Satisfying acoustic card slide-in + magnetic center snap
 * Uses ascending harmonic intervals (C, D, E, G, A, C) for cards 0 to 5.
 */
const playCardSlideSnapSound = (cardIndex = 0) => {
  const ctx = getContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  const freqs = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5]; // Pentatonic progression
  const fundamental = freqs[cardIndex % freqs.length];

  // 1. Friction sweep (card sliding on smooth surface)
  const sweepOsc = ctx.createOscillator();
  const sweepGain = ctx.createGain();
  sweepOsc.type = "sine";
  sweepOsc.frequency.setValueAtTime(fundamental * 0.7, now);
  sweepOsc.frequency.exponentialRampToValueAtTime(fundamental, now + 0.08);

  sweepGain.gain.setValueAtTime(0.0001, now);
  sweepGain.gain.exponentialRampToValueAtTime(0.025, now + 0.02);
  sweepGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);

  sweepOsc.connect(sweepGain);
  sweepGain.connect(ctx.destination);
  sweepOsc.start(now);
  sweepOsc.stop(now + 0.1);

  // 2. Crisp magnetic lock / glass tap on arrival
  const snapOsc = ctx.createOscillator();
  const snapGain = ctx.createGain();
  snapOsc.type = "triangle";
  snapOsc.frequency.setValueAtTime(fundamental * 1.5, now + 0.06);
  snapOsc.frequency.exponentialRampToValueAtTime(fundamental * 0.9, now + 0.14);

  snapGain.gain.setValueAtTime(0.0001, now + 0.06);
  snapGain.gain.exponentialRampToValueAtTime(0.05, now + 0.07);
  snapGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);

  snapOsc.connect(snapGain);
  snapGain.connect(ctx.destination);
  snapOsc.start(now + 0.06);
  snapOsc.stop(now + 0.25);
};

/**
 * Silky airy sweep when card departs to the left
 */
const playCardWhooshOutSound = () => {
  const ctx = getContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(480, now);
  osc.frequency.exponentialRampToValueAtTime(180, now + 0.18);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.035, now + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.2);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.22);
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
    if (kind === "counterTick" || kind === "marimbaDrop") {
      playLiquidMarimbaDrop(param ?? 0);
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
    if (kind === "hoverNode") {
      playHoverNodeSound(param ?? 0);
    }
    if (kind === "nodeReveal") {
      playNodeRevealSound(param ?? 0);
    }
    if (kind === "slashCut") {
      playSlashCutSound(param ?? 0);
    }
    if (kind === "whooshFast") {
      playFastWhooshSound();
    }
    if (kind === "tagPop") {
      playTagPopSound(param ?? 0);
    }
    if (kind === "rocket") {
      playRocketFlightSound();
    }
    if (kind === "pendulumDrop") {
      playPendulumDropSound();
    }
    if (kind === "cardSlideSnap") {
      playCardSlideSnapSound(param ?? 0);
    }
    if (kind === "cardWhooshOut") {
      playCardWhooshOutSound();
    }
  },
};
