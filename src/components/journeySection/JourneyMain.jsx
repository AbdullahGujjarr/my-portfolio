import { FiAward } from "react-icons/fi";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

const education = [
  {
    title: "BSc Computer Science",
    place: "University of Narowal",
    date: "2021 to 2025",
  },
  {
    title: "Intermediate, Pre-Engineering",
    place: "Government Degree College, Shakargarh",
    date: "2018 to 2020",
  },
  {
    title: "Matriculation, Science",
    place: "Unique Boys Higher Secondary School, Shakargarh",
    date: "2016 to 2018",
  },
];

const certificates = [
  { title: "Full Stack Web Development", issuer: "Dr. Angela Yu" },
  { title: "Freelancer Certificate", issuer: "DigiSkills" },
  { title: "Food Delivery Project", issuer: "GreatStack" },
];

const JourneyMain = () => {
  return (
    <section id="journey" className="max-w-[1200px] mx-auto px-4 py-16 md:py-24">
      <SectionHeading eyebrow="Journey" title="Education and achievements" />

      <div className="mt-10 grid lg:grid-cols-2 gap-10 lg:gap-16">
        <Reveal>
          <h3 className="text-xl font-semibold">Education</h3>
          <ol className="mt-6 border-l border-line/15">
            {education.map((item) => (
              <li key={item.title} className="relative pl-6 pb-8 last:pb-0">
                <span className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-accent" />
                <p className="font-mono text-xs text-muted">{item.date}</p>
                <p className="mt-1 font-semibold">{item.title}</p>
                <p className="mt-0.5 text-sm text-muted">{item.place}</p>
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal delay={0.1} className="space-y-4">
          <div className="card p-6">
            <div className="flex items-center gap-2">
              <FiAward className="text-accent" />
              <h3 className="text-lg font-semibold">First place, C++ programming</h3>
            </div>
            <p className="mt-2 text-sm text-muted leading-relaxed">
              Won first place and prize money for solving multiple C++ programming problems
              in my first year of university.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="text-lg font-semibold">Certifications</h3>
            <ul className="mt-3 divide-y divide-line/10">
              {certificates.map((item) => (
                <li key={item.title} className="flex items-baseline justify-between gap-4 py-2.5 last:pb-0">
                  <span className="text-sm font-medium">{item.title}</span>
                  <span className="flex-shrink-0 text-xs text-muted">{item.issuer}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default JourneyMain;
