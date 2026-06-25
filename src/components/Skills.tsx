import { skillCategories } from "../data/skills";

export default function Skills() {
  return (
    <section id="skills" className="section">
      <h2>Skills</h2>

      <div className="skills-grid">
        {skillCategories.map((category) => (
          <div key={category.title} className="skill-card">

            <h3>{category.title}</h3>

            <div className="skill-items">
              {category.skills.map((skill) => (
                <span key={skill} className="skill-badge">
                  {skill}
                </span>
              ))}
            </div>

          </div>
        ))}
      </div>
    </section>
  );
}