import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Plate } from "@/components/plate";
import { projectBySlug, projects } from "@/lib/projects";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = projectBySlug((await params).slug);
  return p ? { title: p.name, description: p.line } : {};
}

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const at = projects.findIndex((p) => p.slug === slug);
  const p = projects[at];
  if (!p) notFound();
  const next = projects[(at + 1) % projects.length]!;

  return (
    <article className="case">
      <header className="wrap case-head">
        <p><Link className="plain" href="/#work">All work</Link></p>
        <h1>{p.name}</h1>
        <p className="lead">{p.line}</p>
      </header>

      <figure className="case-plate" data-tone="dark">
        <Plate name={p.plate} text={p.plateText} dark />
      </figure>
      <p className="wrap caption">{p.plateText}</p>

      <div className="wrap case-body">
        <aside>
          <dl>
            <div><dt>Where</dt><dd>{p.where}</dd></div>
            <div><dt>My part</dt><dd>{p.role}</dd></div>
            <div><dt>Status</dt><dd>{p.status}</dd></div>
            <div><dt>Built with</dt><dd>{p.stack.join(", ")}</dd></div>
          </dl>
          {p.links.length > 0 && (
            <ul className="case-links">
              {p.links.map((l, i) => (
                <li key={l.href}><a className={i ? "plain" : "button"} href={l.href} target="_blank" rel="noopener">{l.label}</a></li>
              ))}
            </ul>
          )}
        </aside>
        <div className="prose">
          <h2>The problem</h2>
          <p className="problem">{p.problem}</p>
          <h2>What I did</h2>
          {p.work.map((w) => (
            <section key={w.title}>
              <h3>{w.title}</h3>
              <p>{w.body}</p>
            </section>
          ))}
          <h2>What came of it</h2>
          <ul className="results">{p.result.map((r) => <li key={r}>{r}</li>)}</ul>
          {p.next && (<><h2>What I’d do next</h2><p>{p.next}</p></>)}
        </div>
      </div>

      {p.shots && (
        <div className="wrap shots">
          {p.shots.map((s) => (
            <figure key={s.src} data-small={s.width < 1200 || undefined}>
              <Image src={s.src} alt={s.alt} width={s.width} height={s.height} loading="lazy" />
              <figcaption>{s.alt}</figcaption>
            </figure>
          ))}
        </div>
      )}

      <nav className="next" data-tone="dark" aria-label="Next project">
        <Link href={`/work/${next.slug}/`}>
          <span className="wrap">
            <span>Next project</span>
            <strong>{next.name}</strong>
            <span>{next.line}</span>
          </span>
        </Link>
      </nav>
    </article>
  );
}
