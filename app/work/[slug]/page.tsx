import { notFound } from "next/navigation";
import { ThemeToggle } from "../../ThemeToggle";
import { getProject, projects } from "../../projects";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
const sitePath = (path: string) => `${basePath}${path}`;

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
        <a className="wordmark" href={sitePath("/")}>
          CL<span>.</span>
        </a>
        <div className="caseNavActions">
          <a className="backLink" href={sitePath("/#work")}>← All work</a>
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

      {project.gameplay ? (
        <figure className="caseGameplay shell">
          <video controls playsInline preload="none" poster={sitePath(project.gameplay.poster)} aria-label={`${project.title} gameplay`}>
            <source src={sitePath(project.gameplay.src)} type="video/mp4" />
            Your browser does not support embedded video.
          </video>
          <figcaption>{project.gameplay.caption}</figcaption>
        </figure>
      ) : (
        <div className="caseCover shell">
          <img src={sitePath(project.cover)} alt="" />
        </div>
      )}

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
                      <img src={sitePath(image.src)} alt={image.alt} />
                      <figcaption>{image.alt}</figcaption>
                    </figure>
                  ))}
                </div>
              )}
              {section.clips && (
                <div className="caseClips">
                  {section.clips.map((clip) => (
                    <figure key={clip.src}>
                      <video controls muted playsInline preload="none" poster={sitePath(clip.poster)} aria-label={clip.caption}>
                        <source src={sitePath(clip.src)} type={clip.src.endsWith(".mp4") ? "video/mp4" : "video/webm"} />
                        Your browser does not support embedded video.
                      </video>
                      <figcaption>{clip.caption}</figcaption>
                    </figure>
                  ))}
                </div>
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
          <a href={sitePath("/#work")}>All work →</a>
        </div>
      </footer>
    </main>
  );
}
