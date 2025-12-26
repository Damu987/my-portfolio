import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { projectDetails } from "../data.js";
import GitHubIcon from "../assets/github.svg";
import "./ProjectDetail.css";

function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const project = projectDetails.find((p) => String(p.id) === id);

  if (!project) {
    return <p className="not-found">Project not found</p>;
  }

  const openGitHub = () => {
    window.open(project.githubLink, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="project-detail-wrapper">
      <section className="project-detail">
        {/* Back Button */}
        <button className="back-btn" onClick={() => navigate(-1)}>
          <svg
            className="back-icon"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#ffffff"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M15 18l-6-6 6-6" />
          </svg>
          Back
        </button>

        {/* GitHub Button */}
        {project.githubLink && (
          <div className="project-buttons">
            <button className="github-btn" onClick={openGitHub}>
              <img src={GitHubIcon} alt="GitHub" className="icon" />
              View on GitHub
            </button>
          </div>
        )}

        {/* Title */}
        <h1 className="project-detail-title">{project.title}</h1>

        {/* Project Hero Image */}
        {project.image && (
          <div className="project-detail-image">
            <img
              src={`/ProjectImage/${project.image}`}
              alt={project.title}
              loading="eager"
              fetchPriority="high"
              width="900"
              height="500"
            />
          </div>
        )}

        {/* Description */}
        <section className="project-detail-description">
          <p>{project.description}</p>
        </section>

        {/* Tech Stack */}
        {project.techStack?.length > 0 && (
          <section className="project-detail-tech">
            <h3>Tech Stack</h3>
            <ul>
              {project.techStack.map((tech, index) => (
                <li key={index}>{tech}</li>
              ))}
            </ul>
          </section>
        )}
      </section>
    </div>
  );
}

export default ProjectDetail;
