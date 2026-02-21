export function isSpeechRecognitionSupported(): boolean {
  if (typeof window === "undefined") return false;
  return !!(
    (window as unknown as Record<string, unknown>).SpeechRecognition ||
    (window as unknown as Record<string, unknown>).webkitSpeechRecognition
  );
}

function getSpeechRecognitionClass(): (new () => SpeechRecognition) | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as Record<string, new () => SpeechRecognition>;
  return w.SpeechRecognition || w.webkitSpeechRecognition || null;
}

interface RecognizeOptions {
  lang?: string;
  timeout?: number;
}

export function recognizeSpeech(
  options: RecognizeOptions = {}
): Promise<{ transcript: string; confidence: number }> {
  const { timeout = 8000 } = options;

  return new Promise((resolve, reject) => {
    const SpeechRecognitionClass = getSpeechRecognitionClass();
    if (!SpeechRecognitionClass) {
      reject(new Error("Speech recognition not supported"));
      return;
    }

    let recognition: SpeechRecognition;
    try {
      recognition = new SpeechRecognitionClass();
    } catch (e) {
      reject(new Error("Failed to create recognition: " + (e instanceof Error ? e.message : "unknown")));
      return;
    }

    // Vietnamese IS natively supported in Chrome speech recognition!
    recognition.lang = "vi-VN";
    recognition.interimResults = false;
    recognition.maxAlternatives = 3;
    recognition.continuous = false;

    let settled = false;

    const timer = setTimeout(() => {
      if (!settled) {
        settled = true;
        try { recognition.stop(); } catch { /* ignore */ }
        reject(new Error("timeout"));
      }
    }, timeout);

    recognition.onresult = (event: SpeechRecognitionEvent) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);

      // Check all alternatives for best match
      const result = event.results[0];
      let bestTranscript = result[0].transcript;
      let bestConfidence = result[0].confidence;

      for (let i = 1; i < result.length; i++) {
        if (result[i].confidence > bestConfidence) {
          bestTranscript = result[i].transcript;
          bestConfidence = result[i].confidence;
        }
      }

      resolve({
        transcript: bestTranscript,
        confidence: bestConfidence,
      });
    };

    recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      reject(new Error(event.error));
    };

    recognition.onend = () => {
      if (!settled) {
        settled = true;
        clearTimeout(timer);
        reject(new Error("no-speech"));
      }
    };

    try {
      recognition.start();
    } catch (e) {
      settled = true;
      clearTimeout(timer);
      reject(new Error("start-failed: " + (e instanceof Error ? e.message : "unknown")));
    }
  });
}

/**
 * Strict mode for speech comparison — keeps Vietnamese diacritics (tones matter!)
 */
export function normalizeForComparison(text: string): string {
  return text
    .toLowerCase()
    .trim()
    // Do NOT strip diacritics for Vietnamese — tones matter!
    .replace(/[^\p{L}\p{N}\s]/gu, "") // remove punctuation, keep letters+diacritics
    .replace(/\s+/g, " ");
}

/**
 * Lenient mode for quiz input — strips diacritics so users can type without tone marks
 */
export function normalizeForQuiz(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // strip diacritics
    .replace(/[đ]/g, "d")
    .replace(/[Đ]/g, "D")
    .replace(/[^\w\s]/g, "") // remove punctuation
    .replace(/\s+/g, " ");
}

function levenshteinDistance(a: string, b: string): number {
  const matrix: number[][] = [];

  for (let i = 0; i <= b.length; i++) {
    matrix[i] = [i];
  }
  for (let j = 0; j <= a.length; j++) {
    matrix[0][j] = j;
  }

  for (let i = 1; i <= b.length; i++) {
    for (let j = 1; j <= a.length; j++) {
      if (b[i - 1] === a[j - 1]) {
        matrix[i][j] = matrix[i - 1][j - 1];
      } else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j - 1] + 1,
          matrix[i][j - 1] + 1,
          matrix[i - 1][j] + 1
        );
      }
    }
  }

  return matrix[b.length][a.length];
}

export function evaluatePronunciation(
  recognized: string,
  expected: string
): { score: number; match: "good" | "close" | "miss" } {
  const normRecognized = normalizeForComparison(recognized);
  const normExpected = normalizeForComparison(expected);

  if (normRecognized === normExpected) {
    return { score: 1, match: "good" };
  }

  // Also check if recognized contains the expected word (for phrases)
  if (normRecognized.includes(normExpected) || normExpected.includes(normRecognized)) {
    const longer = Math.max(normRecognized.length, normExpected.length);
    const shorter = Math.min(normRecognized.length, normExpected.length);
    const containScore = shorter / longer;
    if (containScore >= 0.7) return { score: containScore, match: "good" };
  }

  const distance = levenshteinDistance(normRecognized, normExpected);
  const maxLen = Math.max(normRecognized.length, normExpected.length);
  const score = maxLen > 0 ? 1 - distance / maxLen : 0;

  if (score >= 0.6) return { score, match: "good" };
  if (score >= 0.4) return { score, match: "close" };
  return { score, match: "miss" };
}
