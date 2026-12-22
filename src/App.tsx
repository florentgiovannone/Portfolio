import NavBar from "./components/NavBar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Approach from "./components/Approach";
import Numbers from "./components/Numbers";
import Experiences from "./components/Experiences";
import BeforeSoftware from "./components/BeforeSoftware";
import Skills from "./components/Skills";
import Footer from "./components/Footer";
import { useScrollLight } from "./hooks/useScrollLight";

function App() {
  useScrollLight();

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <NavBar />
      <main id="main">
        <Hero />
        <Projects />
        <Approach />
        <Numbers />
        <Experiences />
        <BeforeSoftware />
        <Skills />
        <Footer />
      </main>
    </>
  );
}

export default App;
