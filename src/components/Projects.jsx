import { FaGithub } from "react-icons/fa";
import "./Projects.css";

function Projects() {
  return (
    <section className="projects" id="projects">
      <div className="projects-heading">
        <p>SELECTED WORK</p>
        <h2>
          MY <span>PROJECTS.</span>
        </h2>
        <p className="projects-subtitle">
          Things I've built while learning and exploring web development.
        </p>
      </div>

      <div className="project-container">
        <div className="project-number">
          <span>01</span>
          <span>FEATURED PROJECT</span>
        </div>

        <div className="project-preview">
          <div className="preview-top">
            <span></span>
            <span></span>
            <span></span>
          </div>

          <iframe
            src="https://ola-clone-project-iota.vercel.app/"
            title="OLA Clone Project Preview"
            loading="lazy"
          ></iframe>
        </div>

        <div className="project-details">
          <div>
            <p className="project-category">REACT.JS / FRONTEND DEVELOPMENT</p>

            <h3>
              OLA Electric <span>Clone.</span>
            </h3>

            <p className="project-description">
              Developed a frontend clone of the OLA website as part of a
              collaborative development project using React.js. The project
              focuses on recreating the user interface and browsing experience
              of OLA's electric scooter website, with particular attention to
              the OLA S1 X product page. Key Learning: React component
              architecture, collaborative development, responsive design, and
              working with Git and GitHub for version control.
            </p>

            <div className="project-tech">
              <span>React.js</span>
              <span>JavaScript</span>
              <span>HTML5</span>
              <span>CSS3</span>
            </div>
          </div>

          <div className="project-actions">
            <a
              href="https://ola-clone-project-iota.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="project-link project-link-primary"
            >
              VIEW LIVE PROJECT ↗
            </a>

            <a
              href="https://github.com/Vasu0724/OLA_clone_project"
              target="_blank"
              rel="noopener noreferrer"
              className="project-link project-link-secondary"
            >
              <FaGithub />
              <span>SOURCE CODE ↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Projects;
