import {
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaPython,
  FaJava,
} from "react-icons/fa";

import {
  SiNextdotjs,
  SiFlutter,
  SiMysql,
  SiSupabase,
  SiFigma,
  SiPostman,
  SiTypescript,
} from "react-icons/si";

const skillGroups = [
  {
    title: "Frontend",
    skills: [
      { name: "React", icon: <FaReact /> },
      { name: "Next.js", icon: <SiNextdotjs /> },
      { name: "Flutter", icon: <SiFlutter /> },
    ],
  },

  {
    title: "Backend",
    skills: [
      { name: "Node.js", icon: <FaNodeJs /> },
      { name: "Supabase", icon: <SiSupabase /> },
      { name: "MySQL", icon: <SiMysql /> },
    ],
  },

  {
    title: "Languages",
    skills: [
      { name: "Python", icon: <FaPython /> },
      { name: "Java", icon: <FaJava /> },
      { name: "TypeScript", icon: <SiTypescript /> },
    ],
  },

  {
    title: "Tools",
    skills: [
      { name: "Git", icon: <FaGitAlt /> },
      { name: "GitHub", icon: <FaGithub /> },
      { name: "Figma", icon: <SiFigma /> },
      { name: "Postman", icon: <SiPostman /> },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section">
      <h2 className="section-title">Skills & Technologies</h2>

      <div className="premium-skills-grid">
        {skillGroups.map((group) => (
          <div key={group.title} className="premium-skill-card">
            <h3>{group.title}</h3>

            <div className="premium-skill-items">
              {group.skills.map((skill) => (
                <div
                  key={skill.name}
                  className="premium-skill-badge"
                >
                  <span className="skill-icon">
                    {skill.icon}
                  </span>

                  {skill.name}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}