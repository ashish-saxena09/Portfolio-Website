import "./JourneyEducation.css";

function JourneyEducation() {
  return (
    <section className="journey-education" id="journey">
      <div className="journey-heading">
        <p>MY BACKGROUND</p>
        <h2>
          MY <span>JOURNEY.</span>
        </h2>
        <p className="journey-subtitle">
          My professional experience, learning journey, education and continuous
          growth.
        </p>
      </div>

      {/* Experience */}

      <div className="journey-section">
        <h3 className="journey-category">
          <span>01</span> PROFESSIONAL EXPERIENCE
        </h3>

        <div className="timeline">
          <div className="timeline-item">
            <div className="timeline-date">3 MONTHS</div>

            <div className="timeline-content">
              <h4>Frontend Developer Intern</h4>

              <h5>
                <a
                  href="https://www.linkedin.com/company/divycoretechnologies/about/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="institution-link"
                >
                  DIVYCORE TECHNOLOGIES PVT. LTD. ↗
                </a>
              </h5>

              <p>
                Completed a 3-month remote internship as a Frontend Developer,
                gaining practical exposure to web development and user interface
                development in a professional environment.
              </p>

              <ul>
                <li>
                  Worked on developing and improving responsive user interfaces
                  for web applications.
                </li>

                <li>
                  Applied HTML, CSS and JavaScript concepts to build interactive
                  web components.
                </li>

                <li>
                  Focused on creating clean, user-friendly and visually
                  consistent layouts.
                </li>

                <li>
                  Practiced debugging and resolving frontend issues to improve
                  application functionality.
                </li>

                <li>
                  Gained practical exposure to frontend development workflows
                  and professional practices.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Training & Certifications */}

      <div className="journey-section">
        <h3 className="journey-category">
          <span>02</span> TRAINING & CERTIFICATIONS
        </h3>

        <div className="timeline">
          <div className="timeline-item">
            <div className="timeline-date">2026 – PRESENT</div>

            <div className="timeline-content">
              <h4>Full Stack Development Training</h4>

              <h5>
                <a
                  href="https://www.dice-academy.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="institution-link"
                >
                  DICE ACADEMY ↗
                </a>
              </h5>

              <p>
                Started my journey into web development with a passion for
                creating modern, responsive and user-friendly web applications.
                Currently expanding my skills in frontend and backend
                development.
              </p>

              <ul>
                <li>
                  Building responsive interfaces using HTML, CSS, JavaScript and
                  React.js.
                </li>

                <li>Managing application state using Redux Toolkit.</li>

                <li>Creating modern UI designs using Tailwind CSS.</li>

                <li>
                  Learning backend development with Node.js and Express.js.
                </li>

                <li>Exploring MongoDB for database management.</li>

                <li>
                  Developing practical projects to gain hands-on experience with
                  real-world applications.
                </li>
              </ul>
            </div>
          </div>

          {/* NIEV Personality Development Training */}

          <div className="timeline-item">
            <div className="timeline-date">2024</div>

            <div className="timeline-content">
              <h4>Personality Development Training</h4>

              <h5>
                <a
                  href="https://nievenglish.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="institution-link"
                >
                  NATIONAL INSTITUTE OF ENGLISH VISION (NIEV) ↗
                </a>
              </h5>

              <p>
                Completed a certificate course focused on personality
                development, English communication and professional skills. The
                training helped strengthen my confidence, communication
                abilities and overall personality.
              </p>

              <ul>
                <li>Improved English communication and verbal expression.</li>

                <li>Developed public speaking and presentation skills.</li>

                <li>
                  Practiced group discussions and interpersonal communication.
                </li>

                <li>
                  Learned body language and professional self-presentation.
                </li>

                <li>
                  Built confidence, personality and effective communication
                  skills.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Education */}

      <div className="journey-section education-section">
        <h3 className="journey-category">
          <span>03</span> EDUCATION
        </h3>

        <div className="timeline">
          {/* Graduation */}

          <div className="timeline-item">
            <div className="timeline-date">2023 – 2026</div>

            <div className="timeline-content">
              <h4>BA English Honours</h4>

              <h5>
                <a
                  href="https://www.du.ac.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="institution-link"
                >
                  UNIVERSITY OF DELHI ↗
                </a>
              </h5>

              <p>
                Pursued English Honours, developing strong communication,
                critical thinking and analytical skills. Participated in debates
                and public speaking activities, which helped build confidence
                and improve my ability to express ideas effectively.
              </p>

              <div className="education-score">CGPA: 7.5</div>
            </div>
          </div>

          {/* Senior Secondary Education */}

          <div className="timeline-item">
            <div className="timeline-date">2023</div>

            <div className="timeline-content">
              <h4>Senior Secondary Education</h4>

              <h5>
                <a
                  href="https://www.cbse.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="institution-link"
                >
                  CENTRAL BOARD OF SECONDARY EDUCATION (CBSE) ↗
                </a>
              </h5>

              <p>
                Completed my senior secondary education, building a strong
                academic foundation while developing discipline, curiosity and a
                continuous learning mindset.
              </p>

              <div className="education-score">Percentage: 76.67 %</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default JourneyEducation;
