import { useAppStore } from "@/lib/store";

let audioContext: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!audioContext) {
    audioContext = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
  }
  return audioContext;
}

function isSoundEnabled(): boolean {
  try {
    return useAppStore.getState().soundEnabled;
  } catch {
    return true;
  }
}

function playTone(frequency: number, duration: number, type: OscillatorType = "sine", volume: number = 0.3): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const oscillator = ctx.createOscillator();
  const gainNode = ctx.createGain();

  oscillator.connect(gainNode);
  gainNode.connect(ctx.destination);

  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, ctx.currentTime);

  gainNode.gain.setValueAtTime(volume, ctx.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);

  oscillator.start(ctx.currentTime);
  oscillator.stop(ctx.currentTime + duration);
}

export function playCorrectChime(): void {
  if (!isSoundEnabled()) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  playTone(523.25, 0.15, "sine", 0.3);
  setTimeout(() => playTone(659.25, 0.3, "sine", 0.3), 100);
}

export function playIncorrectBuzz(): void {
  if (!isSoundEnabled()) return;
  playTone(200, 0.3, "square", 0.15);
}
