import About from "../components/about";
import Contact from "../components/contact";
import Projects from "../components/projects";
import Section from "../components/section";
import Skills from "../components/skills";

export default function HomePage() {
  return (
    <div className="pt-36">
      <Section />
      <About />
      <Skills />
      <Projects />
      <Contact />
    </div>
  );
}
