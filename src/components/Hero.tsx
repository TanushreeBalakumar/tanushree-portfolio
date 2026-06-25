"use client";

import { TypeAnimation } from "react-type-animation";

export default function Hero() {
  return (
    <section className="hero">

      <div className="hero-content">

        <p className="greeting">👋 Hi, I'm</p>

        <h1 className="hero-title">
          Tanushree</h1>

        <div className="typing">
          <TypeAnimation
            sequence={[
              "Full Stack Developer",
              2000,
              "Flutter Developer",
              2000,
              "AI Enthusiast",
              2000,
              "UI/UX Designer",
              2000,
            ]}
            speed={50}
            repeat={Infinity}
          />
        </div>
        <div className="hero-badges">
          <span className="status-badge">
            🟢 Open to Internships
          </span>
          <span className="location-badge">
            📍 Chennai, Tamil Nadu, India
          </span>

        </div>

        <p className="hero-description">
          Passionate Information Technology student building
          modern web applications, mobile apps, and AI-powered
          solutions that solve real-world problems.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-btn">
            View Projects
          </a>

          <a href="/resume.pdf" className="secondary-btn">
            Download Resume
          </a>
        </div>

        <div className="socials">
          <a
            href="https://github.com/TanushreeBalakumar"
            target="_blank"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/tanushree-balakumar/"
            target="_blank"
          >
            LinkedIn
          </a>

        </div>
      </div>

      <div className="terminal-card">
        <pre>{`
$ whoami

Tanushree

Role:
Flutter Developer
Full Stack Developer

College:
R.M.D Engineering College

Current Focus:
Building scalable applications
        `}
        </pre>
      </div>
    </section>
  );
}