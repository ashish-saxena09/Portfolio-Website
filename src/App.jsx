import About from "./components/About";
import Contact from "./components/Contact";
import Home from "./components/Home";
import JourneyEducation from "./components/JourneyEducation";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import TechStack from "./components/TechStack";
import ToolsMaster from "./components/ToolsMaster";

function App() {
  return (
    <>
      <Navbar />
      <Home />
      <About />
      <TechStack />
      <Projects />
      <JourneyEducation />
      <ToolsMaster />
      <Contact />
    </>
  );
}

export default App;
