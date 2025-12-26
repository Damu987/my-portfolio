import React from "react";
import "./Skill.css";

const skills = [
  {
    name: "HTML5",
    level: "Production-ready",
    usedIn: "Portfolio website",
    logo: "/src/assets/logo/logo1.png",
  },
  {
    name: "CSS3",
    level: "Strong practical experience",
    usedIn: "Responsive portfolio, UI layouts, animations",
    logo: "/src/assets/logo/logo2.png",
  },
  {
    name: "JavaScript",
    level: "Intermediate (hands-on)",
    usedIn: "Invoice Creator, Basketball Score App, DOM-based projects",
    logo: "/src/assets/logo/logo3.png",
  },
  {
    name: "React.js",
    level: "Practical project experience",
    usedIn: "Prompt Generator, Chef Claude's Recipe App",
    logo: "/src/assets/logo/logo4.svg",
  },
  {
    name: "MySQL",
    level: "Backend integration experience",
    usedIn: "Attendance System (CRUD, queries, relationships)",
    logo: "/src/assets/logo/logo5.png",
  },
];


function Skill() {
  return (
    <section className="about-card-section">
      <h3 className="about-section-heading">Skills</h3>

      <div className="skill-grid">
        {skills.map((skill, idx) => (
          <div className="skill-card" key={idx}>
            <img
              src={skill.logo}
              alt={skill.name}
              loading="lazy"
              className="skill-icon"
            />
            <h4 className="skill-name">{skill.name}</h4>
            <p className="skill-level">{skill.level}</p>
            <p className="skill-used">{skill.usedIn}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skill;