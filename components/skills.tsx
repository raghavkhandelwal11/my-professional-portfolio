"use client";

import Link from "next/link";
import { useState } from "react";
import { projectBySlug } from "@/lib/projects";
import { learning, skillGroups } from "@/lib/skills";

export function Skills() {
  const [picked, setPicked] = useState(skillGroups[0]!.skills[1]!);
  return (
    <section className="skills wrap" id="skills" aria-labelledby="skills-title">
      <div className="skills-head">
        <h2 id="skills-title">Skills, with receipts</h2>
        <p>If it’s in this list, I’ve shipped or published something with it. Pick a skill to see where.</p>
        <div className="receipt" aria-live="polite">
          <p>{picked.name}</p>
          <ul>
            {picked.used.map((slug) => {
              const p = projectBySlug(slug);
              return p && <li key={slug}><Link href={`/work/${slug}/`}>{p.name}</Link></li>;
            })}
          </ul>
        </div>
      </div>
      <div className="groups">
        {skillGroups.map((g) => (
          <div key={g.title}>
            <h3>{g.title}</h3>
            <ul>
              {g.skills.map((s) => (
                <li key={s.name}>
                  <button type="button" aria-pressed={picked.name === s.name} onClick={() => setPicked(s)}>{s.name}</button>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div className="learning">
          <h3>Learning now, not claiming yet</h3>
          <ul>{learning.map((l) => <li key={l}>{l}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}
