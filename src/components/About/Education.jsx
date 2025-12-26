import React from 'react';
import "./About.css";

const Education = () => {
  return (
    <section className="about-card-section">
      <h2 className="about-section-heading">Education</h2>

      <div className="education-fade-in-glass-box">
        <div className="education-timeline">
          <div className="timeline-item">
            <div className="timeline-card">
              <span className="timeline-year">2025 – 2027</span>
              <h3 className="timeline-title">
                Master of Computer Applications (CS & IT)
              </h3>
              <p className="timeline-desc">Jain University</p>
            </div>
          </div>

          <div className="timeline-item">
            <div className="timeline-card">
              <span className="timeline-year">2022 – 2025</span>
              <h3 className="timeline-title">
                Bachelor of Computer Applications
              </h3>
              <p className="timeline-desc">
                Garden City University · <span className="cgpa">CGPA 9.33</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

  )
}

export default Education