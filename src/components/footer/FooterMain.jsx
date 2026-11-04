import { FiArrowUp } from "react-icons/fi";
import SmoothLink from "../ui/SmoothLink";

const footerLinks = [
  { name: "About", section: "about" },
  { name: "Skills", section: "skills" },
  { name: "Projects", section: "projects" },
  { name: "Contact", section: "contact" },
];

const FooterMain = () => {
  return (
    <footer className="border-t border-line/10">
      <div className="max-w-[1200px] mx-auto px-4 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-muted">
          © {new Date().getFullYear()} Abdullah. All rights reserved.
        </p>
        <ul className="flex flex-wrap justify-center gap-5 text-sm text-muted">
          {footerLinks.map((item) => (
            <li key={item.section}>
              <SmoothLink to={item.section} className="hover:text-ink transition-colors duration-200">
                {item.name}
              </SmoothLink>
            </li>
          ))}
        </ul>
        <SmoothLink to="main" className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-ink transition-colors duration-200">
          Back to top <FiArrowUp />
        </SmoothLink>
      </div>
    </footer>
  );
};

export default FooterMain;
