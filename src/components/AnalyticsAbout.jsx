
import { UserRound, GraduationCap, MapPin } from "lucide-react";

export default function AnalyticsAbout() {
  return (
    <section className="about-section" id="about">
      <h2>About Me</h2>

      <div className="about-card">
        <div className="about-icon">
          <UserRound size={35} />
        </div>

        <div className="about-content">
          <h3>Hi, I'm Bhavith 👋</h3>

          <p>
            I'm passionate about Data Analytics and transforming
            raw data into meaningful insights. I enjoy exploring
            datasets, identifying patterns, creating interactive
            dashboards and communicating findings through data
            visualization.

            My work includes projects involving Python, SQL,
            Tableau, data cleaning and exploratory data analysis.
          </p>

          <div className="about-details">
            <span>
              <GraduationCap size={17} />
              B.Tech – Information Technology
            </span>

            <span>
              <MapPin size={17} />
              Andhra Pradesh, India
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
