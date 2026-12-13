import { GameType, GradeLevel } from '../types/curriculum';

interface TrackProfile {
  baseBpm: number;
  leadWave: OscillatorType;
  bassWave: OscillatorType;
  // MIDI note numbers (null = rest)
  melody: (number | null)[];
  bass: (number | null)[];
  percussion: ('kick' | 'hat' | null)[];
}

// 16 distinct energetic game music themes
const TRACK_PROFILES: Record<GameType, TrackProfile> = {
  'car-race': {
    baseBpm: 142,
    leadWave: 'sawtooth',
    bassWave: 'triangle',
    melody: [67, null, 71, 74, 79, null, 76, 74, 72, null, 74, 76, 79, 81, 79, null],
    bass: [43, 43, 55, 43, 48, 48, 60, 48, 45, 45, 57, 45, 50, 50, 62, 50],
    percussion: ['kick', 'hat', 'kick', 'hat', 'kick', 'hat', 'kick', 'hat', 'kick', 'hat', 'kick', 'hat', 'kick', 'hat', 'kick', 'hat'],
  },
  'quiz-race': {
    baseBpm: 136,
    leadWave: 'triangle',
    bassWave: 'triangle',
    melody: [64, 67, 71, 76, null, 74, 71, 67, 69, 72, 76, 81, 79, null, 76, null],
    bass: [40, null, 52, null, 45, null, 57, null, 48, null, 60, null, 47, null, 59, null],
    percussion: ['kick', null, 'hat', 'hat', 'kick', null, 'hat', 'hat', 'kick', null, 'hat', 'hat', 'kick', 'hat', 'kick', 'hat'],
  },
  'tug-of-war': {
    baseBpm: 132,
    leadWave: 'square',
    bassWave: 'triangle',
    melody: [60, null, 64, 67, 69, null, 67, 64, 65, null, 69, 72, 71, 69, 67, null],
    bass: [36, 48, 36, 48, 41, 53, 41, 53, 43, 55, 43, 55, 48, 48, 43, null],
    percussion: ['kick', 'hat', 'kick', null, 'kick', 'hat', 'kick', 'hat', 'kick', 'hat', 'kick', null, 'kick', 'kick', 'hat', null],
  },
  'team-battle': {
    baseBpm: 138,
    leadWave: 'triangle',
    bassWave: 'sawtooth',
    melody: [62, 66, 69, null, 74, 73, 69, null, 67, 71, 74, null, 78, 76, 74, null],
    bass: [38, null, 50, 38, 43, null, 55, 43, 45, null, 57, 45, 38, 50, 45, null],
    percussion: ['kick', 'hat', 'kick', 'hat', 'kick', 'hat', 'kick', 'hat', 'kick', 'hat', 'kick', 'hat', 'kick', 'kick', 'hat', 'hat'],
  },
  'snake-quiz': {
    baseBpm: 128,
    leadWave: 'square',
    bassWave: 'triangle',
    melody: [67, 72, 76, 72, 74, 71, 67, null, 69, 72, 76, 79, 77, 74, 72, null],
    bass: [48, null, 48, 55, 43, null, 43, 50, 45, null, 45, 52, 41, null, 43, null],
    percussion: ['kick', 'hat', null, 'hat', 'kick', 'hat', null, 'hat', 'kick', 'hat', null, 'hat', 'kick', 'hat', 'kick', null],
  },
  'balloon-pop': {
    baseBpm: 124,
    leadWave: 'sine',
    bassWave: 'triangle',
    melody: [72, 76, 79, null, 81, 79, 76, null, 74, 77, 81, null, 79, 76, 74, 72],
    bass: [48, null, 55, null, 53, null, 48, null, 50, null, 43, null, 48, null, 43, null],
    percussion: ['kick', null, 'hat', null, 'kick', null, 'hat', null, 'kick', null, 'hat', null, 'kick', 'hat', null, 'hat'],
  },
  'build-house': {
    baseBpm: 118,
    leadWave: 'triangle',
    bassWave: 'sine',
    melody: [60, 64, 67, 72, null, 69, 67, 64, 65, 69, 72, 69, 67, null, 64, null],
    bass: [48, null, 55, null, 45, null, 52, null, 41, null, 48, null, 43, null, 48, null],
    percussion: ['kick', null, 'hat', null, 'kick', null, 'hat', null, 'kick', null, 'hat', null, 'kick', null, 'hat', 'hat'],
  },
  'spin-wheel': {
    baseBpm: 130,
    leadWave: 'triangle',
    bassWave: 'triangle',
    melody: [69, null, 72, 76, 79, null, 76, 72, 74, null, 76, 79, 81, null, 79, 76],
    bass: [45, 57, null, 45, 48, 60, null, 48, 50, 62, null, 50, 43, 55, null, 43],
    percussion: ['kick', 'hat', null, 'hat', 'kick', 'hat', null, 'hat', 'kick', 'hat', null, 'hat', 'kick', 'hat', 'kick', 'hat'],
  },
  'true-false': {
    baseBpm: 126,
    leadWave: 'triangle',
    bassWave: 'sine',
    melody: [65, 69, 72, null, 70, 69, 65, null, 67, 70, 74, null, 72, 70, 69, null],
    bass: [41, null, 48, null, 46, null, 41, null, 43, null, 50, null, 48, null, 41, null],
    percussion: ['kick', null, 'hat', 'hat', 'kick', null, 'hat', null, 'kick', null, 'hat', 'hat', 'kick', 'hat', null, null],
  },
  'robot-maze': {
    baseBpm: 120,
    leadWave: 'square',
    bassWave: 'triangle',
    melody: [64, null, 67, null, 71, 74, 72, null, 69, null, 72, null, 76, 74, 71, null],
    bass: [40, 40, null, 47, 45, 45, null, 52, 48, 48, null, 55, 43, 43, null, 50],
    percussion: ['kick', 'hat', 'hat', 'kick', 'hat', 'hat', 'kick', 'hat', 'kick', 'hat', 'hat', 'kick', 'hat', 'hat', 'kick', null],
  },
  'fraction-pizza': {
    baseBpm: 116,
    leadWave: 'triangle',
    bassWave: 'sine',
    melody: [67, 71, 74, null, 72, 71, 67, null, 69, 72, 76, null, 74, 72, 71, null],
    bass: [43, null, 50, null, 48, null, 43, null, 45, null, 52, null, 50, null, 43, null],
    percussion: ['kick', null, 'hat', null, 'kick', null, 'hat', null, 'kick', null, 'hat', null, 'kick', 'hat', null, null],
  },
  'put-in-order': {
    baseBpm: 114,
    leadWave: 'sine',
    bassWave: 'triangle',
    melody: [60, 62, 64, 67, 69, 67, 64, null, 65, 67, 69, 72, 71, 69, 67, null],
    bass: [48, null, 48, null, 45, null, 45, null, 41, null, 41, null, 43, null, 43, null],
    percussion: ['kick', null, 'hat', null, 'kick', null, 'hat', null, 'kick', null, 'hat', null, 'kick', null, 'hat', null],
  },
  'match-pairs': {
    baseBpm: 112,
    leadWave: 'triangle',
    bassWave: 'sine',
    melody: [67, null, 72, 74, 76, null, 72, null, 69, null, 72, 74, 76, 79, 76, null],
    bass: [48, null, 55, null, 45, null, 52, null, 41, null, 48, null, 43, null, 55, null],
    percussion: ['kick', null, 'hat', null, 'kick', null, 'hat', null, 'kick', null, 'hat', null, 'kick', null, 'hat', null],
  },
  'memory-cards': {
    baseBpm: 108,
    leadWave: 'sine',
    bassWave: 'sine',
    melody: [72, null, 76, null, 79, 76, 74, null, 69, null, 72, null, 76, 74, 72, null],
    bass: [48, null, 55, null, 48, null, 50, null, 45, null, 52, null, 43, null, 48, null],
    percussion: ['kick', null, 'hat', null, 'kick', null, 'hat', null, 'kick', null, 'hat', null, 'kick', null, 'hat', null],
  },
  'drag-sort': {
    baseBpm: 120,
    leadWave: 'triangle',
    bassWave: 'triangle',
    melody: [64, 67, 69, null, 72, 71, 69, 67, 65, 69, 72, null, 71, 69, 67, null],
    bass: [48, null, 52, null, 45, null, 52, null, 41, null, 48, null, 43, null, 50, null],
    percussion: ['kick', null, 'hat', 'hat', 'kick', null, 'hat', null, 'kick', null, 'hat', 'hat', 'kick', null, 'hat', null],
  },
  'word-builder': {
    baseBpm: 116,
    leadWave: 'triangle',
    bassWave: 'sine',
    melody: [62, 67, 71, null, 74, 71, 69, null, 67, 71, 74, null, 76, 74, 71, null],
    bass: [43, null, 50, null, 45, null, 52, null, 48, null, 55, null, 50, null, 43, null],
    percussion: ['kick', null, 'hat', null, 'kick', null, 'hat', null, 'kick', null, 'hat', null, 'kick', 'hat', null, null],
  },
  'stroke-writing': {
    baseBpm: 106,
    leadWave: 'sine',
    bassWave: 'triangle',
    melody: [60, 64, 67, null, 72, 71, 67, null, 65, 69, 72, null, 71, 69, 67, null],
    bass: [48, null, 55, null, 48, null, 52, null, 41, null, 48, null, 43, null, 48, null],
    percussion: ['kick', null, 'hat', null, 'kick', null, 'hat', null, 'kick', null, 'hat', null, 'kick', null, 'hat', null],
  },
  'meteor-blast': {
    baseBpm: 144,
    leadWave: 'sawtooth',
    bassWave: 'square',
    melody: [64, 67, 71, 76, 74, null, 71, 72, 69, 72, 76, 81, 79, 76, 74, null],
    bass: [40, 40, 52, 40, 43, 43, 55, 43, 45, 45, 57, 45, 47, 47, 59, 47],
    percussion: ['kick', 'hat', 'kick', 'hat', 'kick', 'hat', 'kick', 'hat', 'kick', 'hat', 'kick', 'hat', 'kick', 'kick', 'hat', 'hat'],
  },
  'number-bingo': {
    baseBpm: 126,
    leadWave: 'triangle',
    bassWave: 'triangle',
    melody: [67, 71, 74, null, 76, 74, 71, 67, 69, 72, 76, null, 74, 71, 67, null],
    bass: [43, null, 50, null, 48, null, 55, null, 45, null, 52, null, 50, null, 43, null],
    percussion: ['kick', null, 'hat', 'hat', 'kick', null, 'hat', 'hat', 'kick', null, 'hat', 'hat', 'kick', 'hat', 'kick', null],
  },
  'scale-balance': {
    baseBpm: 116,
    leadWave: 'sine',
    bassWave: 'triangle',
    melody: [60, 67, 64, 69, 67, 72, 71, null, 65, 69, 72, 76, 74, 71, 67, null],
    bass: [48, null, 55, null, 45, null, 52, null, 41, null, 48, null, 43, null, 48, null],
    percussion: ['kick', null, 'hat', null, 'kick', null, 'hat', null, 'kick', null, 'hat', null, 'kick', 'hat', null, null],
  },
  'reaction-balance': {
    baseBpm: 120,
    leadWave: 'triangle',
    bassWave: 'triangle',
    melody: [62, 66, 69, null, 74, 71, 69, null, 67, 71, 74, null, 76, 74, 71, null],
    bass: [38, null, 50, null, 43, null, 55, null, 45, null, 57, null, 38, null, 50, null],
    percussion: ['kick', null, 'hat', 'hat', 'kick', null, 'hat', null, 'kick', null, 'hat', 'hat', 'kick', 'hat', null, null],
  },
  'compare-ops': {
    baseBpm: 134,
    leadWave: 'triangle',
    bassWave: 'square',
    melody: [67, 71, 74, 79, null, 76, 74, 71, 69, 72, 76, 79, 76, null, 74, null],
    bass: [43, null, 55, 43, 48, null, 60, 48, 45, null, 57, 45, 50, null, 43, null],
    percussion: ['kick', 'hat', 'kick', null, 'kick', 'hat', 'kick', 'hat', 'kick', 'hat', 'kick', null, 'kick', 'hat', 'kick', null],
  },
  'planet-order': {
    baseBpm: 110,
    leadWave: 'sine',
    bassWave: 'triangle',
    melody: [64, 67, 71, null, 76, 74, 71, null, 69, 72, 76, null, 79, 76, 74, null],
    bass: [40, null, 52, null, 45, null, 57, null, 48, null, 60, null, 47, null, 59, null],
    percussion: ['kick', null, null, 'hat', 'kick', null, null, 'hat', 'kick', null, null, 'hat', 'kick', null, 'hat', null],
  },
};

