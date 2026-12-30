
import { motion } from "framer-motion";

function getStatusClass(status = "") {
  const value = status.toLowerCase();

  if (value.includes("completed")) return "status-completed";
  if (value.includes("development")) return "status-development";
  if (value.includes("open source")) return "status-open-source";
  if (value.includes("mvp")) return "status-mvp";

  return "status-project";
}

export default function ProjectCard({ project, onClick }) {
  return (
    <motion.div
      className="project-card"
      whileHover={{
        scale: 1.08,
        y: -8,
        zIndex: 10
      }}
      whileTap={{ scale: 0.96 }}
      transition={{
        duration: 0.3,
        ease: "easeOut"
      }}
      onClick={() => onClick(project)}
    >
      <img
        src={project.poster}
        alt={project.title}
        loading="lazy"
      />

      {project.status && (
        <span className={`project-status-badge ${getStatusClass(project.status)}`}>
          {project.status}
        </span>
      )}

      <motion.div
        className="project-card-info"
        initial={{ opacity: 0.85 }}
        whileHover={{ opacity: 1 }}
      >
        <span>{project.category}</span>

        <h3>{project.title}</h3>

        <p>
          {project.year} · {project.rating}
        </p>

        <div className="card-view-label">
          View Project →
        </div>
      </motion.div>
    </motion.div>
  );
}
