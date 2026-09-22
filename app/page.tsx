import { ThemeToggle } from "./ThemeToggle";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
const sitePath = (path: string) => `${basePath}${path}`;

const projects = [
  {
    title: "Midas Merge & Paradise Paws",
    type: "AI-assisted workflows · Unity tooling",
    image: "/case-studies/wildlife/garden-midas-merge.png",
    href: "/work/wildlife-ai-tools",
    description:
      "AI-assisted production workflows, internal tools, mobile rendering, and asset implementation for two live games.",
  },
  {
    title: "Time Blast",
    type: "Technical Art · Mobile Game",
    image: "/projects/time-blast.png",
    href: "/work/time-blast",
    description:
      "Production-focused technical art work for a vibrant, content-rich mobile title.",
  },
  {
    title: "Secret Puzzle Society",
    type: "Technical Art · Mobile Game",
    image: "/projects/secret-puzzle-society.jpg",
    href: "/work/secret-puzzle-society",
    description:
      "Technical art and production work supporting a polished puzzle-game experience.",
  },
  {
    title: "PK XD — Performance Improvements",
    type: "Optimization · Unity",
    image: "/projects/pkxd-performance.jpg",
    href: "/work/pkxd-performance",
    description:
      "Profiling and art-pipeline improvements designed to preserve visual quality while improving runtime performance.",
  },
  {
    title: "Decor Dream",
    type: "Technical Art · Pipeline",
    image: "/projects/decor-dream.jpg",
    href: "/work/decor-dream",
    description:
      "Technical art support, content implementation, and workflow development for a stylized game.",
  },
  {
    title: "PK XD Asset Validator",
    type: "Unity Tooling · Automation",
    image: "/projects/pkxd-validator.gif",
    href: "/work/pkxd-asset-validator",
    description:
      "A Unity validation tool that catches asset issues early and makes handoff between art and development more reliable.",
  },
  {
    title: "Substance Painter Custom Shader",
    type: "Shader · Look Development",
    image: "/projects/pkxd-shader.png",
    href: "/work/substance-painter-shader",
    description:
      "A custom authoring shader that brought the game’s final look closer to the texture-painting workflow.",
  },
  {
    title: "PK XD — Christmas Event",
    type: "Environment · Live Operations",
    image: "/projects/pkxd-christmas.png",
    href: "/work/pkxd-christmas-event",
    description:
      "Technical art and content production for a large seasonal live event.",
  },
];

export default function Home() {
  return (
    <main className="home">
      <nav className="nav shell" aria-label="Primary navigation">
        <a className="wordmark" href="#top" aria-label="Caio Lopes home">
          CL<span>.</span>
        </a>
        <div className="navlinks">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href={sitePath("/caio-lopes-resume.pdf")} target="_blank" rel="noreferrer">
            Résumé ↗
          </a>
          <a href="https://www.linkedin.com/in/demario/" target="_blank" rel="noreferrer">
            LinkedIn ↗
          </a>
          <ThemeToggle />
        </div>
      </nav>

      <header id="top" className="hero shell">
        <p className="eyebrow">Senior Technical Artist · São Paulo, Brazil</p>
        <h1>
          Technical art for
          <br />
          <span>game production.</span>
        </h1>
        <div className="heroBottom">
          <p>
            I work between art and engineering, mainly on Unity tools,
            production pipelines, shaders, optimization, and asset
            implementation.
          </p>
          <a className="roundLink" href="#work" aria-label="View selected work">
            ↓
          </a>
        </div>
      </header>

      <section className="aiBand">
        <div className="shell aiGrid">
          <div>
            <p className="eyebrow light">Current focus</p>
            <h2>Recent AI-assisted work</h2>
          </div>
          <div className="aiCopy">
            <p>
              At Wildlife Studios, I have been using Claude Code and Cursor to
              create Unity tools and production workflows, including an
              internal web-based asset catalog for <em>Midas Merge</em>.
            </p>
            <p>
              I have also created reusable AI skills to support asset
              implementation in Unity and make project-specific workflows more
              consistent.
            </p>
          </div>
        </div>
      </section>

      <section id="work" className="work shell">
        <div className="sectionHead">
          <div>
            <p className="eyebrow">Selected work</p>
            <h2>Tools, pipelines & shipped worlds</h2>
          </div>
          <p>2019—Now</p>
        </div>

        <div className="projectGrid">
          {projects.map((project, index) => (
            <a
              className={`projectCard ${index === 0 || index === 3 ? "wide" : ""}`}
              href={sitePath(project.href)}
              key={project.title}
            >
              <div className="imageWrap">
                <img src={sitePath(project.image)} alt="" />
                <span className="view">Read case study →</span>
              </div>
              <div className="projectMeta">
                <div>
                  <h3>{project.title}</h3>
                  <p>{project.type}</p>
                </div>
                <p className="projectDescription">{project.description}</p>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section id="about" className="about shell">
        <p className="eyebrow">About</p>
        <div className="aboutGrid">
          <h2>
            I’m interested in the practical side of making game art work in
            production.
          </h2>
          <div>
            <p>
              I’m a Senior Technical Artist at Wildlife Studios. My experience
              includes mobile games, live content, optimization, shaders, asset
              pipelines, and artist-facing tools.
            </p>
            <p>
              I usually work with artists, designers, and engineers to make
              workflows clearer, catch technical problems earlier, and support
              content implementation.
            </p>
            <div className="contactLinks">
              <a href={sitePath("/caio-lopes-resume.pdf")} target="_blank" rel="noreferrer">
                Résumé ↗
              </a>
              <a href="https://www.behance.net/caiolopes20" target="_blank" rel="noreferrer">
                Behance ↗
              </a>
              <a href="https://www.linkedin.com/in/demario/" target="_blank" rel="noreferrer">
                LinkedIn ↗
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer>
        <div className="shell footerInner">
          <p>Caio Lopes</p>
          <p>Senior Technical Artist</p>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </main>
  );
}