function midiToFreq(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

class GameMusicPlayer {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private filter: BiquadFilterNode | null = null;
  private timerId: number | null = null;
  private step = 0;
  private active = false;
  private currentType: GameType = 'quiz-race';
  private currentGrade: GradeLevel = 1;
  private speedBoost = 1;

  private ensureContext(): AudioContext | null {
    try {
      if (!this.ctx) {
        const Ctor =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!Ctor) return null;
        this.ctx = new Ctor();
        this.filter = this.ctx.createBiquadFilter();
        this.filter.type = 'lowpass';
        this.filter.frequency.value = 1800;

        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = 0.22;

        this.filter.connect(this.masterGain);
        this.masterGain.connect(this.ctx.destination);
      }
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }
      return this.ctx;
    } catch {
      return null;
    }
  }

  private playNote(
    freq: number,
    durationSec: number,
    wave: OscillatorType,
    volume: number
  ) {
    if (!this.ctx || !this.filter) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = wave;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.014);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    osc.connect(gain);
    gain.connect(this.filter);
    osc.start(now);
    osc.stop(now + durationSec + 0.02);
  }

  private playPercussion(kind: 'kick' | 'hat', volumeScale: number) {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    if (kind === 'kick') {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(125, now);
      osc.frequency.exponentialRampToValueAtTime(42, now + 0.09);
      gain.gain.setValueAtTime(0.18 * volumeScale, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.12);
    } else {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(920, now);
      gain.gain.setValueAtTime(0.045 * volumeScale, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.05);
    }
  }

  private getStepMs(): number {
    const profile = TRACK_PROFILES[this.currentType];
    const gradeTempoFactor =
      this.currentGrade === 0 ? 0.84 : this.currentGrade <= 4 ? 1.0 : 1.11;
    const effectiveBpm = profile.baseBpm * gradeTempoFactor * this.speedBoost;
    // 16th-note / 8th-note groove step
    return Math.round((60000 / effectiveBpm) / 2);
  }

  private tick = () => {
    if (!this.active) return;
    const ctx = this.ensureContext();
    if (!ctx || ctx.state !== 'running') {
      this.scheduleNext();
      return;
    }

    const profile = TRACK_PROFILES[this.currentType];
    const idx = this.step % profile.melody.length;
    this.step++;

    const isPreschool = this.currentGrade === 0;
    const isUpper = this.currentGrade >= 5;

    // Adapt timbre and octave to grade age!
    const leadWave: OscillatorType = isPreschool ? 'sine' : profile.leadWave;
    const leadVol = isPreschool ? 0.13 : isUpper ? 0.14 : 0.16;
    const bassVol = isPreschool ? 0.1 : 0.14;
    const percVol = isPreschool ? 0.55 : isUpper ? 1.0 : 0.8;

    if (this.filter) {
      this.filter.frequency.value = isPreschool ? 1250 : isUpper ? 2400 : 1750;
    }

    const leadMidi = profile.melody[idx];
    if (leadMidi !== null) {
      // Shift preschool slightly higher for xylophone feel; upper grades rich mid-register
      const transposed = isPreschool ? leadMidi + 5 : isUpper ? leadMidi - 2 : leadMidi;
      this.playNote(midiToFreq(transposed), 0.17, leadWave, leadVol);
    }

    const bassMidi = profile.bass[idx];
    if (bassMidi !== null) {
      this.playNote(midiToFreq(bassMidi), 0.21, profile.bassWave, bassVol);
    }

    const perc = profile.percussion[idx];
    if (perc) {
      this.playPercussion(perc, percVol);
    }

    this.scheduleNext();
  };

  private scheduleNext() {
    if (!this.active) return;
    if (this.timerId !== null) {
      window.clearTimeout(this.timerId);
    }
    this.timerId = window.setTimeout(this.tick, this.getStepMs());
  }

  start(type: GameType, grade: GradeLevel) {
    this.currentType = type;
    this.currentGrade = grade;
    if (this.active) return;
    this.active = true;
    this.step = 0;
    this.ensureContext();
    this.tick();
  }

  updateConfig(type: GameType, grade: GradeLevel, boost = 1) {
    this.currentType = type;
    this.currentGrade = grade;
    this.speedBoost = Math.max(0.85, Math.min(1.22, boost));
  }

  stop() {
    this.active = false;
    if (this.timerId !== null) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
  }
}

export const gameMusic = new GameMusicPlayer();
