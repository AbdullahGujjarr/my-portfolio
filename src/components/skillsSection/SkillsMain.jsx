import { FaCss3Alt, FaGitAlt, FaHtml5, FaNodeJs, FaReact } from "react-icons/fa";
import { FiLayout, FiServer, FiDatabase, FiTool, FiTerminal } from "react-icons/fi";
import { IoLogoJavascript } from "react-icons/io";
import { RiTailwindCssFill } from "react-icons/ri";
import {
  SiCplusplus,
  SiExpress,
  SiMongodb,
  SiNextdotjs,
  SiSocketdotio,
  SiTypescript,
  SiVercel,
} from "react-icons/si";
import { TbApi } from "react-icons/tb";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

const groups = [
  {
    title: "Frontend",
    icon: FiLayout,
    wide: true,
    skills: [
      { name: "React", icon: FaReact },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "JavaScript", icon: IoLogoJavascript },
      { name: "TypeScript", icon: SiTypescript },
      { name: "Tailwind CSS", icon: RiTailwindCssFill },
      { name: "HTML", icon: FaHtml5 },
      { name: "CSS", icon: FaCss3Alt },
    ],
  },
  {
    title: "Backend",
    icon: FiServer,
    skills: [
      { name: "Node.js", icon: FaNodeJs },
      { name: "Express", icon: SiExpress },
      { name: "Socket.IO", icon: SiSocketdotio },
      { name: "REST APIs", icon: TbApi },
    ],
  },
  {
    title: "Databases",
    icon: FiDatabase,
    skills: [
      { name: "MongoDB", icon: SiMongodb },
      { name: "SQL", icon: FiDatabase },
    ],
  },
  {
    title: "Tools and more",
    icon: FiTool,
    wide: true,
    skills: [
      { name: "Git", icon: FaGitAlt },
      { name: "Command line", icon: FiTerminal },
      { name: "Vercel", icon: SiVercel },
      { name: "C++", icon: SiCplusplus },
    ],
  },
];

const SkillsMain = () => {
  return (
    <section id="skills" className="max-w-[1200px] mx-auto px-4 py-16 md:py-24">
      <SectionHeading eyebrow="Skills" title="The tools I build with">
        A full stack toolkit for taking a product from first screen to live deployment.
      </SectionHeading>

      <div className="mt-10 grid md:grid-cols-3 gap-4">
        {groups.map((group, index) => (
          <Reveal
            key={group.title}
            delay={index * 0.06}
            className={group.wide ? "md:col-span-2" : ""}
          >
            <div className="card h-full p-6 transition-colors duration-300 hover:border-line/20">
              <div className="flex items-center gap-2">
                <group.icon className="text-accent" />
                <h3 className="text-lg font-semibold">{group.title}</h3>
              </div>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li key={skill.name} className="chip !text-sm !py-1.5">
                    <skill.icon className="text-cyan" aria-hidden="true" />
                    {skill.name}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
};

export default SkillsMain;
