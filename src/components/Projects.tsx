"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { projects } from "../data/projects";

const imageMap: Record<string, string> = {
  "Food Forward": "/projects/food-forward.png",
  "Crystals Chocolate Website": "/projects/crystals.png",
  QuickNotes: "/projects/quicknotes.png",
  Evidentia: "/projects/evidentia.png",
};

const slugMap: Record<string, string> = {
  "Food Forward": "food-forward",
  "Crystals Chocolate Website": "crystals-chocolate",
  QuickNotes: "quicknotes",
  Evidentia: "evidentia",
};

export default function Projects() {
  return (
    <section id="projects" className="section">
      <h2 className="section-title">
        Featured Projects
      </h2>

      <div className="premium-project-grid">
        {projects.map((project, index) => (
          <motion.div
            key={project.title}
            className="premium-project-card"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.5,
              delay: index * 0.1,
            }}
            whileHover={{
              y: -10,
              scale: 1.02,
            }}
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
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </a>

                <Link
                  href={`/projects/${slugMap[project.title]}`}
                >
                  View Case Study →
                </Link>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}