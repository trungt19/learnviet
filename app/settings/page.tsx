"use client";

import { useState } from "react";
import { useAppStore } from "@/lib/store";
import Link from "next/link";

const goalOptions = [30, 50, 100, 150];

export default function SettingsPage() {
  const {
    userName,
    soundEnabled,
    dailyGoalXP,
    isPremium,
    darkMode,
    setUserName,
    toggleSound,
    toggleDarkMode,
    setDailyGoal,
    setPremium,
  } = useAppStore();

  const [nameInput, setNameInput] = useState(userName);
  const [saved, setSaved] = useState(false);

  const handleSaveName = () => {
    setUserName(nameInput.trim() || "Learner");
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="py-6">
      <div className="flex items-center justify-between mb-6">
        <Link href="/dashboard" className="text-gray-400 hover:text-gray-600 text-sm">
          ← Dashboard
        </Link>
        <h1 className="font-heading font-bold text-lg">Settings</h1>
        <div className="w-16" />
      </div>

      <div className="space-y-6">
        <section className="bg-white rounded-2xl p-4 shadow-sm border border-gold-100">
          <label htmlFor="settings-name" className="text-sm font-heading font-bold text-gray-700 block mb-2">
            Your Name
          </label>
          <div className="flex gap-2">
            <input
              id="settings-name"
              type="text"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSaveName()}
              className="flex-1 px-4 py-2 rounded-xl border border-gold-200 focus:border-jade-400 outline-none text-sm"
            />
            <button
              onClick={handleSaveName}
              className="px-4 py-2 rounded-xl bg-jade-500 hover:bg-jade-600 text-white text-sm font-medium transition-colors"
            >
              {saved ? "Saved!" : "Save"}
            </button>
          </div>
        </section>

        <section className="bg-white rounded-2xl p-4 shadow-sm border border-gold-100">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-heading font-bold text-gray-700">
                Sound Effects
              </div>
              <div className="text-xs text-gray-500">
                Chimes and buzzes for correct/incorrect
              </div>
            </div>
            <button
              role="switch"
              aria-checked={soundEnabled}
              aria-label="Sound Effects"
              onClick={toggleSound}
              className={`w-12 h-7 rounded-full transition-colors relative ${
                soundEnabled ? "bg-jade-500" : "bg-gray-300"
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full bg-white shadow-sm absolute top-1 transition-transform ${
                  soundEnabled ? "translate-x-6" : "translate-x-1"
                }`}
              />
            </button>
          </div>
        </section>

        <section className="bg-white rounded-2xl p-4 shadow-sm border border-gold-100">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-heading font-bold text-gray-700">
                Dark Mode
              </div>
              <div className="text-xs text-gray-500">
                Easier on the eyes at night
              </div>
            </div>
            <button
              role="switch"
              aria-checked={darkMode}
              aria-label="Dark Mode"
              onClick={toggleDarkMode}
              className={`w-12 h-7 rounded-full transition-colors relative ${
                darkMode ? "bg-jade-500" : "bg-gray-300"
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full bg-white shadow-sm absolute top-1 transition-transform ${
                  darkMode ? "translate-x-6" : "translate-x-1"
                }`}
              />
            </button>
          </div>
        </section>

        <section className="bg-white rounded-2xl p-4 shadow-sm border border-gold-100">
          <div className="text-sm font-heading font-bold text-gray-700 mb-3">
            Daily XP Goal
          </div>
          <div className="flex gap-2">
            {goalOptions.map((g) => (
              <button
                key={g}
                onClick={() => setDailyGoal(g)}
                className={`flex-1 py-2 rounded-xl text-sm font-bold transition-colors ${
                  dailyGoalXP === g
                    ? "bg-aodai-500 text-white"
                    : "bg-gold-50 text-gray-600 hover:bg-gold-100"
                }`}
              >
                {g}
              </button>
            ))}
          </div>
          <p className="text-xs text-gray-400 mt-2">
            {dailyGoalXP <= 30
              ? "Casual — a few minutes a day"
              : dailyGoalXP <= 50
                ? "Regular — steady daily progress"
                : dailyGoalXP <= 100
                  ? "Serious — dedicated learner"
                  : "Intense — fast-track to fluency"}
          </p>
        </section>

        <section className="bg-white rounded-2xl p-4 shadow-sm border border-gold-100">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-heading font-bold text-gray-700">
                Premium Mode
              </div>
              <div className="text-xs text-gray-500">
                Unlimited lives and no restrictions
              </div>
            </div>
            <button
              role="switch"
              aria-checked={isPremium}
              aria-label="Premium Mode"
              onClick={() => setPremium(!isPremium)}
              className={`w-12 h-7 rounded-full transition-colors relative ${
                isPremium ? "bg-gold-500" : "bg-gray-300"
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full bg-white shadow-sm absolute top-1 transition-transform ${
                  isPremium ? "translate-x-6" : "translate-x-1"
                }`}
              />
            </button>
          </div>
        </section>

        <section className="bg-white rounded-2xl p-4 shadow-sm border border-gold-100">
          <div className="text-sm font-heading font-bold text-gray-700 mb-2">
            About LearnViet
          </div>
          <p className="text-xs text-gray-500 leading-relaxed">
            A free, ad-free Vietnamese learning app built for Vietnamese-Americans
            and anyone who wants to connect with Vietnamese culture through language.
            Features real Vietnamese pronunciation, tone practice, cultural context,
            and spaced repetition for long-term retention.
          </p>
          <p className="text-xs text-gray-400 mt-2">
            Version 2.0 &middot; Made with ❤️
          </p>
          <Link
            href="/privacy"
            className="text-xs text-jade-600 hover:text-jade-700 mt-2 inline-block"
          >
            Privacy Policy →
          </Link>
        </section>
      </div>
    </div>
  );
}
