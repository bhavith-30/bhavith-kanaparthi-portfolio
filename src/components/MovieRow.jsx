
import ProjectCard from "./ProjectCard.jsx";

export default function MovieRow({ title, projects, onSelect }) {
  if (!projects || projects.length === 0) return null;

  return (
    <section className="movie-row">
      <h2>{title}</h2>

      <div className="movie-list">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            onClick={onSelect}
          />
        ))}
      </div>
    </section>
  );
}
