import "./index.css";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

export default function App() {
  return (
    <>
      <nav>
        <div className="nav-inner">
          <strong>Akshay Kumar</strong>
          <div className="nav-links">
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </nav>

      <div className="container">

        {/* HERO */}
        <motion.section
          className="hero"
          initial="hidden"
          animate="visible"
          variants={fadeUp}
        >
          <h1>Akshay Kumar</h1>
          <h2>Backend-Focused Full Stack Developer</h2>

          <p>
            I design secure Spring Boot APIs, implement JWT-based authentication,
            architect scalable backend systems, and deploy production-ready
            applications using PostgreSQL, Docker, React, HTML, CSS, and JavaScript.
          </p>

          <a
            href="/Akshay_Kumar_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="button-primary"
          >
            View Resume
          </a>


          <a href="https://github.com/akshay3753" target="_blank" className="button-secondary">
            GitHub →
          </a>
        </motion.section>

        {/* PROJECTS */}
        <motion.section
          id="projects"
          className="section"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <h2>Selected Work</h2>

          <div className="project">
            <h3>HireForge — Job Application Tracking System</h3>
            <p>
              Production-deployed full-stack system with layered Spring Boot
              architecture, JWT authentication, user-specific data isolation,
              PostgreSQL persistence, Docker containerization, and cloud
              deployment (Render + Vercel).
            </p>

            <div className="stack">
              <span>Java</span>
              <span>Spring Boot</span>
              <span>Spring Security</span>
              <span>JWT</span>
              <span>PostgreSQL</span>
              <span>React</span>
              <span>HTML</span>
              <span>CSS</span>
              <span>JavaScript</span>
              <span>Docker</span>
            </div>

            <div className="project-links">
              <a href="https://hireforge-frontend.vercel.app/" target="_blank">
                Live Demo →
              </a>
              <a href="https://github.com/akshay3753/hireforge-backend" target="_blank">
                Backend Code →
              </a>
            </div>
          </div>

          <div className="project">
            <h3>Sentinel Pro — Secure Monitoring Backend</h3>
            <p>
              Secure monitoring backend implementing Spring Security,
              custom JWT filters, RBAC authorization, optimized PostgreSQL schema,
              and Dockerized deployment environment.
            </p>

            <div className="stack">
              <span>Java 21</span>
              <span>Spring Security</span>
              <span>JWT</span>
              <span>RBAC</span>
              <span>PostgreSQL</span>
              <span>Docker</span>
            </div>

            <div className="project-links">
              <a href="https://github.com/akshay3753/Sentinel-Pro" target="_blank">
                View Repository →
              </a>
            </div>
          </div>

          <div className="project">
            <h3>Sentinel — Observability MVP</h3>
            <p>
              Foundational backend observability system using Spring Data JPA
              and H2 database, establishing service-layer architecture later
              evolved into Sentinel Pro.
            </p>

            <div className="stack">
              <span>Java</span>
              <span>Spring Data JPA</span>
              <span>H2 Database</span>
            </div>

            <div className="project-links">
              <a href="https://github.com/akshay3753/Sentinel" target="_blank">
                View Repository →
              </a>
            </div>
          </div>
        </motion.section>

        {/* SKILLS */}
        <motion.section
          id="skills"
          className="section"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <h2>Technical Expertise</h2>

          <div className="skills-grid">

            <div className="skill-card">
              <strong>Languages</strong>
              <span>Java</span>
              <span>JavaScript</span>
              <span>HTML</span>
              <span>CSS</span>
            </div>

            <div className="skill-card">
              <strong>Backend</strong>
              <span>Spring Boot</span>
              <span>Spring Security</span>
              <span>JPA / Hibernate</span>
              <span>REST APIs</span>
              <span>JWT Authentication</span>
            </div>

            <div className="skill-card">
              <strong>Frontend</strong>
              <span>React</span>
              <span>Vite</span>
              <span>Axios</span>
              <span>Responsive UI</span>
            </div>

            <div className="skill-card">
              <strong>DevOps & Infrastructure</strong>
              <span>PostgreSQL (Neon)</span>
              <span>Docker</span>
              <span>Render</span>
              <span>Vercel</span>
              <span>Git</span>
              <span>GitHub</span>
            </div>

          </div>
        </motion.section>

        {/* CONTACT */}
        <motion.section
          id="contact"
          className="section"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <h2>Contact</h2>

          <div className="contact-links">
            <a href="mailto:akshaykumar3573@gmail.com">
              akshaykumar3573@gmail.com
            </a>
            <a href="tel:9500836271">
              +91 9500836271
            </a>
            <a href="https://www.linkedin.com/in/akshay-kumar-5b71a3242/" target="_blank">
              LinkedIn
            </a>
            <a href="https://github.com/akshay3753" target="_blank">
              GitHub
            </a>
          </div>
        </motion.section>

        <footer>
          © 2026 Akshay Kumar — Backend Engineering & Secure Systems
        </footer>

      </div>
    </>
  );
}
