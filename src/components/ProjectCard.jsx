import React, { memo } from "react";
import { useNavigate } from "react-router-dom";
import githubIcon from "../assets/github.svg";

const ProjectCard = memo(function ProjectCard({ project, index }) {
  const navigate = useNavigate();
  if (!project) return null;

  const shortDescription =
    project.description
      ?.split(" ")
      .slice(0, 4)
      .join(" ") + "...";

  const handleNavigate = () => {
    navigate(`/projects/${project.id}`);
  };

  return (
    <div
      className="project-card"
      onClick={handleNavigate}
      role="button"
      tabIndex={0}
    >
      {project.githubLink && (
        <a
          href={project.githubLink}
          className="github-icon"
          target="_blank"
          rel="noreferrer"
          onClick={(e) => e.stopPropagation()}
        >
          <img
            src={githubIcon}
            alt="GitHub repository"
            className="github-svg"
            loading="lazy"
          />
        </a>
      )}

      <div className="project-image-wrapper">
        <img
          src={`/ProjectImage/${project.image}`} 
          alt={project.title}
          loading={index === 0 ? "eager" : "lazy"}
          fetchPriority={index === 0 ? "high" : "auto"}
          width="400"
          height="250"
          decoding="async"
        />
      </div>

      <div className="project-content">
        <h3 className="project-title">{project.title}</h3>
        <p className="project-description">{shortDescription}</p>
        <span className="view-more">View more</span>
      </div>
    </div>
  );
});

export default ProjectCard;
