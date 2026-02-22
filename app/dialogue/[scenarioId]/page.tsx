import { dialogues } from "@/data/dialogues";
import ClientPage from "./_client";

export function generateStaticParams() {
  return dialogues.map((d) => ({ scenarioId: d.id }));
}

export default function Page() {
  return <ClientPage />;
}
