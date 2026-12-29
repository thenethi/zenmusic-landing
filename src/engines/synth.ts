import type { Track } from '../data/tracks';

/**
 * Plays a track by generating it: soft voices into a long room, no audio files.
 * Notes are scheduled slightly ahead of time, because timers are too uneven to
 * keep a beat on their own.
 */

export const LAYERS = ['melody', 'bass', 'drums'] as const;
export type Layer = (typeof LAYERS)[number];

const LOOKAHEAD = 0.2; // seconds of music scheduled in advance
const TICK = 50; // milliseconds between scheduling passes
const STEPS = 16; // steps in a bar
const SILENT = 0.0001; // exponential ramps cannot reach zero

interface Room {
  ctx: AudioContext;
  bus: GainNode;
  meter: AnalyserNode;
  noise: AudioBuffer;
}

interface Playing {
  music: Track['music'];
  out: GainNode;
  layers: Record<Layer, { gain: GainNode; meter: AnalyserNode }>;
  timer: number;
  step: number;
  nextTime: number;
}

let room: Room | null = null;
let playing: Playing | null = null;
const muted: Record<Layer, boolean> = { melody: false, bass: false, drums: false };
const samples = new Uint8Array(256);

const toHz = (midi: number) => 440 * 2 ** ((midi - 69) / 12);

function makeNoise(ctx: AudioContext, seconds: number, shape: (x: number) => number, channels = 1) {
  const buffer = ctx.createBuffer(channels, ctx.sampleRate * seconds, ctx.sampleRate);
  for (let c = 0; c < channels; c++) {
    const data = buffer.getChannelData(c);
    for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * shape(i / data.length);
  }
  return buffer;
}

function makeMeter(ctx: AudioContext) {
  const meter = ctx.createAnalyser();
  meter.fftSize = 512;
  return meter;
}

function openRoom(): Room {
  const ctx = new AudioContext();
  const bus = ctx.createGain();
  const reverb = ctx.createConvolver();
  const wet = ctx.createGain();
  const limiter = ctx.createDynamicsCompressor();
  const meter = makeMeter(ctx);
  reverb.buffer = makeNoise(ctx, 3.2, (x) => (1 - x) ** 3.2, 2);
  wet.gain.value = 0.55;
  bus.connect(limiter);
  bus.connect(reverb).connect(wet).connect(limiter);
  limiter.connect(meter).connect(ctx.destination);
  return { ctx, bus, meter, noise: makeNoise(ctx, 0.25, () => 1) };
}

/** The instruments. Each call schedules one sound. */
function makeInstruments({ ctx, noise }: Room) {
  interface Tone {
    type: OscillatorType;
    hz: number;
    at: number;
    length: number;
    volume: number;
    cutoff: number;
    attack?: number;
  }

  function tone(to: AudioNode, { type, hz, at, length, volume, cutoff, attack = 0.008 }: Tone) {
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.value = hz;
    filter.frequency.setValueAtTime(cutoff, at);
    filter.frequency.exponentialRampToValueAtTime(Math.max(180, cutoff / 3), at + length);
    gain.gain.setValueAtTime(SILENT, at);
    gain.gain.linearRampToValueAtTime(volume, at + attack);
    gain.gain.exponentialRampToValueAtTime(SILENT, at + length);
    osc.connect(filter).connect(gain).connect(to);
    osc.start(at);
    osc.stop(at + length + 0.05);
    return osc;
  }

  function kick(to: AudioNode, at: number, volume: number) {
    const osc = tone(to, { type: 'sine', hz: 110, at, length: 0.32, volume, cutoff: 2000 });
    osc.frequency.exponentialRampToValueAtTime(40, at + 0.14);
  }

  function brush(to: AudioNode, at: number, length: number, volume: number, hz: number) {
    const source = ctx.createBufferSource();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    source.buffer = noise;
    filter.type = 'bandpass';
    filter.frequency.value = hz;
    gain.gain.setValueAtTime(volume, at);
    gain.gain.exponentialRampToValueAtTime(SILENT, at + length);
    source.connect(filter).connect(gain).connect(to);
    source.start(at);
    source.stop(at + length);
  }

  return { tone, kick, brush };
}

type Instruments = ReturnType<typeof makeInstruments>;

const note = (chord: number[], i: number) => chord[i % chord.length] ?? 60;

