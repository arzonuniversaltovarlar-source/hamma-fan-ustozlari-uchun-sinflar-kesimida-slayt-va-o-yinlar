let audioCtx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  try {
    if (!audioCtx) {
      const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (Ctor) {
        audioCtx = new Ctor();
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      void audioCtx.resume();
    }
    return audioCtx;
  } catch {
    return null;
  }
}

function tone(
  freq: number,
  duration: number,
  type: OscillatorType = 'sine',
  gainVal = 0.14,
  delay = 0
): void {
  const ctx = getCtx();
  if (!ctx) return;
  try {
    const startTime = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);
    gain.gain.setValueAtTime(0.001, startTime);
    gain.gain.exponentialRampToValueAtTime(gainVal, startTime + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  } catch {
    // Ignore audio errors
  }
}

export function playClick(enabled: boolean): void {
  if (!enabled) return;
  tone(520, 0.06, 'triangle', 0.09);
}

export function playPop(enabled: boolean): void {
  if (!enabled) return;
  tone(680, 0.07, 'sine', 0.14);
  tone(920, 0.06, 'sine', 0.1, 0.04);
}

export function playCorrect(enabled: boolean): void {
  if (!enabled) return;
  tone(523.25, 0.12, 'triangle', 0.14, 0);
  tone(659.25, 0.12, 'triangle', 0.14, 0.08);
  tone(783.99, 0.2, 'triangle', 0.16, 0.16);
}

export function playWrong(enabled: boolean): void {
  if (!enabled) return;
  tone(260, 0.14, 'sine', 0.1, 0);
  tone(210, 0.18, 'sine', 0.1, 0.1);
}

export function playStep(enabled: boolean): void {
  if (!enabled) return;
  tone(440, 0.07, 'sine', 0.08);
}

export function playVictory(enabled: boolean): void {
  if (!enabled) return;
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((n, idx) => {
    tone(n, 0.22, 'triangle', 0.15, idx * 0.1);
  });
}
