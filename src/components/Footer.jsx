import React from "react";
import linkedinIcon from "../assets/linkedin.svg";
import githubIcon from "../assets/github.svg";
import "./Footer.css";


export default function Footer() {
  return (
    <footer className="footer">
      <h4 className="footer-title">Connect with me</h4>

      <div className="footer-right">
        <a
          href="https://www.linkedin.com/in/damini-s-00415b352"
          target="_blank"
          rel="noreferrer"
        >
          <img src={linkedinIcon} alt="LinkedIn" className="footer-icon" />
          LinkedIn
        </a>

        <a
          href="https://github.com/Damu987"
          target="_blank"
          rel="noreferrer"
        >
          <img src={githubIcon} alt="GitHub" className="footer-icon" />
          GitHub
        </a>

        <a href="#" target="_blank" rel="noreferrer">
          <svg className="footer-icon"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  width="24"
                  height="24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  >                
         <circle cx="12" cy="12" r="10" />
         <path d="M12 2a15 15 0 0 1 0 20a15 15 0 0 1 0-20" />
          <path d="M2 12h20" />
           <path d="M4 8c2.5 1.5 13.5 1.5 16 0" />
           <path d="M4 16c2.5-1.5 13.5-1.5 16 0" />
         </svg>

          Portfolio
        </a>
      </div>

      <p className="copyright">
        © 2025 damini. All rights reserved.
      </p>
    </footer>
  );
}

