import { experiences } from "../data/experience";

export default function Experience() {
  return (
    <section id="experience" className="section">
      <h2>Experience</h2>

      <div className="timeline">

        {experiences.map((exp) => (
          <div
            key={exp.company}
            className="timeline-item"
          >
            <div className="timeline-dot"></div>

            <div className="timeline-content">

              <h3>{exp.role}</h3>

              <h4>{exp.company}</h4>

              <p className="duration">
                {exp.duration}
              </p>

              <p>{exp.description}</p>

              <div className="tags">
                {exp.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="tag"
                  >
                    {tech}
                  </span>
                ))}
              </div>

            </div>
          </div>
        ))}

      </div>
    </section>
  );
}