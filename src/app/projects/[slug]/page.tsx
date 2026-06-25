import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { projectDetails } from "../../../data/projectDetails";

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const project =
    projectDetails[
      slug as keyof typeof projectDetails
    ];

  if (!project) {
    notFound();
  }

  return (
    <main className="project-page">
        <Link href="/" className="back-btn">
        ← Back to Portfolio
        </Link> 
      <div className="project-hero">

        <span className="project-label">
            Featured Project
        </span>

        <h1>{project.title}</h1>

        <p className="hero-subtitle">
            {project.solution}
        </p>

    </div>

      <div className="project-image-container">

        <Image
          src={project.image}
          alt={project.title}
          width={1400}
          height={900}
          className="project-detail-image"
        />

        <div className="project-stats">

  <div className="stat-card">
    <h3>{project.tech.length}</h3>
    <p>Technologies</p>
  </div>

  <div className="stat-card">
    <h3>{project.features.length}</h3>
    <p>Features</p>
  </div>

  <div className="stat-card">
    <h3>100%</h3>
    <p>Responsive</p>
  </div>

</div>

      </div>

      <section>

        <h2>Problem</h2>

        <p>{project.problem}</p>

      </section>

      <section>

        <h2>Solution</h2>

        <p>{project.solution}</p>

      </section>

      <section>

        <h2>Key Features</h2>

        <div className="feature-grid">

  {project.features.map((feature) => (
    <div
      key={feature}
      className="feature-card"
    >
      {feature}
    </div>
  ))}

</div>

      </section>

      <section>

        <h2>Tech Stack</h2>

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

      </section>

      <section>

        <h2>Lessons Learned</h2>

        <p>{project.lessons}</p>

      </section>

    </main>
  );
}