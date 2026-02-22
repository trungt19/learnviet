import { vocabularyPacks } from "@/data/packs";
import ClientPage from "./_client";

export function generateStaticParams() {
  return vocabularyPacks.map((p) => ({ packId: p.id }));
}

export default function Page() {
  return <ClientPage />;
}
