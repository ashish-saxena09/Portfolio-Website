import { FaGithub, FaLinkedin, FaEnvelope, FaPhone } from "react-icons/fa";

import "./Contact.css";

function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact-heading">
        <p>HAVE A PROJECT IN MIND?</p>

        <h2>
          LET'S WORK
          <br />
          <span>TOGETHER.</span>
        </h2>
      </div>

      <div className="contact-content">
        <div className="contact-message">
          <h3>Get In Touch.</h3>

          <p>
            I'm always interested in learning about new opportunities,
            collaborating on projects and connecting with fellow developers.
          </p>

          <p>
            Feel free to reach out. Let's create something meaningful together.
          </p>
        </div>

        <div className="contact-links">
          <a
            href="https://mail.google.com/mail/?view=cm&to=saxenaashish5409@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaEnvelope />
            <span>Email Me</span>
            <span className="contact-arrow">↗</span>
          </a>

          <a href="tel:+919354360664" target="_blank">
            <FaPhone />
            <span>Call Me</span>
            <span className="contact-arrow">↗</span>
          </a>

          <a
            href="https://github.com/ashish-saxena09"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaGithub />
            <span>GitHub</span>
            <span className="contact-arrow">↗</span>
          </a>

          <a
            href="https://www.linkedin.com/in/ashish-saxena-852006454/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaLinkedin />
            <span>LinkedIn</span>
            <span className="contact-arrow">↗</span>
          </a>
        </div>
      </div>

      <footer className="contact-footer">
        <h3>AS.</h3>

        <p>Designed & Built by Ashish Saxena</p>

        <p>© 2026 Ashish Saxena. All Rights Reserved.</p>
      </footer>
    </section>
  );
}

export default Contact;
