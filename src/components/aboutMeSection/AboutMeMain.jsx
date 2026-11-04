import { FiBookOpen, FiGlobe, FiHeart, FiMapPin } from "react-icons/fi";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

const facts = [
  { icon: FiBookOpen, label: "Education", value: "BSc Computer Science, University of Narowal" },
  { icon: FiMapPin, label: "Based in", value: "Shakargarh, Pakistan" },
  { icon: FiGlobe, label: "Languages", value: "Urdu (native), English (advanced)" },
  { icon: FiHeart, label: "Outside code", value: "Cricket, video games and reading" },
];

const AboutMeMain = () => {
  return (
    <section id="about" className="max-w-[1200px] mx-auto px-4 py-16 md:py-24">
      <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        <div>
          <SectionHeading eyebrow="About" title="Clean code, real products">
            I&apos;m a full stack web developer who builds projects with the MERN stack
            and Tailwind CSS, from the interface through to API design, databases and
            scalable server-side code.
          </SectionHeading>

          <Reveal delay={0.1}>
            <p className="mt-4 text-base md:text-lg text-muted leading-relaxed">
              I care about clean, efficient code and reliable software that gives people
              real value. I finished my Computer Science degree in 2025, and I keep
              learning by shipping real projects.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <dl className="grid sm:grid-cols-2 gap-3">
            {facts.map((fact) => (
              <div key={fact.label} className="card p-5">
                <fact.icon className="text-xl text-accent" />
                <dt className="mt-3 text-sm text-muted">{fact.label}</dt>
                <dd className="mt-0.5 font-medium">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
};

export default AboutMeMain;
