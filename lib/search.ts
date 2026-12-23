import { entries, synonyms, type Entry } from "./answers.ts";

/**
 * A small version of the idea behind the IIT Bombay support assistant:
 * rare words count more than common ones, and a weak match is never an answer.
 */
const STOP = new Set(
  "a an and any are as at be been by can could did do does for from get has have he her him his how i in is it its me my of on or our raghav raghavs khandelwal she so some tell than that the their them there they this to us use used was we were what when which who whom why will with would you your know about please project projects really ever good much many into".split(" "),
);

export function words(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[’']s\b/g, "")
    .replace(/next\.js/g, "nextjs")
    .replace(/node\.js/g, "nodejs")
    .replace(/[^a-z0-9+#]+/g, " ")
    .split(" ")
    .filter((w) => w && !STOP.has(w))
    .map((w) => synonyms[w] ?? w);
}

type Indexed = { entry: Entry; question: Set<string>; keywords: Set<string> };

const index: Indexed[] = entries.map((entry) => ({
  entry,
  question: new Set(words(entry.q)),
  keywords: new Set(words(entry.keywords.join(" "))),
}));

const df = new Map<string, number>();
for (const { question, keywords } of index)
  for (const w of new Set([...question, ...keywords])) df.set(w, (df.get(w) ?? 0) + 1);

/** Words nobody wrote down get the highest weight, so an unknown topic lowers confidence. */
const idf = (w: string) => Math.log(1 + index.length / (df.get(w) ?? 0.5));

const heaviest = Math.log(1 + index.length / 0.5);

/** Each word as typed, with the weight the search gives it (0 to 1). Ignored words get 0. */
export const weigh = (text: string) =>
  text
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => ({ word, weight: Math.max(0, ...words(word).map(idf)) / heaviest }));

export type Match = { entry: Entry; score: number };
export type Reply = { sure: "yes" | "maybe" | "no"; matches: Match[] };

export const YES = 0.6;
export const MAYBE = 0.34;

export function ask(text: string): Reply {
  const query = [...new Set(words(text))];
  const total = query.reduce((sum, w) => sum + idf(w), 0);
  if (!total) {
    // “Who is Raghav?” is made only of words the index ignores.
    const who = /\bwho\b|raghav|about (him|you)/i.test(text) && index.find((i) => i.entry.id === "who");
    return who ? { sure: "yes", matches: [{ entry: who.entry, score: 1 }] } : { sure: "no", matches: [] };
  }

  const matches = index
    .map(({ entry, question, keywords }) => {
      let hit = 0;
      for (const w of query) hit += question.has(w) ? idf(w) : keywords.has(w) ? idf(w) * 0.85 : 0;
      return { entry, score: hit / total };
    })
    .filter((m) => m.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  const best = matches[0]?.score ?? 0;
  return { sure: best >= YES ? "yes" : best >= MAYBE ? "maybe" : "no", matches };
}
