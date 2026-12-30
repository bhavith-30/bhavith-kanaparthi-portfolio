
import { Briefcase, Calendar } from "lucide-react";

export default function AnalyticsExperience() {
  return (
    <section className="experience-section" id="experience">
      <h2>Experience</h2>
      <p className="experience-subtitle">
        My practical experience in Data Analytics and Business Intelligence.
      </p>

      <div className="experience-card">
        <div className="experience-icon">
          <Briefcase size={25} />
        </div>

        <div className="experience-content">
          <h3>Tableau – Data Analytics</h3>

          <h4>6 Months of Experience</h4>

          <p className="experience-date">
            <Calendar size={15} />
            Six months of hands-on experience
          </p>

          <p className="experience-description">
            Hands-on experience working with Tableau for data
            visualization and dashboard development. Created
            interactive visualizations to explore data and
            communicate meaningful insights.
          </p>

          <div className="skill-tags">
            {["Tableau", "Dashboard Creation", "Data Visualization", "Data Analysis"].map(
              (skill) => (
                <span key={skill}>{skill}</span>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
