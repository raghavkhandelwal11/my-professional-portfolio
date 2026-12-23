export type SkillGroup = { title: string; note?: string; skills: { name: string; used: string[] }[] };

/** `used` holds project slugs. A skill with no project does not belong in the first four groups. */
export const skillGroups: SkillGroup[] = [
  {
    title: "Interfaces",
    skills: [
      { name: "React", used: ["virtual-labs", "k-swap", "tharnet", "tchess"] },
      { name: "Next.js", used: ["siliconia", "phc-health-command", "gynaecam", "strikeplus"] },
      { name: "TypeScript", used: ["virtual-labs", "siliconia", "tharnet", "k-swap", "gynaecam"] },
      { name: "Redux Toolkit", used: ["k-swap"] },
      { name: "Tailwind CSS", used: ["tharnet", "k-swap"] },
      { name: "Accessibility (WCAG)", used: ["virtual-labs", "siliconia"] },
      { name: "Offline-first PWAs", used: ["virtual-labs", "gynaecam"] },
      { name: "Web Workers and WebAssembly", used: ["tchess"] },
      { name: "Shadow DOM widgets", used: ["support-assistant"] },
      { name: "English and Hindi UI", used: ["tharnet"] },
    ],
  },
  {
    title: "Servers and data",
    skills: [
      { name: "Go", used: ["siliconia"] },
      { name: "Python", used: ["phc-health-command", "strikeplus"] },
      { name: "FastAPI", used: ["phc-health-command", "strikeplus"] },
      { name: "Node.js and Express", used: ["tharnet"] },
      { name: "PostgreSQL", used: ["siliconia", "tharnet"] },
      { name: "Redis", used: ["siliconia"] },
      { name: "REST and OpenAPI", used: ["siliconia", "virtual-labs"] },
      { name: "WebSockets and SSE", used: ["tharnet", "siliconia", "strikeplus"] },
      { name: "JWT and role-based access", used: ["virtual-labs", "k-swap", "tharnet"] },
      { name: "Data structures and algorithms", used: ["support-assistant"] },
    ],
  },
  {
    title: "AI engineering",
    skills: [
      { name: "Agentic coding", used: ["siliconia", "virtual-labs"] },
      { name: "Context engineering", used: ["siliconia"] },
      { name: "Spec-driven development", used: ["siliconia", "tharnet"] },
      { name: "Retrieval and ranking", used: ["support-assistant"] },
      { name: "Human handoff", used: ["support-assistant"] },
      { name: "Natural language to SQL", used: ["phc-health-command"] },
      { name: "scikit-learn", used: ["strikeplus"] },
    ],
  },
  {
    title: "Shipping it",
    skills: [
      { name: "Playwright", used: ["siliconia"] },
      { name: "Load testing (k6)", used: ["siliconia"] },
      { name: "Security scanning", used: ["siliconia"] },
      { name: "GitHub Actions", used: ["siliconia"] },
      { name: "GitLab CI/CD", used: ["virtual-labs", "gynaecam"] },
      { name: "Docker", used: ["siliconia", "gynaecam", "phc-health-command", "strikeplus"] },
      { name: "Code review and mentoring", used: ["virtual-labs"] },
    ],
  },
];

/** Shown as “Work in progress” on purpose: none of these is in shipped work yet. */
export const learning = ["LLM APIs", "Hugging Face Transformers", "Sentence embeddings", "Vector search", "RAG and evaluation"];
