import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AnimatePresence, motion } from "framer-motion";
import { FiDownload, FiMenu, FiX } from "react-icons/fi";
import { closeMenu, toggleMenu } from "../../state/menuSlice";
import useActiveSection from "../../hooks/useActiveSection";
import SmoothLink from "../ui/SmoothLink";
import ThemeToggle from "../ui/ThemeToggle";
import { easeOut } from "../../framerMotion/variants";

const links = [
  { label: "About", section: "about" },
  { label: "Skills", section: "skills" },
  { label: "Projects", section: "projects" },
  { label: "Journey", section: "journey" },
  { label: "Contact", section: "contact" },
];

const sectionIds = links.map((link) => link.section);

const NavbarMain = () => {
  const dispatch = useDispatch();
  const menuOpen = useSelector((state) => state.menu.menuOpen);
  const active = useActiveSection(sectionIds);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => dispatch(closeMenu());

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 pt-3">
      <nav aria-label="Main" className="max-w-[1200px] mx-auto">
        <div
          className={`flex items-center justify-between rounded-full border pl-5 pr-2 py-2 transition-[background-color,border-color,box-shadow] duration-300 ${
            scrolled || menuOpen
              ? "border-line/10 bg-surface/80 shadow-card backdrop-blur-md"
              : "border-transparent bg-transparent"
          }`}
        >
          <SmoothLink to="main" className="font-display text-lg font-bold">
            Abdullah<span className="text-accent">.</span>
          </SmoothLink>

          <ul className="hidden lg:flex items-center gap-1">
            {links.map((link) => (
              <li key={link.section} className="relative">
                <SmoothLink
                  to={link.section}
                  aria-current={active === link.section ? "true" : undefined}
                  className={`relative z-10 block px-4 py-1.5 text-sm font-medium transition-colors duration-200 ${
                    active === link.section ? "text-ink" : "text-muted hover:text-ink"
                  }`}
                >
                  {link.label}
                </SmoothLink>
                {active === link.section && (
                  <motion.span
                    layoutId="nav-active"
                    transition={{ type: "spring", stiffness: 380, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-line/10"
                  />
                )}
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1">
            <ThemeToggle />
            <a href="/cv.pdf" download className="btn-primary hidden lg:inline-flex ml-1 !py-2">
              Download CV <FiDownload />
            </a>
            <button
              type="button"
              onClick={() => dispatch(toggleMenu())}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className="lg:hidden h-9 w-9 flex items-center justify-center rounded-full text-lg text-ink hover:bg-line/10 transition-colors duration-200"
            >
              {menuOpen ? <FiX /> : <FiMenu />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: easeOut }}
              className="lg:hidden mt-2 rounded-3xl border border-line/10 bg-surface/95 p-3 shadow-lift backdrop-blur-md"
            >
              <ul>
                {links.map((link) => (
                  <li key={link.section}>
                    <SmoothLink
                      to={link.section}
                      onClick={close}
                      className="block rounded-2xl px-4 py-3 font-medium hover:bg-line/5 transition-colors duration-200"
                    >
                      {link.label}
                    </SmoothLink>
                  </li>
                ))}
              </ul>
              <a href="/cv.pdf" download onClick={close} className="btn-primary w-full mt-2">
                Download CV <FiDownload />
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
};

export default NavbarMain;
