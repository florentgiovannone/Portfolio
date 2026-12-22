import NavBar from "./components/NavBar";
import Hero from "./components/Hero";
import PipelineSection from "./components/PipelineSection";
import SsbtShowcase from "./components/SsbtShowcase";
import Numbers from "./components/Numbers";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experiences from "./components/Experiences";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <NavBar />
      <main id="main">
        <Hero />
        <PipelineSection />
        <SsbtShowcase />
        <Numbers />
        <Projects />
        <Experiences />
        <Skills />
        <Footer />
      </main>
    </>
  );
}

export default App;
