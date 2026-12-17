import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiArrowUpRight, FiGithub, FiMaximize2 } from "react-icons/fi";
import Lightbox from "../ui/Lightbox";
import Reveal from "../ui/Reveal";

const ProjectShowcase = ({ project, flipped }) => {
  const [active, setActive] = useState(0);
  const [lightbox, setLightbox] = useState(null);
  const { name, category, tagline, summary, link, source, screens, features, stack } = project;
  const screen = screens[active];

  return (
    <article id={project.slug} className="card overflow-hidden p-5 md:p-8 lg:p-10">
      <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        <Reveal className={`min-w-0 lg:col-span-7 ${flipped ? "lg:order-2" : ""}`}>
          <div className="rounded-2xl border border-line/10 bg-raised overflow-hidden shadow-lift">
            <div className="flex items-center gap-3 px-4 py-2.5 border-b border-line/10">
              <div className="flex gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-line/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-line/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-line/20" />
              </div>
              <p className="flex-1 truncate rounded-full bg-bg/60 px-3 py-1 font-mono text-xs text-muted">
                {new URL(link).host}
                {screen.path}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setLightbox(active)}
              aria-label={`View larger: ${screen.caption}`}
              className="group relative block w-full aspect-[1536/738] overflow-hidden bg-bg"
            >
              <AnimatePresence initial={false}>
                <motion.img
                  key={screen.src}
                  src={screen.src}
                  alt={screen.alt}
                  loading="lazy"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className="absolute inset-0 w-full h-full object-cover object-top"
                />
              </AnimatePresence>
              <span className="absolute top-3 right-3 h-9 w-9 flex items-center justify-center rounded-full bg-black/60 text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                <FiMaximize2 />
              </span>
            </button>
          </div>

          <p aria-live="polite" className="mt-4 text-sm text-muted min-h-[2.5rem]">
            {screen.caption}
          </p>

          <div
            className="mt-2 flex flex-wrap gap-2"
            role="group"
            aria-label={`Choose a ${name} screenshot`}
          >
            {screens.map((item, index) => (
              <button
                key={item.src}
                type="button"
                onClick={() => setActive(index)}
                aria-pressed={index === active}
                className={`rounded-full px-3.5 py-1.5 text-sm font-medium border transition-colors duration-200 ${
                  index === active
                    ? "bg-ink text-bg border-ink"
                    : "border-line/15 text-muted hover:text-ink hover:border-line/30"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.08} className="min-w-0 lg:col-span-5">
          <p className="eyebrow">{category}</p>
          <h3 className="mt-3 text-3xl md:text-5xl font-bold">{name}</h3>
          <p className="mt-3 text-lg font-medium">{tagline}</p>
          <p className="mt-3 text-muted leading-relaxed">{summary}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={link} target="_blank" rel="noopener noreferrer" className="btn-primary">
              Visit live site <FiArrowUpRight />
            </a>
            <a href={source} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              Source code <FiGithub />
            </a>
          </div>
        </Reveal>
      </div>

      <Reveal className="mt-8 md:mt-10 border-t border-line/10 pt-8">
        <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-5">
          {features.map((feature) => (
            <li key={feature.title}>
              <p className="font-semibold">{feature.title}</p>
              <p className="mt-1 text-sm text-muted leading-relaxed">{feature.text}</p>
            </li>
          ))}
        </ul>
        <ul aria-label={`${name} tech stack`} className="mt-7 flex flex-wrap gap-1.5">
          {stack.map((tech) => (
            <li key={tech} className="chip">
              {tech}
            </li>
          ))}
        </ul>
      </Reveal>

      <Lightbox
        images={screens}
        index={lightbox}
        onChange={setLightbox}
        onClose={() => setLightbox(null)}
      />
    </article>
  );
};

export default ProjectShowcase;
