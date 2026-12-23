"use client";

import Link from "next/link";
import { Fragment, useState } from "react";
import { ask, weigh, YES, type Reply } from "@/lib/search";
import { site } from "@/lib/site";

const SUGGESTIONS = [
  "Is he strong in React?",
  "Has he worked with AI agents?",
  "Does he know RAG?",
  "Can he work on the backend?",
  "What salary does he expect?",
  "What is his notice period?",
];

export function Ask() {
  const [text, setText] = useState("");
  const [asked, setAsked] = useState(SUGGESTIONS[1]!);
  const [reply, setReply] = useState<Reply>(() => ask(SUGGESTIONS[1]!));

  const run = (question: string) => {
    if (!question.trim()) return;
    setAsked(question.trim());
    setReply(ask(question));
  };

  const best = reply.matches[0];
  return (
    <section className="ask wrap" id="ask" aria-labelledby="ask-title">
      <div className="ask-head">
        <h2 id="ask-title">Ask the page</h2>
        <p>
          A small relative of the assistant I built for IIT Bombay. It searches what I’ve written, shows you how sure it
          is, and sends you to me when it isn’t. No language model, and nothing you type leaves your browser.
        </p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            run(text);
          }}
        >
          <label htmlFor="question">Your question about Raghav</label>
          <div>
            <input
              id="question"
              value={text}
              onChange={(e) => setText(e.target.value)}
              autoComplete="off"
              maxLength={200}
              placeholder="Has he used Go?"
            />
            <button className="button" type="submit">Ask</button>
          </div>
        </form>
        <ul className="chips">
          {SUGGESTIONS.map((s) => (
            <li key={s}>
              <button type="button" onClick={() => { setText(s); run(s); }}>{s}</button>
            </li>
          ))}
        </ul>
      </div>

      <div className="reply">
        <div aria-live="polite">
          <p className="asked" key={asked}>
            {weigh(asked).map(({ word, weight }, i) => (
              <Fragment key={i}>
                {i > 0 && " "}
                <span
                  data-weighs={weight > 0 || undefined}
                  style={{ "--weight": weight, "--i": i } as React.CSSProperties}
                >
                  {word}
                </span>
              </Fragment>
            ))}
          </p>
          {reply.sure === "no" || !best ? (
            <>
              <p className="answer">I don’t have a good answer to that, so I won’t guess. Raghav will know.</p>
              <p><a className="plain" href={`mailto:${site.email}?subject=${encodeURIComponent(asked)}`}>Ask him by email</a></p>
            </>
          ) : (
            <>
              {reply.sure === "maybe" && <p className="unsure">I’m not certain this is what you meant:</p>}
              <p className="answer">{best.entry.a}</p>
              {best.entry.link && <p><Link className="plain" href={best.entry.link.href}>{best.entry.link.label}</Link></p>}
            </>
          )}
        </div>
        {reply.matches.length > 0 && (
          <figure className="scores">
            <figcaption>Rare words weigh more, so they get a thicker underline. Past the dashed line, it’s sure.</figcaption>
            <ol style={{ "--cut": YES } as React.CSSProperties}>
              {reply.matches.map(({ entry, score }) => (
                <li key={entry.id} data-sure={score >= YES || undefined}>
                  <span>{entry.q}</span>
                  <span className="meter" style={{ "--score": score } as React.CSSProperties} />
                  <span className="pct">{Math.round(score * 100)}%</span>
                </li>
              ))}
            </ol>
          </figure>
        )}
      </div>
    </section>
  );
}
