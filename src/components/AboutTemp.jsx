
import { UserRound, MapPin, GraduationCap } from "lucide-react";

export default function About() {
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
            I'm a passionate developer interested in building practical
            software solutions using Python, web technologies, and data
            analytics. I enjoy solving problems, exploring new technologies,
            and contributing to open-source projects.
          </p>

          <div className="about-details">
            <span><GraduationCap size={17} /> B.Tech – Information Technology</span>
            <span><MapPin size={17} /> Andhra Pradesh, India</span>
          </div>
        </div>
      </div>
    </section>
  );
}
