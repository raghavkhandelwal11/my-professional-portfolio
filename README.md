# Raghav Khandelwal: portfolio

One line, drawn by a pen, tells the story: it starts as noise, locks into a signal, becomes many, survives a lost
network, splits into parallel agents and merges at a gate.

Live: https://raghav-portfolio-101.netlify.app

## Run it

Needs Node.js 22.18 or newer.

```bash
npm install
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run check` | Lint, type-check, tests and a production build |
| `npm test` | Tests for the on-page search and for the content |
| `npm run build` | Static site in `out/` |

## Change the content

| To change | Edit |
| --- | --- |
| Projects and case studies | `lib/projects.ts` |
| The story's text | `beats` in `lib/story.ts` |
| Skills and the projects that prove them | `lib/skills.ts` |
| Answers in “Ask the page” | `lib/answers.ts` |
| Email, links, resumes | `lib/site.ts` and `public/resume/` |

The tests fail if a skill has no project behind it, a link or image is missing, or an answer can't be found by its
own question.

## How it is made

- Next.js and React, exported as static files. No backend, no animation library.
- Every drawing is plain canvas code: `lib/story.ts` for the story, `lib/plates.ts` for the projects.
- `lib/use-canvas.ts` animates only what is on screen. One switch, `<html data-motion>`, stops all movement. It starts
  off for visitors who prefer reduced motion, and the story then becomes a plain list of figures.
- “Now teach it a line” is a real neural network (`lib/net.ts`), written without a library. Its tests check the learning and
  the maths behind it.
- “Ask the page” (`lib/search.ts`) weighs rare words more than common ones and refuses to answer when the match is weak.
