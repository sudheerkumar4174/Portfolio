import Navabar from "./components/Navabar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Timeline from "./components/Timeline";
export default function App() {
  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">

      {/* Background glow */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_30%,rgba(59,130,246,0.2),transparent)]"></div>
      <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_70%_70%,rgba(139,92,246,0.2),transparent)]"></div>

      <Navabar />
      <Hero />
      <About />
      <Timeline /> 
      <Projects />
      <Skills />
      <Contact />
    </div>
  );
}