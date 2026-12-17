import { motion } from "framer-motion";
import { FiArrowRight, FiDownload, FiGithub } from "react-icons/fi";
import { FaLinkedinIn } from "react-icons/fa";
import { fadeUp } from "../../framerMotion/variants";
import SmoothLink from "../ui/SmoothLink";

const highlights = [
  { value: "4", label: "Live projects" },
  { value: "MERN", label: "Core stack" },
  { value: "BSc", label: "Computer Science" },
];

const socialClass =
  "h-10 w-10 flex items-center justify-center rounded-full border border-line/15 text-ink/80 hover:text-ink hover:border-line/30 transition-colors duration-200";

const Item = ({ delay, children, className }) => (
  <motion.div variants={fadeUp(delay)} initial="hidden" animate="show" className={className}>
    {children}
  </motion.div>
);

const HeroText = () => {
  return (
    <div>
      <Item delay={0}>
        <p className="eyebrow">Full Stack Developer, Pakistan</p>
      </Item>

      <motion.h1
        variants={fadeUp(0.08)}
        initial="hidden"
        animate="show"
        className="mt-4 text-[2.75rem] sm:text-6xl lg:text-7xl font-bold leading-[1.02]"
      >
        Hi, I&apos;m Abdullah. I build web apps that{" "}
        <span className="text-accent">run in production.</span>
      </motion.h1>

      <Item delay={0.16}>
        <p className="mt-6 max-w-[520px] text-base md:text-lg text-muted leading-relaxed">
          I work across the MERN stack, from interfaces to APIs and databases. Recent
          projects include a shared finance app, face recognition attendance, an AI
          storytelling engine and a learning platform.
        </p>
      </Item>

      <Item delay={0.24} className="mt-8 flex flex-wrap items-center gap-3">
        <SmoothLink to="projects" className="btn-primary">
          See my work <FiArrowRight />
        </SmoothLink>
        <a href="/cv.pdf" download className="btn-ghost">
          Download CV <FiDownload />
        </a>
        <div className="flex gap-2">
          <a
            href="https://github.com/AbdullahGujjarr"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className={socialClass}
          >
            <FiGithub />
          </a>
          <a
            href="https://www.linkedin.com/in/abd-ullah-pk/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className={socialClass}
          >
            <FaLinkedinIn />
          </a>
        </div>
      </Item>

      <Item delay={0.32}>
        <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4 border-t border-line/10 pt-6 max-w-[520px]">
          {highlights.map((item) => (
            <div key={item.label}>
              <dd className="font-display text-2xl font-bold">{item.value}</dd>
              <dt className="text-sm text-muted">{item.label}</dt>
            </div>
          ))}
        </dl>
      </Item>
    </div>
  );
};

export default HeroText;
