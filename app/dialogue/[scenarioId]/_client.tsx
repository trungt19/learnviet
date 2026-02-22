"use client";

import { useParams, useRouter } from "next/navigation";
import { getDialogueById } from "@/data/dialogues";
import { DialoguePlayer } from "@/components/DialoguePlayer";
import Link from "next/link";

export default function DialogueScenarioPage() {
  const params = useParams();
  const router = useRouter();
  const scenarioId = params.scenarioId as string;

  const dialogue = getDialogueById(scenarioId);

  if (!dialogue) {
    return (
      <div className="py-20 text-center">
        <p className="text-gray-500">Dialogue not found</p>
        <Link href="/dialogue" className="text-jade-600 mt-4 inline-block">
          Back to Dialogues
        </Link>
      </div>
    );
  }

  return (
    <div className="py-6">
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => router.back()}
          className="text-gray-400 hover:text-gray-600 text-sm"
        >
          ← Back
        </button>
        <h1 className="font-heading font-bold text-lg">
          {dialogue.emoji} {dialogue.title}
        </h1>
        <div className="w-12" />
      </div>

      <DialoguePlayer dialogue={dialogue} />
    </div>
  );
}
