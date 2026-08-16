import { notFound } from "next/navigation";
import { ThemeToggle } from "../../ThemeToggle";
import { getProject, projects } from "../../projects";

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <main className="caseStudy">
      <nav className="nav shell">
        <a className="wordmark" href="/">
          CL<span>.</span>
        </a>
        <div className="caseNavActions">
          <a className="backLink" href="/#work">← All work</a>
          <ThemeToggle />
        </div>
      </nav>

      <header className="caseHero shell">
        <p className="eyebrow">{project.type}</p>
        <h1>{project.title}</h1>
        <div className="caseIntro">
          <p>{project.intro}</p>
          {project.duration && <span>{project.duration}</span>}
        </div>
      </header>

      <div className="caseCover shell">
        <img src={project.cover} alt="" />
      </div>

      <article className="caseBody shell">
        {project.sections.map((section, index) => (
          <section className="caseSection" key={`${section.heading}-${index}`}>
            <div className="caseNumber">{String(index + 1).padStart(2, "0")}</div>
            <div className="caseContent">
              {section.heading && <h2>{section.heading}</h2>}
              {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {section.bullets && (
                <ul>
                  {section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                </ul>
              )}
              {section.images && (
                <div className={`caseImages ${section.imageLayout || ""}`}>
                  {section.images.map((image) => (
                    <figure key={image.src}>
                      <img src={image.src} alt={image.alt} />
                      <figcaption>{image.alt}</figcaption>
                    </figure>
                  ))}
                </div>
              )}
              {section.clips && (
                <div className="caseClips">
                  {section.clips.map((clip) => (
                    <figure key={clip.src}>
                      <video controls muted playsInline preload="metadata" poster={clip.poster}>
                        <source src={clip.src} type="video/webm" />
                        Your browser does not support embedded WebM video.
                      </video>
                      <figcaption>{clip.caption}</figcaption>
                    </figure>
                  ))}
                </div>
              )}
              {section.placeholder && (
                <aside className="mediaPlaceholder" role="note">
                  <span>Media to add</span>
                  <p>{section.placeholder}</p>
                </aside>
              )}
              {section.video && (
                <figure className="caseVideo">
                  <iframe src={section.video} title={section.caption || section.heading || "Project video"} allowFullScreen />
                  {section.caption && <figcaption>{section.caption}</figcaption>}
                </figure>
              )}
            </div>
          </section>
        ))}
      </article>

      <footer>
        <div className="shell footerInner">
          <p>Caio Lopes</p>
          <p>{project.title}</p>
          <a href="/#work">All work →</a>
        </div>
      </footer>
    </main>
  );
}
