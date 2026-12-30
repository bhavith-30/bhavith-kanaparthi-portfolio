
import { useState } from "react";
import Navbar from "../components/Navbar.jsx";
import MovieRow from "../components/MovieRow.jsx";
import ProjectModal from "../components/ProjectModal.jsx";
import SocialLinks from "../components/SocialLinks.jsx";
import BackToTop from "../components/BackToTop.jsx";
import projects from "../data/projects.js";
import AnalyticsExperience from "../components/AnalyticsExperience.jsx";
import AnalyticsAbout from "../components/AnalyticsAbout.jsx";
import Education from "../components/Education.jsx";

const filters = [
  { label: "All Analytics Projects", value: "all" },
  { label: "Tableau", value: "tableau" },
  { label: "Python & Data Analysis", value: "python" },
  { label: "Geospatial AI", value: "geospatial" },
  { label: "Machine Learning", value: "ml" }
];

export default function DataAnalytics({ onBack }) {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);
  const [activeFilter, setActiveFilter] = useState("all");

  const dataProjects = projects.filter((project) => {
    const content = (
      project.title +
      " " +
      project.category +
      " " +
      project.description +
      " " +
      project.tech.join(" ")
    ).toLowerCase();

    return (
      ["Data Analytics", "Geospatial AI"].includes(project.category) ||
      ["tableau", "analytics", "energy", "data visualization"].some(
        (word) => content.includes(word)
      )
    );
  });

  const filtered = dataProjects.filter((project) => {
    const matchesSearch = (
      project.title +
      " " +
      project.category +
      " " +
      project.description +
      " " +
      project.tech.join(" ")
    ).toLowerCase().includes(search.toLowerCase());

    const tech = project.tech.map((item) => item.toLowerCase());

    let matchesCategory = true;

    if (activeFilter === "tableau") {
      matchesCategory =
        tech.includes("tableau") ||
        project.title.toLowerCase().includes("union budget");
    }

    if (activeFilter === "python") {
      matchesCategory =
        tech.includes("python") ||
        tech.includes("pandas") ||
        tech.includes("numpy");
    }

    if (activeFilter === "geospatial") {
      matchesCategory = project.category === "Geospatial AI";
    }

    if (activeFilter === "ml") {
      matchesCategory =
        project.category === "Machine Learning" ||
        tech.includes("machine learning");
    }

    return matchesSearch && matchesCategory;
  });

  const showFilteredResults =
    search.trim() !== "" || activeFilter !== "all";

  return (
    <div className="netflix-home analytics-home">

      <Navbar
        search={search}
        setSearch={setSearch}
        resumeFile="/Bhavith_Kanaparthi_Analyst.pdf"
      />

      <button className="profile-back-btn" onClick={onBack}>
        ← Change Profile
      </button>

      {/* ANALYTICS HERO */}
      <section className="analytics-hero" id="home">
        <div className="analytics-hero-content">
          <span className="analytics-label">
            BHAVITH KANAPARTHI · DATA ANALYST
          </span>

          <h1>
            DATA STORIES
            <br />
            THAT DRIVE IMPACT.
          </h1>

          <h2>Turning Raw Data Into Meaningful Insights</h2>

          <p>
            Hi, I'm Bhavith. I'm passionate about data analysis,
            exploring datasets, discovering patterns and transforming
            information into meaningful insights using Python, SQL
            and Tableau.
          </p>

          <div className="analytics-tools">
            <span>PYTHON</span>
            <span>SQL</span>
            <span>TABLEAU</span>
            <span>EXCEL</span>
          </div>

          <button
            className="intro-btn"
            onClick={() =>
              document.getElementById("projects")?.scrollIntoView({
                behavior: "smooth"
              })
            }
          >
            Explore My Projects →
          </button>
        </div>
      </section>

      {/* ANALYTICS FILTERS */}
      <section className="project-filters">
        <h2>Explore Analytics Projects</h2>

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

      {/* ANALYTICS PROJECTS */}
      <main id="projects">
        {showFilteredResults ? (
          filtered.length > 0 ? (
            <MovieRow
              title={
                search
                  ? "Search Results"
                  : filters.find((f) => f.value === activeFilter)?.label
              }
              projects={filtered}
              onSelect={setSelected}
            />
          ) : (
            <p className="no-projects">
              No projects found. Try another category or search.
            </p>
          )
        ) : (
          <>
            <MovieRow
              title="Featured Analytics Projects"
              projects={dataProjects}
              onSelect={setSelected}
            />

            <MovieRow
              title="All Data Projects"
              projects={dataProjects}
              onSelect={setSelected}
            />
          </>
        )}
      </main>

      {/* ANALYTICS SKILLS */}
      <section className="analytics-skills" id="skills">
        <h2>Data Analytics Skills</h2>

        <p className="analytics-skills-subtitle">
          Tools and techniques I use to transform raw data into insights.
        </p>

        <div className="analytics-skill-groups">
          <div className="analytics-skill-card">
            <h3>Programming & Querying</h3>
            <div className="analytics-skill-grid">
              {["Python", "SQL", "MySQL"].map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </div>

          <div className="analytics-skill-card">
            <h3>Python Libraries</h3>
            <div className="analytics-skill-grid">
              {["Pandas", "NumPy", "Matplotlib", "Seaborn"].map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </div>

          <div className="analytics-skill-card">
            <h3>Business Intelligence</h3>
            <div className="analytics-skill-grid">
              {["Tableau", "Excel", "Dashboard Development", "KPI Reporting"].map(
                (skill) => (
                  <span key={skill}>{skill}</span>
                )
              )}
            </div>
          </div>

          <div className="analytics-skill-card">
            <h3>Data Analysis Techniques</h3>
            <div className="analytics-skill-grid">
              {[
                "Data Cleaning",
                "Data Visualization",
                "Exploratory Data Analysis",
                "ETL",
                "Statistical Analysis"
              ].map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <AnalyticsExperience />
      <Education />
      <AnalyticsAbout />
      <SocialLinks />

      <footer className="site-footer">
        <h2>BHAVITH KANAPARTHI | DATA ANALYTICS</h2>
        <p>Turning numbers into meaningful stories.</p>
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
