import React, { useState, useEffect } from "react";
import "./Navbar.css";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const MenuIcon = () => (
  <svg
    width="26"
    height="26"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="3" y1="6" x2="21" y2="6" />
    <line x1="3" y1="12" x2="21" y2="12" />
    <line x1="3" y1="18" x2="21" y2="18" />
  </svg>
);

const CloseIcon = () => (
  <svg
    width="26"
    height="26"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);


  const toggleMenu = () => setMenuOpen(!menuOpen);

  // Smooth scroll to section
  const scrollToSection = (id) => {
    const section = document.querySelector(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setMenuOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "education", "skills", "certificate", "projects", "contact"];
      const scrollPos = window.scrollY + 100; 

      for (let i = 0; i < sections.length; i++) {
        const section = document.getElementById(sections[i]);
        if (section) {
          const offsetTop = section.offsetTop;
          const offsetHeight = section.offsetHeight;

          if (scrollPos >= offsetTop && scrollPos < offsetTop + offsetHeight) {
            setActiveSection(sections[i]);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="navbar">
      <div className="navbar-logo" onClick={() => scrollToSection("#home")}>
        DS
      </div>

      <ul className={`navbar-links ${menuOpen ? "active" : ""}`}>
        <li>
          <a
            className={activeSection === "home" ? "active" : ""}
            onClick={() => scrollToSection("#home")}
          >
            Home
          </a>
        </li>
        <li>
          <a
            className={activeSection === "about" ? "active" : ""}
            onClick={() => scrollToSection("#about")}
          >
            About
          </a>
        </li>
        <li>
          <a
            className={activeSection === "education" ? "active" : ""}
            onClick={() => scrollToSection("#education")}
          >
            Education
          </a>
        </li>
        <li>
          <a
            className={activeSection === "skills" ? "active" : ""}
            onClick={() => scrollToSection("#skills")}
          >
            Skills
          </a>
        </li>
        <li>
          <a
            className={activeSection === "certificate" ? "active" : ""}
            onClick={() => scrollToSection("#certificate")}
          >
             Certificates
          </a>
        </li>
        <li>
          <a
            className={activeSection === "projects" ? "active" : ""}
            onClick={() => scrollToSection("#projects")}
          >
            Projects
          </a>
        </li>
        <li>
          <a
            className={activeSection === "contact" ? "active" : ""}
            onClick={() => scrollToSection("#contact")}
          >
            Contact
          </a>
        </li>
      </ul>

      <div className="navbar-toggle" onClick={toggleMenu}>
        {menuOpen ? <CloseIcon /> : <MenuIcon />}
      </div>

    </nav>
  );
}
