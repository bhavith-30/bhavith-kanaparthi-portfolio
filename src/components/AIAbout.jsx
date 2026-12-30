
import { UserRound, GraduationCap, MapPin } from "lucide-react";

export default function AIAbout() {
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
            I'm passionate about Artificial Intelligence,
            Machine Learning and Natural Language Processing.
            I enjoy building intelligent applications,
            experimenting with language and speech technologies,
            and exploring how AI can solve real-world problems.

            My projects include Hindi Automatic Speech Recognition,
            Malaria Detection and a Language Translator.
            I'm continuously learning and improving my skills
            in AI and machine learning.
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
