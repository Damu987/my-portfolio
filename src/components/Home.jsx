import React, { lazy, Suspense, useEffect } from "react";
import "./Home.css";
import pic from "../assets/pic.webp"; 
import githubIcon from "../assets/github.svg";
import linkedinIcon from "../assets/linkedin.svg";
import downloadIcon from "../assets/download.svg";

const ToastContainer = lazy(() => import("react-toastify").then(m => ({ default: m.ToastContainer })));

function Home() {
  const openGitHub = () => window.open("https://github.com/Damu987", "_blank", "noopener,noreferrer");
  const openLinkedIn = () => window.open("https://www.linkedin.com/in/damini-s-00415b352", "_blank", "noopener,noreferrer");

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = "/resume.pdf";
    link.download = "Frontend_Developer.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    import("react-toastify").then(({ toast }) => {
      toast.success("Resume downloaded successfully", { position: "top-right", autoClose: 2000 });
    });
    useEffect(() => {
      document.querySelector(".home-container")?.classList.add("loaded");
    }, []);

  };

  return (
    <main className="home-container">
      <section className="hero-section">
        <div className="profile-img">
          <img
            src={pic}
            alt="profile-image"
            width="300"
            height="250"
            loading="eager"
          />
        </div>

        <div>
          <h1 className="hero-title">Damini S</h1>
          <h2 className="hero-subtitle">
            Frontend Developer | React Enthusiast | UI Craftsman
          </h2>

          <p className="hero-text">
            I design and build modern, responsive web interfaces that don’t just look good — they feel smooth and intuitive.
          </p>

          <div className="hero-buttons">
            <button className="github-btn" onClick={openGitHub}>
              <img src={githubIcon} alt="GitHub" className="icon" /> GitHub
            </button>
            <button className="linkedin-btn" onClick={openLinkedIn}>
              <img src={linkedinIcon} alt="LinkedIn" className="icon" /> LinkedIn
            </button>
            <button className="resume-btn" onClick={handleDownload}>
              <img src={downloadIcon} alt="Download Resume" className="icon" /> Resume
            </button>
          </div>
        </div>
      </section>

      <Suspense fallback={null}>
        <ToastContainer />
      </Suspense>
    </main>
  );
}

export default Home;
