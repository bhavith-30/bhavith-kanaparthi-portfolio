
import { useEffect } from "react";
import { X, Code2, ExternalLink, Calendar, Layers } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  const hasGithub =
    project?.github && project.github !== "#";

  const hasDemo =
    project?.demo && project.demo !== "#";

  const technologies = Array.isArray(project?.tech)
    ? project.tech
    : [];

  const isInDevelopment =
    project?.status === "In Development" ||
    project?.rating === "In Development";

  if (!project) return null;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="project-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ scale: 0.9, y: 35, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.9, y: 35, opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={onClose}
              aria-label="Close project details"
            >
              <X size={22} />
            </button>

            {/* PROJECT POSTER */}
            <div className="modal-image-container">
              <img
                src={project.poster}
                alt={`${project.title} project preview`}
              />

              <div className="modal-image-overlay">
                <span>{project.category}</span>
                <h1>{project.title}</h1>
              </div>
            </div>

            {/* PROJECT DETAILS */}
            <div className="modal-content">

              <div className="project-modal-meta">
                <span>
                  <Calendar size={15} />
                  {project.year}
                </span>

                <span>
                  <Layers size={15} />
                  {project.category}
                </span>

                {project.status && (
                  <span className="project-status">
                    {project.status}
                  </span>
                )}

                {!project.status && isInDevelopment && (
                  <span className="project-status in-development">
                    In Development
                  </span>
                )}
              </div>

              <h2 id="project-modal-title">
                Project Overview
              </h2>

              <p className="project-overview">
                {project.description}
              </p>

              {/* TECHNOLOGIES */}
              <div className="project-tech-section">
                <h3>Technologies Used</h3>

                {technologies.length > 0 ? (
                  <div className="tech-list">
                    {technologies.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                ) : (
                  <p className="project-empty-message">
                    Technology details will be updated.
                  </p>
                )}
              </div>

              {/* PROJECT LINKS */}
              <div className="project-modal-actions">

                {hasGithub && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-github-btn"
                  >
                    <Code2 size={18} />
                    GitHub Repository
                  </a>
                )}

                {hasDemo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-demo-btn"
                  >
                    <ExternalLink size={18} />
                    Live Demo
                  </a>
                )}

                {!hasGithub && !hasDemo && (
                  <p className="project-empty-message">
                    Project links will be updated soon.
                  </p>
                )}

              </div>

            </div>

          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
