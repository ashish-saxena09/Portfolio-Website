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
          My learning journey, education and continuous growth.
        </p>
      </div>

      {/* Full Stack Journey */}

      <div className="journey-section">
        <h3 className="journey-category">
          <span>01</span> TRAINING & EDUCATION
        </h3>

        <div className="timeline">
          <div className="timeline-item">
            <div className="timeline-date">2026 – PRESENT</div>

            <div className="timeline-content">
              <h4>Full Stack Development Training</h4>

              <h5>DICE ACADEMY</h5>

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
        </div>
      </div>

      {/* Education */}

      <div className="journey-section education-section">
        <h3 className="journey-category">
          <span>02</span> EDUCATION
        </h3>

        <div className="timeline">
          {/* Graduation */}

          <div className="timeline-item">
            <div className="timeline-date">2023 – 2026</div>

            <div className="timeline-content">
              <h4>BA English Honours</h4>

              <h5>UNIVERSITY OF DELHI</h5>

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

              <h5>CENTRAL BOARD OF SECONDARY EDUCATION (CBSE)</h5>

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
