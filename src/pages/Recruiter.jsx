
import { useState } from "react";
import Navbar from "../components/Navbar.jsx";
import MovieRow from "../components/MovieRow.jsx";
import ProjectModal from "../components/ProjectModal.jsx";
import Experience from "../components/Experience.jsx";
import Education from "../components/Education.jsx";
import SocialLinks from "../components/SocialLinks.jsx";
import BackToTop from "../components/BackToTop.jsx";
import RecuriterAbout from "../components/RecruiterAboutTemp.jsx";
import projects from "../data/projects.js";
import AnalyticsExperience from "../components/AnalyticsExperience.jsx";
import RecruiterContact from "../components/RecruiterContact.jsx";

export default function Recruiter({ onBack, onOpenProfile }) {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);
  const [showResumeOptions, setShowResumeOptions] = useState(false);

  const featuredProjects = projects.filter((project) =>
    ["Redpool", "BhuMe", "Smart Energy", "StudyBrains", "Super App"].includes(
      project.title
    )
  );

  const filteredProjects = projects.filter((project) =>
    (
      project.title +
      " " +
      project.category +
      " " +
      project.description +
      " " +
      project.tech.join(" ")
    )
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="netflix-home recruiter-home">

      <Navbar search={search} setSearch={setSearch} />

      <button className="profile-back-btn" onClick={onBack}>
        ← Change Profile
      </button>

      {/* RECRUITER HERO */}
      <section className="recruiter-hero" id="home">
        <div className="recruiter-hero-content">

          <span className="recruiter-label">
            BHAVITH KANAPARTHI ORIGINAL · PROFESSIONAL PROFILE
          </span>

          <h1>
            BHAVITH
            <br />
            KANAPARTHI
          </h1>

          <h2>Software Development | Data Analytics | AI</h2>

          <p>
            B.Tech Information Technology professional interested in
            software development, data analytics and artificial intelligence.
            Passionate about building practical solutions and learning
            new technologies.
          </p>

          <div className="recruiter-tags">
            <span>PYTHON</span>
            <span>JAVA</span>
            <span>REACT</span>
            <span>SQL</span>
            <span>TABLEAU</span>
          </div>

          {/* RESUME SELECTOR */}
          <button
            className="recruiter-resume-btn"
            onClick={() => setShowResumeOptions(!showResumeOptions)}
            aria-expanded={showResumeOptions}
          >
            ↓ Choose Resume to Download
          </button>

          {showResumeOptions && (
            <div className="recruiter-resume-options">

              <a href="/Developer_Resume.pdf" download>
                <span>💻</span>
                Software Development Resume
              </a>

              <a href="/Data_Analyst_Resume.pdf" download>
                <span>📊</span>
                Data Analytics Resume
              </a>

              <a href="/Developer_Resume.pdf" download>
                <span>🤖</span>
                AI / Machine Learning Resume
              </a>

            </div>
          )}

        </div>
      </section>

      {/* THREE CLICKABLE PROFESSIONAL PROFILES */}
      <section className="recruiter-highlights">
        <h2>Explore My Professional Profiles</h2>

        <div className="recruiter-highlight-grid">

          <button
            type="button"
            className="recruiter-highlight-card"
            onClick={() => onOpenProfile("Developer")}
          >
            <span>💻</span>
            <h3>Software Development</h3>
            <p>Python, Java, React and backend development.</p>
            <small>Explore Developer Profile →</small>
          </button>

          <button
            type="button"
            className="recruiter-highlight-card"
            onClick={() => onOpenProfile("Data Analyst")}
          >
            <span>📊</span>
            <h3>Data Analytics</h3>
            <p>Python, SQL, Tableau and data visualization.</p>
            <small>Explore Data Analyst Profile →</small>
          </button>

          <button
            type="button"
            className="recruiter-highlight-card"
            onClick={() => onOpenProfile("AI Enthusiast")}
          >
            <span>🤖</span>
            <h3>AI & Machine Learning</h3>
            <p>Natural Language Processing, speech recognition and ML.</p>
            <small>Explore AI Profile →</small>
          </button>

        </div>
      </section>

      {/* PROJECTS */}
      <main id="projects">

        <MovieRow
          title={search ? "Search Results" : "Selected Projects"}
          projects={search ? filteredProjects : featuredProjects}
          onSelect={setSelected}
        />

        {!search && (
          <MovieRow
            title="All Projects"
            projects={projects}
            onSelect={setSelected}
          />
        )}

      </main>

      {/* TECHNICAL SKILLS */}
      <section className="recruiter-skills" id="skills">
        <h2>Technical Skills</h2>

        <div className="recruiter-skill-groups">

          <div>
            <h3>Programming</h3>
            <p>Python · Java · JavaScript · SQL</p>
          </div>

          <div>
            <h3>Development</h3>
            <p>React · Flask · FastAPI · HTML · CSS · Node.js</p>
          </div>

          <div>
            <h3>Data & AI</h3>
            <p>Tableau · Pandas · NumPy · Machine Learning</p>
          </div>

          <div>
            <h3>Tools & Databases</h3>
            <p>Git · GitHub · SQLite · MongoDB · Docker</p>
          </div>

        </div>
      </section>

      <Experience />
      <AnalyticsExperience />
      <Education />
      <RecuriterAbout/>
      <RecruiterContact />
      <footer className="site-footer">
        <h2>BHAVITH KANAPARTHI</h2>
        <p>Software Development · Data Analytics · AI</p>
        <p>© 2026 Bhavith. All rights reserved.</p>
      </footer>

      <ProjectModal
        project={selected}
        onClose={() => setSelected(null)}
      />

      <BackToTop />

    </div>
  );
}
