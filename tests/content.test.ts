import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { entries } from "../lib/answers.ts";
import { projects } from "../lib/projects.ts";
import { resumes } from "../lib/site.ts";
import { skillGroups } from "../lib/skills.ts";

const slugs = new Set(projects.map((p) => p.slug));

test("project slugs are unique", () => assert.equal(slugs.size, projects.length));

test("every skill points at a real project that proves it", () => {
  for (const g of skillGroups)
    for (const s of g.skills) {
      assert.ok(s.used.length, `${s.name} has no project`);
      for (const slug of s.used) assert.ok(slugs.has(slug), `${s.name}: ${slug}`);
    }
});

test("screenshots and resumes exist", () => {
  for (const p of projects) for (const s of p.shots ?? []) assert.ok(existsSync(`public${s.src}`), s.src);
  for (const r of resumes) assert.ok(existsSync(`public${r.file}`), r.file);
});

test("answers link to pages that exist", () => {
  for (const e of entries) {
    const slug = e.link?.href.match(/^\/work\/([^/]+)\/$/)?.[1];
    if (e.link?.href.startsWith("/work/")) assert.ok(slug && slugs.has(slug), e.link.href);
  }
});

test("salary figures stay private", () => {
  assert.doesNotMatch(JSON.stringify(entries.map((e) => e.a)), /₹|\bLPA\b/i);
});

test("retired numbers stay retired, and there are no em dashes", () => {
  const text = JSON.stringify([projects, entries, skillGroups]);
  for (const bad of ["8.2M", "40%", "35%", "8.59", "1.2M", "—"]) assert.ok(!text.includes(bad), bad);
});