function playMelody({ tone }: Instruments, to: AudioNode, voice: Track['music']['voice'], chord: number[], i: number, at: number, step: number) {
  if (voice === 'pluck' && [0, 3, 6, 8, 11, 14].includes(i)) {
    const hz = toHz(note(chord, i * 3) + 12);
    tone(to, { type: 'triangle', hz, at, length: 1.1, volume: 0.16, cutoff: 2400 });
    tone(to, { type: 'sine', hz: hz * 2, at, length: 0.4, volume: 0.04, cutoff: 4000 });
  }
  if (voice === 'keys' && (i % 4 === 0 || i === 6)) {
    const hz = toHz(note(chord, Math.floor(i / 2)) + 12);
    tone(to, { type: 'sine', hz, at, length: 2.4, volume: 0.2, cutoff: 5000 });
    tone(to, { type: 'sine', hz: hz * 2, at, length: 1.2, volume: 0.05, cutoff: 5000 });
    tone(to, { type: 'sine', hz: hz * 3, at, length: 0.5, volume: 0.02, cutoff: 6000 });
  }
  if (voice === 'pulse') {
    const onBeat = i % 4 === 0;
    tone(to, { type: 'sawtooth', hz: toHz(note(chord, i)), at, length: 0.26, volume: onBeat ? 0.075 : 0.045, cutoff: onBeat ? 1300 : 700 });
  }
  if (voice === 'pad') {
    if (i === 0) {
      for (const n of chord) {
        // Two slightly detuned copies make the pad wide.
        for (const detune of [-0.05, 0.05]) {
          tone(to, { type: 'sawtooth', hz: toHz(n + 12 + detune), at, length: step * 20, volume: 0.035, cutoff: 800, attack: step * 6 });
        }
      }
    }
    if (i === 8) tone(to, { type: 'sine', hz: toHz(note(chord, 2) + 24), at, length: 2, volume: 0.05, cutoff: 4000 });
  }
}

function playBass({ tone }: Instruments, to: AudioNode, drums: Track['music']['drums'], chord: number[], i: number, at: number, step: number) {
  const root = note(chord, 0);
  if (i === 0) tone(to, { type: 'sine', hz: toHz(root - 12), at, length: step * 14, volume: 0.28, cutoff: 500, attack: 0.03 });
  if (drums === 'full' && (i === 6 || i === 10)) {
    tone(to, { type: 'triangle', hz: toHz(root), at, length: step * 3, volume: 0.2, cutoff: 500, attack: 0.02 });
  }
}

function playDrums({ kick, brush }: Instruments, to: AudioNode, drums: Track['music']['drums'], i: number, at: number) {
  if (drums === 'none') return;
  if (i % 8 === 0) kick(to, at, 0.5);
  if (i % 4 === 2) brush(to, at, 0.05, 0.1, 7000);
  if (drums === 'full') {
    if (i === 6 || i === 11) kick(to, at, 0.4);
    if (i % 8 === 4) brush(to, at, 0.18, 0.3, 1800);
  }
}

function schedule(ctx: AudioContext, instruments: Instruments, p: Playing) {
  const step = 60 / p.music.bpm / 4;
  // After a background tab wakes up, carry on from now instead of racing to catch up.
  if (p.nextTime < ctx.currentTime) p.nextTime = ctx.currentTime + 0.05;
  while (p.nextTime < ctx.currentTime + LOOKAHEAD) {
    const i = p.step % STEPS;
    const chord = p.music.chords[Math.floor(p.step / STEPS) % p.music.chords.length] ?? [60];
    playMelody(instruments, p.layers.melody.gain, p.music.voice, chord, i, p.nextTime, step);
    playBass(instruments, p.layers.bass.gain, p.music.drums, chord, i, p.nextTime, step);
    playDrums(instruments, p.layers.drums.gain, p.music.drums, i, p.nextTime);
    p.step++;
    p.nextTime += step;
  }
}

/** Starts a track from the top. Call it from a click, or the browser will block it. */
export function startTrack(track: Track) {
  stopTrack();
  room ??= openRoom();
  const { ctx, bus } = room;
  void ctx.resume();

  const out = ctx.createGain();
  out.gain.value = 0.8;
  out.connect(bus);

  const makeLayer = (layer: Layer) => {
    const gain = ctx.createGain();
    const meter = makeMeter(ctx);
    gain.gain.value = muted[layer] ? 0 : 1;
    gain.connect(meter).connect(out);
    return { gain, meter };
  };

  const current: Playing = {
    music: track.music,
    out,
    layers: { melody: makeLayer('melody'), bass: makeLayer('bass'), drums: makeLayer('drums') },
    timer: 0,
    step: 0,
    nextTime: ctx.currentTime + 0.08,
  };
  const instruments = makeInstruments(room);
  const pass = () => schedule(ctx, instruments, current);
  pass();
  current.timer = window.setInterval(pass, TICK);
  playing = current;
}

export function stopTrack() {
  if (!playing || !room) return;
  const { out, timer } = playing;
  clearInterval(timer);
  out.gain.setTargetAtTime(0, room.ctx.currentTime, 0.12);
  setTimeout(() => out.disconnect(), 800);
  playing = null;
}

export function muteLayer(layer: Layer, on: boolean) {
  muted[layer] = on;
  if (playing && room) playing.layers[layer].gain.gain.setTargetAtTime(on ? 0 : 1, room.ctx.currentTime, 0.03);
}

/** Loudness right now, from 0 to 1, for the whole track or one layer. */
export function getLevel(layer?: Layer): number {
  if (!playing || !room) return 0;
  const meter = layer ? playing.layers[layer].meter : room.meter;
  meter.getByteTimeDomainData(samples);
  let peak = 0;
  for (const sample of samples) peak = Math.max(peak, Math.abs(sample - 128));
  return Math.min(1, peak / 60);
}

/** Rises fast and falls slowly, so pictures follow the beat without flickering. */
export const smoothLevel = (from: number, to: number) => from + (to - from) * (to > from ? 0.5 : 0.12);
