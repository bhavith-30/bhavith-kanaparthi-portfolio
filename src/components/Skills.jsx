
import { Code2, BarChart3, Globe, Wrench } from "lucide-react";

const skillGroups = [
  {
    title: "Programming Languages",
    icon: Code2,
    skills: ["Python", "Java", "SQL", "JavaScript"]
  },
  {
    title: "Data Analytics & AI",
    icon: BarChart3,
    skills: ["Pandas", "NumPy", "Matplotlib", "Tableau", "Machine Learning"]
  },
  {
    title: "Web Development",
    icon: Globe,
    skills: ["React", "HTML", "CSS", "Flask", "FastAPI", "Node.js"]
  },
  {
    title: "Tools & Technologies",
    icon: Wrench,
    skills: ["Git", "GitHub", "VS Code", "MongoDB", "SQLite", "Docker"]
  }
];

export default function Skills() {
  return (
    <section className="skills-section" id="skills">
      <h2>Technical Skills</h2>
      <p className="skills-subtitle">
        Technologies I use to turn ideas into real-world solutions.
      </p>

      <div className="skills-grid">
        {skillGroups.map((group) => {
          const Icon = group.icon;

          return (
            <div className="skill-card" key={group.title}>
              <div className="skill-heading">
                <Icon size={24} />
                <h3>{group.title}</h3>
              </div>

              <div className="skill-tags">
                {group.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
