
import { Briefcase, Calendar } from "lucide-react";

const experiences = [
  {
    role: "Full Stack Java Development Intern",
    company: "Skill Dzire",
    duration: "May 2024 – August 2024",
    description:
      "Worked on full-stack Java development, gaining practical experience in application development, backend programming, and software development workflows.",
    skills: ["Java", "Full Stack Development", "Backend Development"]
  }
];

export default function Experience() {
  return (
    <section className="experience-section" id="experience">
      <h2>Experience</h2>
      <p className="experience-subtitle">
        My professional journey and practical experience.
      </p>

      {experiences.map((exp) => (
        <div className="experience-card" key={exp.company}>
          <div className="experience-icon">
            <Briefcase size={25} />
          </div>

          <div className="experience-content">
            <h3>{exp.role}</h3>
            <h4>{exp.company}</h4>

            <p className="experience-date">
              <Calendar size={15} />
              {exp.duration}
            </p>

            <p className="experience-description">
              {exp.description}
            </p>

            <div className="skill-tags">
              {exp.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}
