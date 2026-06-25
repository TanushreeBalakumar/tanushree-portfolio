import Image from "next/image";
import { projects } from "../data/projects";

const imageMap: Record<string, string> = {
  "Food Forward": "/projects/food-forward.png",
  "Crystals Chocolate Website": "/projects/crystals.png",
  "QuickNotes": "/projects/quicknotes.png",
  "Evidentia": "/projects/evidentia.png",
};

export default function Projects() {
  return (
    <section id="projects" className="section">
      <h2 className="section-title">
        Featured Projects
      </h2>

      <div className="premium-project-grid">
        {projects.map((project) => (
          <div
            key={project.title}
            className="premium-project-card"
          >
            <div className="project-image-wrapper">
              <Image
                src={imageMap[project.title]}
                alt={project.title}
                width={1200}
                height={700}
                className="project-image"
              />
            </div>

            <div className="project-body">
              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <div className="tags">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="tag"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <p className="outcome">
                {project.outcome}
              </p>

              <div className="project-links">
                <a href={project.github}>
                  GitHub
                </a>

                <a href={project.live}>
                  Live Demo
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}