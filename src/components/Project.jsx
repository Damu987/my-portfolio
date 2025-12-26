import React, { useEffect, useState } from "react";
import { projectDetails as info } from "../data.js";
import ProjectCard from "./ProjectCard.jsx";
import rocketIcon from "../assets/rocket.svg";

import "./Project.css";

function Project() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    setProjects(info);
  }, []);

  return (
    <div className="project">
      <h2>
        <img src={rocketIcon} alt="rocket-icon" className="project-icon" />
        Explore My Projects
      </h2>

      <div className="project-marquee-wrapper">
        <div className="project-cards">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
          {/* Duplicate once for seamless looping */}
          {projects.map((project) => (
            <ProjectCard key={project.id + "-dup"} project={project} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Project;
