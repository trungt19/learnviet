"use client";

import { useState } from "react";
import { VocabWord } from "@/types";
import {
  recognizeSpeech,
  evaluatePronunciation,
} from "@/lib/speechRecognition";
import { AudioButton } from "@/components/AudioButton";
import { motion } from "framer-motion";

type MicState = "idle" | "recording" | "processing" | "result";

interface SpeechPracticeProps {
  word: VocabWord;
  onResult: (success: boolean) => void;
  supportsSpeechRecognition: boolean;
}

const encouragements = {
  good: [
    "Giỏi lắm! Amazing!",
    "Tuyệt vời! Excellent!",
    "Đúng rồi! That's correct!",
    "Rất tốt! Very good!",
  ],
  close: [
    "Almost there! Try again!",
    "Gần đúng! So close!",
    "Good effort! One more time!",
  ],
  miss: [
    "Keep trying! You'll get it!",
    "Listen and try again!",
    "Don't give up — practice makes perfect!",
  ],
};

function randomFrom(arr: string[]) {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function SpeechPractice({
  word,
  onResult,
  supportsSpeechRecognition,
}: SpeechPracticeProps) {
  const [micState, setMicState] = useState<MicState>("idle");
  const [feedback, setFeedback] = useState<{
    match: "good" | "close" | "miss";
    message: string;
    score: number;
  } | null>(null);
  const [micFailed, setMicFailed] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Show self-assessment if speech recognition isn't supported OR if it failed at runtime
  const showSelfAssess = !supportsSpeechRecognition || micFailed;

  const handleRecord = async () => {
    if (showSelfAssess) return;

    setMicState("recording");
    setFeedback(null);
    setError(null);

    try {
      const result = await recognizeSpeech({ lang: "vi-VN", timeout: 6000 });
      setMicState("processing");

      const evaluation = evaluatePronunciation(result.transcript, word.vietnamese);

      setFeedback({
        match: evaluation.match,
        message: randomFrom(encouragements[evaluation.match]),
        score: Math.round(evaluation.score * 100),
      });
      setMicState("result");
    } catch (err) {
      setMicState("idle");
      const errorMessage = err instanceof Error ? err.message : "Unknown error";

      if (errorMessage === "not-allowed" || errorMessage === "NotAllowedError") {
        setError(
          "Microphone access needed. Tap the lock icon in your browser's address bar to allow mic access, then try again."
        );
        setMicFailed(true);
      } else if (errorMessage === "no-speech" || errorMessage === "timeout") {
        setError("No speech detected. Tap the mic, wait for 'Listening...', then speak clearly.");
      } else if (errorMessage === "aborted") {
        setError(null);
      } else if (errorMessage === "network") {
        setError("Network error — speech recognition needs an internet connection. Switching to self-assessment.");
        setMicFailed(true);
      } else {
        console.warn("Speech recognition error:", errorMessage);
        setMicFailed(true);
      }
    }
  };

  const handleSelfAssess = (success: boolean) => {
    onResult(success);
  };

  const handleNext = () => {
    if (feedback) {
      onResult(feedback.match === "good");
    } else {
      onResult(false);
    }
  };

  return (
    <div className="text-center">
      {/* Word display */}
      <div className="mb-6">
        <span className="text-4xl block mb-3">{word.emoji}</span>
        <h3 className="font-heading text-2xl font-bold text-gray-800 mb-1" lang="vi">
          {word.vietnamese}
        </h3>
        {word.pronunciation && (
          <p className="text-sm text-gray-500 italic">{word.pronunciation}</p>
        )}
        {word.tone && (
          <span className="text-xs text-gold-600 font-medium">
            tone: {word.tone}
          </span>
        )}
        <p className="text-sm text-gray-400 mt-1">{word.english}</p>
      </div>

      {/* Listen button — always shown */}
      <div className="flex justify-center mb-6">
        <AudioButton text={word.vietnamese} wordId={word.id} size="lg" />
        <span className="text-xs text-gray-400 self-center ml-3">
          Tap to listen
        </span>
      </div>

      {/* Mic button — only if speech recognition actually works */}
      {!showSelfAssess ? (
        <div className="mb-6">
          <div className="relative inline-block">
            {micState === "recording" && (
              <div className="absolute inset-0 rounded-full bg-aodai-500/30 animate-pulse-ring" />
            )}
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={handleRecord}
              disabled={micState === "recording" || micState === "processing"}
              aria-label={
                micState === "recording"
                  ? "Recording... tap to stop"
                  : micState === "processing"
                    ? "Processing speech"
                    : "Tap to start speaking"
              }
              className={`relative w-20 h-20 rounded-full flex items-center justify-center text-3xl transition-colors z-10 ${
                micState === "recording"
                  ? "bg-aodai-500 text-white"
                  : micState === "processing"
                    ? "bg-gold-300 text-white"
                    : "bg-aodai-100 hover:bg-aodai-200 text-aodai-600"
              }`}
            >
              {micState === "recording"
                ? "⏹️"
                : micState === "processing"
                  ? "⏳"
                  : "🎤"}
            </motion.button>
          </div>

          <p className="text-xs text-gray-400 mt-3">
            {micState === "recording"
              ? "Listening..."
              : micState === "processing"
                ? "Checking..."
                : "Tap mic to speak"}
          </p>
        </div>
      ) : (
        <div className="mb-6">
          <p className="text-sm text-gray-500 mb-4">
            Listen, repeat out loud, then rate yourself:
          </p>
          <div className="flex gap-4 justify-center">
            <button
              onClick={() => handleSelfAssess(true)}
              className="py-3 px-6 rounded-xl bg-jade-100 hover:bg-jade-200 active:bg-jade-300 text-jade-700 font-heading font-bold transition-colors"
            >
              👍 Got it
            </button>
            <button
              onClick={() => handleSelfAssess(false)}
              className="py-3 px-6 rounded-xl bg-aodai-100 hover:bg-aodai-200 active:bg-aodai-300 text-aodai-700 font-heading font-bold transition-colors"
            >
              👎 Again
            </button>
          </div>
        </div>
      )}

      {/* Error message */}
      {error && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-3 rounded-xl bg-gold-100 text-gold-700 text-sm mb-4 max-w-xs mx-auto"
        >
          {error}
        </motion.div>
      )}

      {/* Feedback from mic recognition */}
      {feedback && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          aria-live="polite"
          className={`p-4 rounded-2xl mb-6 max-w-xs mx-auto ${
            feedback.match === "good"
              ? "bg-jade-50 border border-jade-200"
              : feedback.match === "close"
                ? "bg-yellow-50 border border-yellow-200"
                : "bg-aodai-50 border border-aodai-200"
          }`}
        >
          <p
            className={`font-heading font-bold text-lg ${
              feedback.match === "good"
                ? "text-jade-700"
                : feedback.match === "close"
                  ? "text-yellow-700"
                  : "text-aodai-700"
            }`}
          >
            {feedback.message}
          </p>
          <p className="text-sm text-gray-500 mt-1">
            Accuracy: {feedback.score}%
          </p>

          <div className="flex gap-3 mt-4 justify-center">
            <button
              onClick={handleRecord}
              className="py-2 px-4 rounded-lg bg-white hover:bg-gray-50 text-gray-600 text-sm font-medium border transition-colors"
            >
              Try Again 🔄
            </button>
            <button
              onClick={handleNext}
              className="py-2 px-4 rounded-lg bg-jade-500 hover:bg-jade-600 text-white text-sm font-medium transition-colors"
            >
              Next →
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}
