import { projects } from "../data/projects";

export default function Projects() {
  return (
    <section id="projects" className="section">

      <h2>Featured Projects</h2>

      <div className="projects-grid">

        {projects.map((project) => (

          <div
            key={project.title}
            className="project-card"
          >

            <div className="project-image">
              Project Image
            </div>

            <div className="project-content">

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