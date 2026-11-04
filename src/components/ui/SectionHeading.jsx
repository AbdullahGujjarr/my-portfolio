import Reveal from "./Reveal";

const SectionHeading = ({ eyebrow, title, children }) => {
  return (
    <Reveal className="max-w-[640px]">
      <p className="eyebrow mb-3">{eyebrow}</p>
      <h2 className="text-4xl md:text-5xl font-bold leading-[1.05]">{title}</h2>
      {children && (
        <p className="mt-4 text-base md:text-lg text-muted leading-relaxed">
          {children}
        </p>
      )}
    </Reveal>
  );
};

export default SectionHeading;
