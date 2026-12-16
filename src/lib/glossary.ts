import { useEffect, useState } from "react";
import { doc, onSnapshot, type DocumentData } from "firebase/firestore";
import { db } from "@/firebase-db";
import { combatTerms } from "@/data/combatTerms";
import { GLOSSARY } from "@/data/site";

export type Pair = { vi: string; en: string };
export type Entry = Pair & { meanings: Pair[] };
export type Book = "combat" | "dictionary";
export type Glossary = Record<Book, Entry[]> & { revision: number; updatedAt?: Date };

const original: Glossary = {
  revision: 0,
  combat: combatTerms,
  dictionary: GLOSSARY.map(item => ({ ...item, meanings: [] })),
};
export const glossaryRef = doc(db, "categories", "glossary");

function validPair(item: Pair) {
  return typeof item?.vi === "string" && typeof item.en === "string";
}

function read(data?: DocumentData): Glossary | null {
  if (!data) return original;
  if (!Number.isInteger(data.revision)) return null;
  for (const key of ["combat", "dictionary"]) {
    const rows = data[key];
    if (!Array.isArray(rows) || !rows.every((row: Entry) =>
      validPair(row) && Array.isArray(row.meanings) && row.meanings.every(validPair)
      && (key !== "combat" || row.meanings.length > 0))) return null;
  }
  return { combat: data.combat, dictionary: data.dictionary, revision: data.revision,
    updatedAt: data.updatedAt?.toDate?.() };
}

export function useGlossary() {
  const [data, setData] = useState(original);
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");
  const [attempt, retry] = useState(0);
  useEffect(() => {
    const fail = () => setState("error");
    const timer = setTimeout(fail, 12000);
    const stop = onSnapshot(glossaryRef, {includeMetadataChanges: true}, snapshot => {
      if (snapshot.metadata.hasPendingWrites || snapshot.metadata.fromCache) return;
      clearTimeout(timer);
      const next = read(snapshot.data());
      if (!next) return fail();
      setData(next);
      setState("ready");
    }, fail);
    return () => { stop(); clearTimeout(timer); };
  }, [attempt]);
  return { data, state, reload() { setState("loading"); retry(a => a + 1); } };
}
