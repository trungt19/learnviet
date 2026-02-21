let currentAudio: HTMLAudioElement | null = null;

// Unlock audio on iOS — must be called from a user gesture (tap/click)
let audioUnlocked = false;
const silentAudio = typeof window !== "undefined" ? new Audio() : null;

export function unlockAudio(): void {
  if (audioUnlocked || !silentAudio) return;
  // Play a silent audio to unlock the audio context on iOS
  silentAudio.src = "data:audio/mp3;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjU4Ljc2LjEwMAAAAAAAAAAAAAAA/+M4wAAAAAAAAAAAAEluZm8AAAAPAAAAAgAAAbAAqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//////////////////////////////////////////////////////////////////8AAAAATGF2YzU4LjEzAAAAAAAAAAAAAAAAJAAAAAAAAAAAAbC0CQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/+M4wAAMaALkOAAAAJhqCSDgAABMdIKJBknAADaWsEgMCxBgBgwSAR04IAYJE0giCAOCgCAMB0HxfF8Xz/KAgCAIf/5cED/+XBA//lwQP/EAQ==";
  silentAudio.play().then(() => {
    audioUnlocked = true;
  }).catch(() => {
    // silent fail is fine
  });
}

/**
 * Play pre-generated MP3 audio for a word by its ID.
 * Falls back to Web Speech API if no MP3 exists.
 */
export async function speakWord(wordId: string, vietnameseText: string): Promise<void> {
  if (typeof window === "undefined") return;

  // Stop any currently playing audio
  cancelSpeech();

  // Try pre-generated MP3 first
  const audioPath = `/audio/${wordId}.mp3`;

  return new Promise((resolve) => {
    const audio = new Audio();
    currentAudio = audio;

    audio.preload = "auto";

    audio.oncanplaythrough = () => {
      audio.play().catch(() => {
        // Autoplay blocked — try TTS fallback
        currentAudio = null;
        speakVietnameseTTS(vietnameseText).then(resolve);
      });
    };

    audio.onended = () => {
      currentAudio = null;
      resolve();
    };

    audio.onerror = () => {
      currentAudio = null;
      // File not found or error — fallback to TTS
      speakVietnameseTTS(vietnameseText).then(resolve);
    };

    // Set src last to trigger loading
    audio.src = audioPath;
  });
}

/**
 * Speak using Web Speech API (for custom packs or as fallback)
 */
export async function speakVietnamese(text: string): Promise<void> {
  return speakVietnameseTTS(text);
}

// --- Web Speech API fallback ---

let voicesLoaded = false;
let voicesPromise: Promise<SpeechSynthesisVoice[]> | null = null;

function loadVoices(): Promise<SpeechSynthesisVoice[]> {
  if (typeof window === "undefined" || !window.speechSynthesis) {
    return Promise.resolve([]);
  }

  if (voicesLoaded) {
    return Promise.resolve(speechSynthesis.getVoices());
  }

  if (voicesPromise) return voicesPromise;

  voicesPromise = new Promise((resolve) => {
    const voices = speechSynthesis.getVoices();
    if (voices.length > 0) {
      voicesLoaded = true;
      resolve(voices);
      return;
    }

    const handler = () => {
      voicesLoaded = true;
      speechSynthesis.removeEventListener("voiceschanged", handler);
      resolve(speechSynthesis.getVoices());
    };

    speechSynthesis.addEventListener("voiceschanged", handler);

    setTimeout(() => {
      voicesLoaded = true;
      resolve(speechSynthesis.getVoices());
    }, 3000);
  });

  return voicesPromise;
}

function findBestVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null {
  // Try vi-VN first
  const viVN = voices.find((v) => v.lang === "vi-VN");
  if (viVN) return viVN;

  // Try any Vietnamese voice
  const namedVoice = voices.find(
    (v) =>
      v.name.toLowerCase().includes("vietnamese") ||
      v.name.toLowerCase().includes("vi-vn")
  );
  if (namedVoice) return namedVoice;

  const anyVi = voices.find((v) => v.lang.startsWith("vi"));
  if (anyVi) return anyVi;

  return null;
}

async function speakVietnameseTTS(text: string): Promise<void> {
  if (typeof window === "undefined" || !window.speechSynthesis) return;

  speechSynthesis.cancel();

  const voices = await loadVoices();
  const voice = findBestVoice(voices);

  return new Promise((resolve) => {
    const utterance = new SpeechSynthesisUtterance(text);

    if (voice) {
      utterance.voice = voice;
      utterance.lang = voice.lang;
    } else {
      utterance.lang = "vi-VN";
    }

    utterance.rate = 0.7;
    utterance.pitch = 1;
    utterance.volume = 1;

    utterance.onend = () => resolve();
    utterance.onerror = () => resolve();

    speechSynthesis.speak(utterance);
  });
}

export function cancelSpeech(): void {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
    currentAudio = null;
  }
  if (typeof window !== "undefined" && window.speechSynthesis) {
    speechSynthesis.cancel();
  }
}
