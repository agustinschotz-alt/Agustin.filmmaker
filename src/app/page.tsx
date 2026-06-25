import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import ProjectSection from "@/components/ProjectSection";
import About from "@/components/About";
import Footer from "@/components/Footer";
import { projects } from "@/lib/projects";

export default function Home() {
  return (
    <main className="relative">
      <Nav />
      <Hero />
      <div id="work">
        {projects.map((project, index) => (
          <ProjectSection key={project.slug} project={project} index={index} />
        ))}
      </div>
      <div className="h-24 md:h-32 bg-black" />
      <About />
      <Footer />
    </main>
  );
}
