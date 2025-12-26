import React, { lazy, Suspense } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";

// Lazy-loaded pages
const Home = lazy(() => import("./components/Home.jsx"));
const About = lazy(() => import("./components/About/About.jsx"));
const Education = lazy(() => import("./components/About/Education.jsx"));
const Skill = lazy(() => import("./components/About/Skill.jsx"));
const Certificate = lazy(() => import("./components/About/Certificate.jsx"));
const Project = lazy(() => import("./components/Project.jsx"));
const Contact = lazy(() => import("./components/Contact.jsx"));
const ProjectDetail = lazy(() => import("./components/ProjectDetail.jsx"));

function App() {
  return (
    <Router>
      <Navbar />

      <Suspense fallback={<div style={{ padding: "2rem" }}>Loading...</div>}>
        <Routes>
          <Route
            path="/"
            element={
              <>
                <section id="home">
                  <Home />
                </section>
                <section id="about">
                  <About />
                </section>
                <section id="education">
                  <Education />
                </section>
                <section id="skills">
                  <Skill />
                </section>
                <section id="certificate">
                  <Certificate />
                </section>
                <section id="projects">
                  <Project />
                </section>
                <section id="contact">
                  <Contact />
                </section>
                <Footer />
              </>
            }
          />

          <Route
            path="/projects/:id"
            element={<ProjectDetail />}
          />
        </Routes>
      </Suspense>
    </Router>
  );
}

export default App;
