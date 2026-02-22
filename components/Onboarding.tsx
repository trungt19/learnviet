"use client";

import { useState } from "react";
import { useAppStore } from "@/lib/store";
import { motion, AnimatePresence } from "framer-motion";

const steps = [
  {
    emoji: "🇻🇳",
    title: "Xin chào!",
    subtitle: "Welcome to LearnViet",
    description: "Learn Vietnamese through fun flashcards, quizzes, and speaking practice — with real Vietnamese pronunciation and tone practice.",
  },
  {
    emoji: "📖",
    title: "Learn Your Way",
    subtitle: "5 ways to practice",
    description: "Flashcards, quizzes, speaking practice, matching games, and listening challenges — all designed to help you master Vietnamese tones.",
  },
  {
    emoji: "🏠",
    title: "Cultural Context",
    subtitle: "More than just words",
    description: "Learn phrases you'll actually use — at Bà's house, at a Vietnamese celebration, and around the nhà.",
  },
];

export function Onboarding() {
  const { setUserName, completeOnboarding } = useAppStore();
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");

  const isNameStep = step === steps.length;

  const handleFinish = () => {
    setUserName(name.trim() || "Learner");
    completeOnboarding();
  };

  return (
    <div className="fixed inset-0 z-50 bg-cream flex flex-col items-center justify-center px-6">
      <AnimatePresence mode="wait">
        {!isNameStep ? (
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 80 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -80 }}
            transition={{ duration: 0.3 }}
            className="text-center max-w-sm"
          >
            <span className="text-7xl block mb-6">{steps[step].emoji}</span>
            <h1 className="font-heading text-3xl font-bold text-gray-800 mb-2">
              {steps[step].title}
            </h1>
            <p className="font-heading text-lg text-aodai-600 mb-3">
              {steps[step].subtitle}
            </p>
            <p className="text-gray-500 text-sm leading-relaxed mb-10">
              {steps[step].description}
            </p>

            {/* Dots */}
            <div className="flex gap-2 justify-center mb-8" role="tablist" aria-label="Onboarding steps">
              {steps.map((_, i) => (
                <div
                  key={i}
                  role="tab"
                  aria-selected={i === step}
                  aria-label={`Step ${i + 1} of ${steps.length}`}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    i === step ? "bg-aodai-500" : "bg-gold-200"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={() => setStep(step + 1)}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-aodai-500 to-gold-500 text-white font-heading font-bold text-lg shadow-lg hover:shadow-xl transition-shadow"
            >
              {step === steps.length - 1 ? "Get Started" : "Next"}
            </button>

            {step > 0 && (
              <button
                onClick={() => setStep(step - 1)}
                className="mt-3 text-sm text-gray-400"
              >
                Back
              </button>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="name"
            initial={{ opacity: 0, x: 80 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-center max-w-sm w-full"
          >
            <span className="text-5xl block mb-4">👋</span>
            <h1 className="font-heading text-2xl font-bold text-gray-800 mb-2">
              What should we call you?
            </h1>
            <p className="text-gray-500 text-sm mb-8">
              This helps personalize your experience
            </p>

            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleFinish()}
              placeholder="Your name"
              aria-label="Your name"
              autoFocus
              className="w-full px-5 py-4 rounded-2xl border-2 border-gold-200 focus:border-aodai-400 outline-none font-heading text-lg text-center mb-6"
            />

            <button
              onClick={handleFinish}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-aodai-500 to-gold-500 text-white font-heading font-bold text-lg shadow-lg"
            >
              Start Learning! 🚀
            </button>

            <button
              onClick={handleFinish}
              className="mt-3 text-sm text-gray-400"
            >
              Skip
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
