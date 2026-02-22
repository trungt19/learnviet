"use client";

import { useState } from "react";
import { useAppStore } from "@/lib/store";
import { VocabPack, VocabWord } from "@/types";
import { motion } from "framer-motion";
import Link from "next/link";

const colorSwatches = [
  "#C62828",
  "#F9A825",
  "#2E7D32",
  "#F48FB1",
  "#0288D1",
  "#FF7043",
  "#AB47BC",
  "#00897B",
];

const emojiOptions = [
  "📚",
  "🌟",
  "🎯",
  "💡",
  "🌺",
  "🎨",
  "🏝️",
  "🍜",
  "🎵",
  "✨",
  "🦋",
  "🌸",
];

interface WordRow {
  english: string;
  vietnamese: string;
  pronunciation: string;
}

export default function CustomPacksPage() {
  const { customPacks, addCustomPack, deleteCustomPack, updateCustomPack } =
    useAppStore();

  const [isCreating, setIsCreating] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const [name, setName] = useState("");
  const [emoji, setEmoji] = useState("📚");
  const [color, setColor] = useState(colorSwatches[0]);
  const [words, setWords] = useState<WordRow[]>([
    { english: "", vietnamese: "", pronunciation: "" },
    { english: "", vietnamese: "", pronunciation: "" },
  ]);

  const resetForm = () => {
    setName("");
    setEmoji("📚");
    setColor(colorSwatches[0]);
    setWords([
      { english: "", vietnamese: "", pronunciation: "" },
      { english: "", vietnamese: "", pronunciation: "" },
    ]);
    setIsCreating(false);
    setEditingId(null);
  };

  const startEdit = (pack: VocabPack) => {
    setEditingId(pack.id);
    setName(pack.name);
    setEmoji(pack.emoji);
    setColor(pack.color);
    setWords(
      pack.words.map((w) => ({
        english: w.english,
        vietnamese: w.vietnamese,
        pronunciation: w.pronunciation || "",
      }))
    );
    setIsCreating(true);
  };

  const handleSave = () => {
    const validWords = words.filter((w) => w.english.trim() && w.vietnamese.trim());
    if (!name.trim() || validWords.length < 2) return;

    const packWords: VocabWord[] = validWords.map((w, i) => ({
      id: editingId ? `${editingId}-w${i}` : `custom-${Date.now()}-w${i}`,
      english: w.english.trim(),
      vietnamese: w.vietnamese.trim(),
      emoji: emoji,
      pronunciation: w.pronunciation.trim() || undefined,
    }));

    if (editingId) {
      updateCustomPack(editingId, {
        name: name.trim(),
        emoji,
        color,
        words: packWords,
      });
    } else {
      const newPack: VocabPack = {
        id: `custom-${Date.now()}`,
        name: name.trim(),
        emoji,
        color,
        category: "custom",
        words: packWords,
      };
      addCustomPack(newPack);
    }

    resetForm();
  };

  const addWordRow = () => {
    if (words.length >= 30) return;
    setWords([...words, { english: "", vietnamese: "", pronunciation: "" }]);
  };

  const removeWordRow = (index: number) => {
    if (words.length <= 2) return;
    setWords(words.filter((_, i) => i !== index));
  };

  const updateWord = (
    index: number,
    field: keyof WordRow,
    value: string
  ) => {
    const updated = [...words];
    updated[index] = { ...updated[index], [field]: value };
    setWords(updated);
  };

  const validWords = words.filter((w) => w.english.trim() && w.vietnamese.trim());
  const canSave = name.trim() && validWords.length >= 2;

  return (
    <div className="py-6">
      <div className="flex items-center justify-between mb-6">
        <Link
          href="/dashboard"
          className="text-gray-400 hover:text-gray-600 text-sm"
        >
          ← Dashboard
        </Link>
        <h1 className="font-heading font-bold text-lg">My Packs</h1>
        <div className="w-16" />
      </div>

      {customPacks.length === 0 && !isCreating && (
        <div className="text-center py-12">
          <span className="text-4xl block mb-3">✨</span>
          <p className="text-gray-500 text-sm mb-4">
            Create your own vocabulary packs with words you want to learn!
          </p>
        </div>
      )}

      {!isCreating && (
        <>
          <div className="space-y-3 mb-6">
            {customPacks.map((pack: VocabPack) => (
              <div
                key={pack.id}
                className="bg-white rounded-xl p-4 shadow-sm border border-gold-100 flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{pack.emoji}</span>
                  <div>
                    <div className="font-heading font-bold text-sm">
                      {pack.name}
                    </div>
                    <div className="text-xs text-gray-500">
                      {pack.words.length} words
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => startEdit(pack)}
                    className="px-3 py-1.5 rounded-lg bg-gold-50 hover:bg-gold-100 text-gold-700 text-xs font-medium transition-colors"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => setDeleteConfirmId(pack.id)}
                    className="px-3 py-1.5 rounded-lg bg-aodai-50 hover:bg-aodai-100 text-aodai-600 text-xs font-medium transition-colors"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={() => setIsCreating(true)}
            className="w-full py-3 rounded-xl bg-jade-500 hover:bg-jade-600 text-white font-heading font-bold transition-colors"
          >
            + Create New Pack
          </button>
        </>
      )}

      {isCreating && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <h2 className="font-heading font-bold text-lg">
            {editingId ? "Edit Pack" : "New Pack"}
          </h2>

          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Pack name"
            className="w-full px-4 py-3 rounded-xl border border-gold-200 focus:border-jade-400 outline-none font-heading"
          />

          <div>
            <span className="text-xs text-gray-500 mb-2 block" id="emoji-label">Emoji</span>
            <div className="flex gap-2 flex-wrap">
              {emojiOptions.map((e) => (
                <button
                  key={e}
                  onClick={() => setEmoji(e)}
                  className={`w-10 h-10 rounded-lg flex items-center justify-center text-xl transition-all ${
                    emoji === e
                      ? "bg-jade-100 ring-2 ring-jade-400"
                      : "bg-gold-50 hover:bg-gold-100"
                  }`}
                >
                  {e}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="text-xs text-gray-500 mb-2 block" id="color-label">Color</span>
            <div className="flex gap-2">
              {colorSwatches.map((c) => (
                <button
                  key={c}
                  onClick={() => setColor(c)}
                  className={`w-8 h-8 rounded-full transition-all ${
                    color === c ? "ring-2 ring-offset-2 ring-jade-400" : ""
                  }`}
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs text-gray-500 mb-2 block">
              Words ({validWords.length}/30)
            </label>
            <div className="space-y-2">
              {words.map((word, i) => (
                <div
                  key={i}
                  className="flex gap-2 items-start bg-gold-50 rounded-xl p-3"
                >
                  <div className="flex-1 space-y-1">
                    <input
                      type="text"
                      value={word.english}
                      onChange={(e) => updateWord(i, "english", e.target.value)}
                      placeholder="English"
                      className="w-full px-3 py-2 rounded-lg border border-gold-200 text-sm outline-none focus:border-jade-400"
                    />
                    <input
                      type="text"
                      value={word.vietnamese}
                      onChange={(e) => updateWord(i, "vietnamese", e.target.value)}
                      placeholder="Vietnamese"
                      className="w-full px-3 py-2 rounded-lg border border-gold-200 text-sm outline-none focus:border-jade-400"
                    />
                    <input
                      type="text"
                      value={word.pronunciation}
                      onChange={(e) =>
                        updateWord(i, "pronunciation", e.target.value)
                      }
                      placeholder="Pronunciation (optional)"
                      className="w-full px-3 py-2 rounded-lg border border-gold-200 text-sm outline-none focus:border-jade-400 text-gray-400"
                    />
                  </div>
                  {words.length > 2 && (
                    <button
                      onClick={() => removeWordRow(i)}
                      className="mt-2 text-aodai-400 hover:text-aodai-600 text-sm"
                    >
                      ✕
                    </button>
                  )}
                </div>
              ))}
            </div>

            {words.length < 30 && (
              <button
                onClick={addWordRow}
                className="mt-2 text-sm text-jade-600 hover:text-jade-700 font-medium"
              >
                + Add word
              </button>
            )}
          </div>

          <div className="flex gap-3 pt-2">
            <button
              onClick={resetForm}
              className="flex-1 py-3 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-600 font-heading font-bold text-sm transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              disabled={!canSave}
              className="flex-1 py-3 rounded-xl bg-jade-500 hover:bg-jade-600 text-white font-heading font-bold text-sm transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {editingId ? "Save Changes" : "Create Pack"}
            </button>
          </div>
        </motion.div>
      )}

      {deleteConfirmId && (
        /* eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions */
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm p-4"
          onClick={() => setDeleteConfirmId(null)}
          onKeyDown={(e) => { if (e.key === "Escape") setDeleteConfirmId(null); }}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-xl"
          >
            <h3 className="font-heading font-bold text-lg mb-2">
              Delete Pack?
            </h3>
            <p className="text-sm text-gray-500 mb-6">
              This will permanently delete this vocabulary pack and cannot be
              undone.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setDeleteConfirmId(null)}
                className="flex-1 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-600 font-medium text-sm transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  deleteCustomPack(deleteConfirmId);
                  setDeleteConfirmId(null);
                }}
                className="flex-1 py-2 rounded-xl bg-aodai-500 hover:bg-aodai-600 text-white font-medium text-sm transition-colors"
              >
                Delete
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
