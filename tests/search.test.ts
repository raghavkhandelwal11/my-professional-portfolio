import assert from "node:assert/strict";
import { test } from "node:test";
import { entries, synonyms } from "../lib/answers.ts";
import { ask, weigh, words } from "../lib/search.ts";

const golden: [string, string][] = [
  ["Who is Raghav?", "who"],
  ["how many years of experience", "experience"],
  ["What does he do at IIT Bombay?", "role"],
  ["Is he good at React?", "frontend"],
  ["Has he used Go?", "backend"],
  ["does he know golang", "backend"],
  ["Does he know RAG?", "llm"],
  ["Any LangChain experience?", "llm"],
  ["Does he know Angular?", "notyet"],
  ["kubernetes", "notyet"],
  ["Has he worked with AI agents?", "agents"],
  ["Tell me about Siliconia", "siliconia"],
  ["How does the chatbot work?", "assistant"],
  ["kidney project", "kswap"],
  ["Is he open to relocation?", "location"],
  ["Can he work remotely?", "location"],
  ["What did he study at college?", "education"],
  ["what is his email", "contact"],
  ["How does he test his code?", "testing"],
  ["how was this site built", "site"],
  ["is he available for hire", "looking"],
  ["has he mentored juniors", "team"],
  ["what databases does he know", "database"],
  ["What is his expected CTC?", "salary"],
  ["salary expectations", "salary"],
  ["how much does he want in LPA", "salary"],
];

for (const [question, id] of golden)
  test(`“${question}” finds ${id}`, () => {
    const reply = ask(question);
    assert.equal(reply.matches[0]?.entry.id, id, JSON.stringify(reply.matches.map((m) => [m.entry.id, m.score.toFixed(2)])));
    assert.notEqual(reply.sure, "no");
  });

for (const question of ["What is his notice period?", "Is he married?", "Best pizza in Mumbai?", "asdf qwerty", "", "???"])
  test(`“${question}” is handed to a person`, () => assert.equal(ask(question).sure, "no"));

test("rare words weigh more, and filler weighs nothing", () => {
  const w = Object.fromEntries(weigh("Does he know quantum React?").map((x) => [x.word, x.weight]));
  assert.equal(w["Does"], 0);
  assert.ok(w["React?"]! > 0 && w["quantum"]! > w["React?"]! && w["quantum"]! <= 1);
});

test("every entry is found by its own question", () => {
  for (const e of entries) assert.equal(ask(e.q).matches[0]?.entry.id, e.id, e.q);
});

test("knowledge base lint: unique ids and questions, reachable keywords", () => {
  assert.equal(new Set(entries.map((e) => e.id)).size, entries.length);
  assert.equal(new Set(entries.map((e) => e.q)).size, entries.length);
  for (const e of entries) for (const k of e.keywords) assert.ok(words(k).length, `${e.id}: “${k}” can never match`);
});

test("synonyms point at a final word, not at another synonym", () => {
  for (const [from, to] of Object.entries(synonyms)) assert.ok(!(to in synonyms), `${from} -> ${to} -> ${synonyms[to]}`);
});
