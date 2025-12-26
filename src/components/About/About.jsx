import React from "react";
import "./About.css";

function About() {
  return (
    <main className="about-container">
      <article className="about-card">
        <h1 className="about-title">About Me</h1>
        <p className="designation">Frontend Developer</p>

        <p className="about-text">
          I'm Damini S, a passionate and detail-oriented Frontend Developer
          currently pursuing my MCA. I specialize in building responsive,
          user-friendly web interfaces using HTML, CSS, JavaScript, and React.
          I’ve worked on real-world projects like a Smart Attendance Management
          System, focusing on clean UI, usability, and scalable components.
          I’m continuously learning advanced React patterns and aim to grow
          into a full-stack role.
        </p>

        <div className="quick-stats">
          <div className="stat">
            <strong>10+</strong><br />
            <span>Projects</span>
          </div>
          <div className="stat">
            <strong>3+</strong><br />
            <span>Internships</span>
          </div>
          <div className="stat">
            <strong>2025</strong><br />
            <span>Graduate</span>
          </div>
          <div className="stat">
            <strong>React</strong><br />
            <span>Focused</span>
          </div>
        </div>
      </article>
    </main>
  );
}

export default About;
