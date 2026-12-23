import Image from "next/image";
import Link from "next/link";
import { Ask } from "@/components/ask";
import { Bench } from "@/components/bench";
import { CopyEmail } from "@/components/copy-email";
import { Hero } from "@/components/hero";
import { Plate } from "@/components/plate";
import { Skills } from "@/components/skills";
import { Story } from "@/components/story";
import { Teach } from "@/components/teach";
import { projects } from "@/lib/projects";
import { resumes, site } from "@/lib/site";

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  email: `mailto:${site.email}`,
  jobTitle: "Software Engineer",
  worksFor: { "@type": "Organization", name: "Virtual Labs, IIT Bombay" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "VIT Bhopal University" },
  address: { "@type": "PostalAddress", addressLocality: "Bikaner", addressRegion: "Rajasthan", addressCountry: "IN" },
  sameAs: [site.linkedin, site.github],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      <Hero />
      <Story />

      <section className="work wrap" id="work" aria-labelledby="work-title">
        <div className="work-head">
          <h2 id="work-title">Selected work</h2>
          <p>
            Four projects from IIT Bombay, five of my own. Each drawing shows the one idea that made the project hard.
          </p>
        </div>
        <ul className="grid">
          {projects.map((p, i) => (
            <li key={p.slug} data-lead={i === 0 || undefined}>
              <Link href={`/work/${p.slug}/`}>
                <span className="plate" data-dark={i === 0 || undefined}>
                  <Plate name={p.plate} text={p.plateText} dark={i === 0} />
                </span>
                <span className="card-text">
                  <span className="card-title">{p.name}</span>
                  <span className="card-line">{p.line}</span>
                  <span className="card-meta">{p.where}. {p.status}.</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <Bench />
      <Teach />
      <Ask />
      <Skills />

      <section className="contact" id="contact" data-tone="dark" aria-labelledby="contact-title">
        <div className="wrap">
          <h2 id="contact-title">The next line is open.</h2>
          <div className="contact-grid">
            <div>
              <p className="contact-lead">
                If you’re building something that has to work for real people, I’d like to hear about it.
              </p>
              <p className="email"><a href={`mailto:${site.email}`}>{site.email}</a></p>
              <p className="actions">
                <CopyEmail />
                <a className="plain" href={site.linkedin}>LinkedIn</a>
                <a className="plain" href={site.github}>GitHub</a>
              </p>
            </div>
            <div className="papers">
              <h3>Resume</h3>
              <p>Same person, three angles. Take the one that fits the role.</p>
              <ul>
                {resumes.map((r) => (
                  <li key={r.file}><a href={r.file} target="_blank" rel="noopener">{r.label} <span>PDF, one page</span></a></li>
                ))}
              </ul>
            </div>
            <div className="about">
              <Image src="/raghav.webp" alt="Raghav Khandelwal" width={640} height={725} loading="lazy" />
              <dl>
                <div><dt>Based in</dt><dd>Bikaner, Rajasthan. Open to remote or relocating.</dd></div>
                <div><dt>Degree</dt><dd>B.Tech, Electronics and Communication, VIT Bhopal, 2021. CGPA 8.56 / 10.</dd></div>
                <div><dt>Certificates</dt><dd>AI and Machine Learning, E&amp;ICT Academy, IIT Guwahati. Algorithms and Data Structures in Python, Udemy.</dd></div>
              </dl>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
