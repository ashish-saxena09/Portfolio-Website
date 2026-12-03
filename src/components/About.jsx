import "./About.css";

function About() {
  return (
    <section className="about" id="about">
      <div className="about-heading">
        <p>GET TO KNOW ME</p>
        <h2>
          ABOUT <span>ME.</span>
        </h2>
      </div>

      <div className="about-container">
        <div className="about-image">
          <img src="/images/MyImage.png" alt="Ashish Saxena" />
        </div>

        <div className="about-content">
          <h3>
            Hello! I'm <span>Ashish Saxena</span>
          </h3>

          <p>
            I'm Ashish Saxena, an aspiring Full Stack Developer passionate about
            creating modern, responsive, and user-friendly web applications. My
            development journey started with a curiosity about how websites
            work, which gradually grew into an interest in building interactive
            and functional web experiences. I have developed a strong foundation
            in HTML, CSS, JavaScript, React.js, and Redux Toolkit, along with
            experience using Tailwind CSS to create clean and responsive
            interfaces. Currently, I'm expanding my knowledge of backend
            development with Node.js, Express.js, and MongoDB to become a
            well-rounded MERN Stack Developer. I enjoy solving problems,
            exploring new technologies, and turning ideas into real-world
            applications. My goal is to continuously improve my skills and
            contribute to meaningful projects as a Full Stack Developer.
          </p>

          <a
            href="/Ashish_Saxena_Resume.pdf"
            download="Ashish_Saxena_Resume.pdf"
            className="resume-btn"
          >
            Download Resume
          </a>
        </div>
      </div>
    </section>
  );
}

export default About;
