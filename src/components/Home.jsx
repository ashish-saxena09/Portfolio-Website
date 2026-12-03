import "./Home.css";

function Home() {
  return (
    <section className="home" id="home">
      <nav className="navbar">
        <h2 className="logo">AS.</h2>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <div className="home-content">
        <div className="intro-line">
          <p>Hi! I am</p>
          <span></span>
        </div>

        <h1 className="home-name">Ashish Saxena</h1>

        <div className="developer-title">
          <span>A FULL STACK</span>
          <h2>DEVELOPER</h2>
        </div>

        <p className="home-description">
          I build modern, responsive and interactive web applications.
        </p>

        <a href="#about" className="scroll-link">
          SCROLL TO EXPLORE ↓
        </a>
      </div>
    </section>
  );
}

export default Home;
