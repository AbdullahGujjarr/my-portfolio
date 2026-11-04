import FeaturedProject from "./FeaturedProject";
import SingleProject from "./SingleProject";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";
import { projects } from "../../data/projects";

const ProjectsMain = () => {
  return (
    <section id="projects" className="max-w-[1200px] mx-auto px-4 py-16 md:py-24">
      <SectionHeading eyebrow="Projects" title="Things I've built">
        From a real-time community platform to finance, health and real estate apps.
      </SectionHeading>

      <FeaturedProject />

      <Reveal className="mt-16 md:mt-20">
        <h3 className="text-2xl font-semibold">More projects</h3>
      </Reveal>
      <div className="mt-6 grid md:grid-cols-2 gap-5">
        {projects.map((project, index) => (
          <Reveal key={project.name} delay={(index % 2) * 0.08}>
            <SingleProject project={project} />
          </Reveal>
        ))}
      </div>
    </section>
  );
};

export default ProjectsMain;
