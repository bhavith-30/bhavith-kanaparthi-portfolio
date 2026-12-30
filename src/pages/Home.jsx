
import { useState } from "react";
import Navbar from "../components/Navbar.jsx";
import Hero from "../components/Hero.jsx";
import MovieRow from "../components/MovieRow.jsx";
import ProjectModal from "../components/ProjectModal.jsx";
import projects from "../data/projects.js";
import Skills from "../components/Skills.jsx";
import Experience from "../components/Experience.jsx";
import About from "../components/AboutTemp.jsx";
import SocialLinks from "../components/SocialLinks.jsx";
import BackToTop from "../components/BackToTop.jsx";
import Education from "../components/Education.jsx";

const categories = [
  {
    label: "All Projects",
    value: "All Projects",
    categories: null
  },
  {
    label: "Software Development",
    value: "Software Development",
    categories: ["Web Development", "Frontend", "Software Development"]
  },
  {
    label: "Data Analytics",
    value: "Data Analytics",
    categories: ["Data Analytics"]
  },
  {
    label: "AI / ML",
    value: "AI / ML",
    categories: ["AI / NLP", "Machine Learning"]
  },
  {
    label: "Geospatial AI",
    value: "Geospatial AI",
    categories: ["Geospatial AI"]
  },
  {
    label: "Open Source",
    value: "Open Source",
    categories: ["Open Source"]
  }
];

export default function Home({ onBack }) {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);
  const [activeCategory, setActiveCategory] = useState("All Projects");

  const activeFilter = categories.find(
    (category) => category.value === activeCategory
  );

  const filtered = projects.filter((project) => {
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

    const matchesCategory =
      activeCategory === "All Projects" ||
      activeFilter.categories.includes(project.category);

    return matchesSearch && matchesCategory;
  });

  const showFilteredResults =
    search.trim() !== "" || activeCategory !== "All Projects";

  return (
    <div className="netflix-home">

      {/* SINGLE NAVBAR */}
      <Navbar
        search={search}
        setSearch={setSearch}
        resumeFile="/Bhavith_Kanaparthi.pdf"
      />

      {/* BACK BUTTON */}
      <button className="profile-back-btn" onClick={onBack}>
        ← Change Profile
      </button>

      {/* HERO */}
      <Hero
        onExplore={() =>
          document.getElementById("projects")?.scrollIntoView({
            behavior: "smooth"
          })
        }
      />

      {/* PROJECT CATEGORY FILTERS */}
      <section className="project-filters" id="project-filters">
        <h2>Explore My Projects</h2>

        <div className="filter-buttons">
          {categories.map((category) => (
            <button
              key={category.value}
              className={
                activeCategory === category.value
                  ? "filter-btn active"
                  : "filter-btn"
              }
              onClick={() => setActiveCategory(category.value)}
            >
              {category.label}
            </button>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <main id="projects">

        {showFilteredResults ? (
          filtered.length > 0 ? (
            <MovieRow
              title={
                search
                  ? "Search Results"
                  : activeCategory
              }
              projects={filtered}
              onSelect={setSelected}
            />
          ) : (
            <p className="no-projects">
              No projects found. Try another search or category.
            </p>
          )
        ) : (
          <>
            <MovieRow
              title="Featured Projects"
              projects={filtered}
              onSelect={setSelected}
            />

            <MovieRow
              title="Data & AI Projects"
              projects={projects.filter((project) =>
                ["Geospatial AI", "Data Analytics"].includes(
                  project.category
                )
              )}
              onSelect={setSelected}
            />

            <MovieRow
              title="Development Projects"
              projects={projects.filter((project) =>
                [
                  "Web Development",
                  "Frontend",
                  "Open Source",
                  "Software Development"
                ].includes(project.category)
              )}
              onSelect={setSelected}
            />
          </>
        )}

      </main>

      {/* SKILLS */}
      <Skills />

      {/* EXPERIENCE */}
      <Experience />

      {/* EDUCATION */}
      <Education />

      {/* ABOUT */}
      <About />

      {/* CONTACT */}
      <SocialLinks />

      {/* FOOTER */}
      <footer className="site-footer">
        <h2>BHAVITH KANAPARTHI</h2>
        <p>Built with passion, powered by code.</p>
        <p>© 2026 Bhavith. All rights reserved.</p>
      </footer>

      {/* PROJECT DETAILS */}
      <ProjectModal
        project={selected}
        onClose={() => setSelected(null)}
      />

      <BackToTop />

    </div>
  );
}
