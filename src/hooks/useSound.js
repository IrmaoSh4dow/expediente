import { useCallback, useRef } from 'react';

export function useSound(enabled) {
  const ctxRef = useRef(null);
  const enabledRef = useRef(enabled);
  enabledRef.current = enabled;

  const play = useCallback((kind) => {
    if (!enabledRef.current) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    try {
      if (!ctxRef.current) ctxRef.current = new AudioCtx();
      const ctx = ctxRef.current;
      if (ctx.state === 'suspended') ctx.resume();
      const now = ctx.currentTime;
      const tone = (freq, delay, duration, type, volume) => {
        const oscillator = ctx.createOscillator();
        const gain = ctx.createGain();
        oscillator.type = type;
        oscillator.frequency.setValueAtTime(freq, now + delay);
        gain.gain.setValueAtTime(0.0001, now + delay);
        gain.gain.exponentialRampToValueAtTime(volume, now + delay + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + delay + duration);
        oscillator.connect(gain);
        gain.connect(ctx.destination);
        oscillator.start(now + delay);
        oscillator.stop(now + delay + duration + 0.03);
      };
      const kits = {
        click: () => tone(540, 0, 0.07, 'triangle', 0.03),
        paper: () => tone(196, 0, 0.14, 'sine', 0.028),
        clue: () => {
          tone(659, 0, 0.22, 'sine', 0.034);
          tone(880, 0.08, 0.24, 'sine', 0.026);
        },
        open: () => {
          tone(392, 0, 0.36, 'triangle', 0.03);
          tone(523, 0.12, 0.42, 'sine', 0.024);
        },
        connect: () => {
          tone(494, 0, 0.16, 'sine', 0.03);
          tone(740, 0.07, 0.22, 'sine', 0.024);
        },
        success: () => {
          tone(523, 0, 0.28, 'triangle', 0.034);
          tone(659, 0.14, 0.32, 'triangle', 0.03);
          tone(784, 0.28, 0.42, 'sine', 0.026);
        },
        fail: () => {
          tone(311, 0, 0.3, 'sine', 0.03);
          tone(233, 0.16, 0.42, 'sine', 0.024);
        },
        error: () => tone(146, 0, 0.12, 'triangle', 0.028),
      };
      (kits[kind] || kits.click)();
    } catch {
      /* El navegador puede bloquear el audio hasta el primer gesto. */
    }
  }, []);

  return { play };
}
