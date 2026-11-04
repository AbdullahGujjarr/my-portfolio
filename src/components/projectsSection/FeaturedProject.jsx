import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { FiArrowUpRight, FiCheck, FiMaximize2 } from "react-icons/fi";
import Lightbox from "../ui/Lightbox";
import Reveal from "../ui/Reveal";
import { pulse } from "../../data/projects";

const ROTATE_MS = 5000;

const FeaturedProject = () => {
  const [active, setActive] = useState(0);
  const [lightbox, setLightbox] = useState(null);
  const [paused, setPaused] = useState(false);
  const galleryRef = useRef(null);
  const inView = useInView(galleryRef, { amount: 0.4 });
  const reducedMotion = useReducedMotion();
  const screen = pulse.screens[active];

  useEffect(() => {
    if (!inView || paused || reducedMotion || lightbox !== null) return;

    const timer = setTimeout(
      () => setActive((current) => (current + 1) % pulse.screens.length),
      ROTATE_MS
    );
    return () => clearTimeout(timer);
  }, [active, inView, paused, reducedMotion, lightbox]);

  return (
    <article className="mt-10 card overflow-hidden">
      <Reveal className="p-6 md:p-10 grid lg:grid-cols-[1.1fr_0.9fr] gap-8 items-end">
        <div>
          <p className="eyebrow">Featured project, {pulse.year}</p>
          <h3 className="mt-3 text-4xl md:text-6xl font-bold">{pulse.name}</h3>
          <p className="mt-3 text-lg md:text-xl font-medium">{pulse.tagline}</p>
          <p className="mt-4 text-muted leading-relaxed">{pulse.summary}</p>
          <a
            href={pulse.link}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary mt-6"
          >
            Visit live site <FiArrowUpRight />
          </a>
        </div>

        <dl className="grid grid-cols-2 gap-3">
          {pulse.stats.map((stat) => (
            <div key={stat.label} className="rounded-2xl bg-raised/60 border border-line/10 p-4">
              <dd className="font-display text-3xl font-bold">{stat.value}</dd>
              <dt className="mt-1 text-sm text-muted">{stat.label}</dt>
            </div>
          ))}
        </dl>
      </Reveal>

      <div
        ref={galleryRef}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="px-4 md:px-10"
      >
        <Reveal>
          <div className="rounded-2xl border border-line/10 bg-raised overflow-hidden shadow-lift">
            <div className="flex items-center gap-3 px-4 py-2.5 border-b border-line/10">
              <div className="flex gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-line/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-line/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-line/20" />
              </div>
              <p className="flex-1 truncate rounded-full bg-bg/60 px-3 py-1 font-mono text-xs text-muted">
                pulse-4mcr.onrender.com{screen.path}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setLightbox(active)}
              aria-label={`View larger: ${screen.caption}`}
              className="group relative block w-full aspect-[16/10] overflow-hidden bg-bg"
            >
              <AnimatePresence initial={false}>
                <motion.img
                  key={screen.src}
                  src={screen.src}
                  alt={screen.alt}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="absolute inset-0 w-full h-full object-cover object-top"
                />
              </AnimatePresence>
              <span className="absolute top-3 right-3 h-9 w-9 flex items-center justify-center rounded-full bg-black/60 text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                <FiMaximize2 />
              </span>
            </button>
          </div>

          <p aria-live="polite" className="mt-4 text-sm text-muted min-h-[2.5rem] md:min-h-0">
            {screen.caption}
          </p>

          <div className="mt-3 flex gap-2 overflow-x-auto pb-2" role="group" aria-label="Choose a screenshot">
            {pulse.screens.map((item, index) => (
              <button
                key={item.src}
                type="button"
                onClick={() => setActive(index)}
                aria-pressed={index === active}
                className={`flex-shrink-0 rounded-full px-4 py-1.5 text-sm font-medium border transition-colors duration-200 ${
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
      </div>

      <div className="p-6 md:p-10 grid lg:grid-cols-[1.5fr_1fr] gap-10">
        <Reveal>
          <h4 className="text-xl font-semibold">What it does</h4>
          <ul className="mt-5 grid sm:grid-cols-2 gap-x-8 gap-y-5">
            {pulse.features.map((feature) => (
              <li key={feature.title}>
                <p className="font-semibold">{feature.title}</p>
                <p className="mt-1 text-sm text-muted leading-relaxed">{feature.text}</p>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1} className="flex gap-6 flex-col sm:flex-row lg:flex-col">
          <div className="flex-1">
            <h4 className="text-xl font-semibold">How it&apos;s built</h4>
            <ul className="mt-5 flex flex-wrap gap-1.5">
              {pulse.stack.map((tech) => (
                <li key={tech} className="chip">
                  {tech}
                </li>
              ))}
            </ul>
            <ul className="mt-5 space-y-3">
              {pulse.engineering.map((note) => (
                <li key={note} className="flex gap-2 text-sm text-muted leading-relaxed">
                  <FiCheck className="mt-1 flex-shrink-0 text-cyan" />
                  {note}
                </li>
              ))}
            </ul>
          </div>

          <img
            src={pulse.mobile.src}
            alt={pulse.mobile.alt}
            width={560}
            height={1212}
            loading="lazy"
            className="w-[180px] h-auto self-center rounded-[1.75rem] border-4 border-raised shadow-lift"
          />
        </Reveal>
      </div>

      <Lightbox
        images={pulse.screens}
        index={lightbox}
        onChange={setLightbox}
        onClose={() => setLightbox(null)}
      />
    </article>
  );
};

export default FeaturedProject;
