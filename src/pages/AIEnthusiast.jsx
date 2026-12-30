
import { useState } from "react";
import Navbar from "../components/Navbar.jsx";
import MovieRow from "../components/MovieRow.jsx";
import ProjectModal from "../components/ProjectModal.jsx";
import Education from "../components/Education.jsx";
import SocialLinks from "../components/SocialLinks.jsx";
import BackToTop from "../components/BackToTop.jsx";
import projects from "../data/projects.js";
import AIAbout from "../components/AIAbout.jsx";

const filters = [
  { label: "All AI Projects", value: "all" },
  { label: "Natural Language Processing", value: "nlp" },
  { label: "Speech Recognition", value: "speech" },
  { label: "Machine Learning", value: "ml" },
  { label: "Geospatial AI", value: "geospatial" }
];

export default function AIEnthusiast({ onBack }) {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);
  const [activeFilter, setActiveFilter] = useState("all");

  const aiProjects = projects.filter((project) =>
    ["AI / NLP", "Machine Learning", "Geospatial AI"].includes(
      project.category
    )
  );

  const filtered = aiProjects.filter((project) => {
    const content = (
      project.title +
      " " +
      project.category +
      " " +
      project.description +
      " " +
      project.tech.join(" ")
    ).toLowerCase();

    const matchesSearch = content.includes(search.toLowerCase());
    const tech = project.tech.map((item) => item.toLowerCase());

    let matchesCategory = true;

    if (activeFilter === "nlp") {
      matchesCategory =
        project.category === "AI / NLP" ||
        tech.includes("nlp");
    }

    if (activeFilter === "speech") {
      matchesCategory =
        tech.includes("speech recognition") ||
        project.title.toLowerCase().includes("asr");
    }

    if (activeFilter === "ml") {
      matchesCategory =
        project.category === "Machine Learning" ||
        tech.includes("machine learning");
    }

    if (activeFilter === "geospatial") {
      matchesCategory = project.category === "Geospatial AI";
    }

    return matchesSearch && matchesCategory;
  });

  const showFilteredResults =
    search.trim() !== "" || activeFilter !== "all";

  return (
    <div className="netflix-home ai-home">

      <Navbar
        search={search}
        setSearch={setSearch}
        resumeFile="/Bhavith_Kanaparthi.pdf"
      />

      <button className="profile-back-btn" onClick={onBack}>
        ← Change Profile
      </button>

      {/* AI HERO */}
      <section className="ai-hero" id="home">
        <div className="ai-hero-content">
          <span className="ai-label">
            BHAVITH KANAPARTHI · AI ENTHUSIAST
          </span>

          <h1>
            EXPLORING
            <br />
            THE WORLD OF AI.
          </h1>

          <h2>Building Intelligent Solutions</h2>

          <p>
            Hi, I'm Bhavith. I'm interested in Artificial Intelligence,
            Machine Learning and Natural Language Processing.
            I enjoy exploring how intelligent systems can solve
            real-world problems.
          </p>

          <div className="ai-tools">
            <span>PYTHON</span>
            <span>MACHINE LEARNING</span>
            <span>NLP</span>
            <span>SPEECH AI</span>
          </div>

          <button
            className="intro-btn"
            onClick={() =>
              document.getElementById("ai-projects")?.scrollIntoView({
                behavior: "smooth"
              })
            }
          >
            Explore AI Projects →
          </button>
        </div>
      </section>

      {/* AI FILTERS */}
      <section className="project-filters">
        <h2>Explore AI Projects</h2>

        <div className="filter-buttons">
          {filters.map((filter) => (
            <button
              key={filter.value}
              className={
                activeFilter === filter.value
                  ? "filter-btn active"
                  : "filter-btn"
              }
              onClick={() => setActiveFilter(filter.value)}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </section>

      {/* AI PROJECTS */}
      <main id="ai-projects">
        {showFilteredResults ? (
          filtered.length > 0 ? (
            <MovieRow
              title={
                search
                  ? "AI Search Results"
                  : filters.find((f) => f.value === activeFilter)?.label
              }
              projects={filtered}
              onSelect={setSelected}
            />
          ) : (
            <p className="no-projects">
              No AI projects found. Try another category or search.
            </p>
          )
        ) : (
          <>
            <MovieRow
              title="Featured AI Projects"
              projects={aiProjects}
              onSelect={setSelected}
            />

            <MovieRow
              title="All AI & Machine Learning Projects"
              projects={aiProjects}
              onSelect={setSelected}
            />
          </>
        )}
      </main>

      {/* AI SKILLS */}
      <section className="ai-skills" id="skills">
        <h2>AI & Machine Learning Skills</h2>

        <p>
          Technologies and concepts explored through my projects.
        </p>

        <div className="ai-skill-list">
          {[
            "Python",
            "Machine Learning",
            "Natural Language Processing",
            "Speech Recognition",
            "Automatic Speech Recognition",
            "Data Processing"
          ].map((skill) => (
            <span key={skill}>{skill}</span>
          ))}
        </div>
      </section>

      <AIAbout />
      <Education />
      <SocialLinks />

      <footer className="site-footer">
        <h2>BHAVITH KANAPARTHI | AI ENTHUSIAST</h2>
        <p>Exploring intelligence. Building possibilities.</p>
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
