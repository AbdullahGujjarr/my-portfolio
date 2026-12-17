import ProjectShowcase from "./ProjectShowcase";
import SectionHeading from "../ui/SectionHeading";
import { projects } from "../../data/projects";

const ProjectsMain = () => {
  return (
    <section id="projects" className="max-w-[1200px] mx-auto px-4 py-16 md:py-24">
      <SectionHeading eyebrow="Projects" title="Things I've built">
        Four live products covering finance, computer vision, AI storytelling and learning.
      </SectionHeading>

      <div className="mt-10 space-y-6 md:space-y-10">
        {projects.map((project, index) => (
          <ProjectShowcase key={project.slug} project={project} flipped={index % 2 === 1} />
        ))}
      </div>
    </section>
  );
};

export default ProjectsMain;
