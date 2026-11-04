import { scrollToSection } from "../../lib/smoothScroll";

const SmoothLink = ({ to, onClick, children, ...props }) => {
  const handleClick = (e) => {
    e.preventDefault();
    scrollToSection(to);
    window.history.replaceState(null, "", `#${to}`);
    onClick?.();
  };

  return (
    <a href={`#${to}`} onClick={handleClick} {...props}>
      {children}
    </a>
  );
};

export default SmoothLink;
