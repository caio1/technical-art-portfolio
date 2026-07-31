const projects = [
  {
    title: "Secret Puzzle Society",
    type: "Technical Art · Mobile Game",
    image: "/projects/secret-puzzle-society.jpg",
    href: "https://www.behance.net/gallery/230274063/Secret-Puzzle-Society",
    description:
      "Technical art and production work supporting a polished puzzle-game experience.",
  },
  {
    title: "Time Blast",
    type: "Technical Art · Mobile Game",
    image: "/projects/time-blast.png",
    href: "https://www.behance.net/gallery/217875601/Time-Blast",
    description:
      "Production-focused technical art work for a vibrant, content-rich mobile title.",
  },
  {
    title: "PK XD — Performance Improvements",
    type: "Optimization · Unity",
    image: "/projects/pkxd-performance.jpg",
    href: "https://www.behance.net/gallery/184890911/PKXD-Performance-Improvements",
    description:
      "Profiling and art-pipeline improvements designed to preserve visual quality while improving runtime performance.",
  },
  {
    title: "Decor Dream",
    type: "Technical Art · Pipeline",
    image: "/projects/decor-dream.jpg",
    href: "https://www.behance.net/gallery/184898185/Decor-Dream",
    description:
      "Technical art support, content implementation, and workflow development for a stylized game.",
  },
  {
    title: "PK XD Asset Validator",
    type: "Unity Tooling · Automation",
    image: "/projects/pkxd-validator.gif",
    href: "https://www.behance.net/gallery/184897703/PKXD-Asset-Validator",
    description:
      "A Unity validation tool that catches asset issues early and makes handoff between art and development more reliable.",
  },
  {
    title: "Substance Painter Custom Shader",
    type: "Shader · Look Development",
    image: "/projects/pkxd-shader.png",
    href: "https://www.behance.net/gallery/183373313/PKXD-Substance-3D-Painter-Custom-Shader",
    description:
      "A custom authoring shader that brought the game’s final look closer to the texture-painting workflow.",
  },
  {
    title: "PK XD — Christmas Event",
    type: "Environment · Live Operations",
    image: "/projects/pkxd-christmas.png",
    href: "https://www.behance.net/gallery/183320231/PKXD-Christmas-Event-2021",
    description:
      "Technical art and content production for a large seasonal live event.",
  },
];

export default function Home() {
  return (
    <main>
      <nav className="nav shell" aria-label="Primary navigation">
        <a className="wordmark" href="#top" aria-label="Caio Lopes home">
          CL<span>.</span>
        </a>
        <div className="navlinks">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="https://www.linkedin.com/in/demario/" target="_blank" rel="noreferrer">
            LinkedIn ↗
          </a>
        </div>
      </nav>

      <header id="top" className="hero shell">
        <p className="eyebrow">Senior Technical Artist · São Paulo, Brazil</p>
        <h1>
          I build the tools behind
          <br />
          <span>better game art.</span>
        </h1>
        <div className="heroBottom">
          <p>
            I connect art, engineering, and production—using Unity tooling,
            automation, and AI-assisted workflows to help teams move faster
            without losing the craft.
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
            <h2>AI as a practical production tool.</h2>
          </div>
          <div className="aiCopy">
            <p>
              At Wildlife Studios, I use Claude Code and Cursor to create Unity
              tools and production workflows, including an internal web-based
              asset catalog for <em>Midas Merge</em>.
            </p>
            <p>
              I also build reusable AI skills that guide asset implementation
              in Unity and use Krea to explore faster, more iterative approaches
              to asset creation.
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
              href={project.href}
              target="_blank"
              rel="noreferrer"
              key={project.title}
            >
              <div className="imageWrap">
                {/* Using original portfolio covers with links back to their full Behance case studies. */}
                <img src={project.image} alt="" />
                <span className="view">View case study ↗</span>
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
            Technical art is where creative ambition meets a production-ready
            system.
          </h2>
          <div>
            <p>
              I’m a Senior Technical Artist at Wildlife Studios with experience
              across mobile games, live content, optimization, shaders, asset
              pipelines, and artist-facing tools.
            </p>
            <p>
              My best work removes friction: making complex workflows clearer,
              catching problems earlier, and giving artists more room to focus
              on what matters.
            </p>
            <div className="contactLinks">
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
