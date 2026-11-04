const items = [
  "React",
  "Next.js",
  "Node.js",
  "Express",
  "MongoDB",
  "TypeScript",
  "Tailwind CSS",
  "Socket.IO",
  "REST APIs",
];

const SubHeroMain = () => {
  return (
    <div aria-hidden="true" className="edge-fade border-y border-line/10 py-4 overflow-hidden">
      <div className="animate-marquee flex w-max">
        {[...items, ...items].map((item, i) => (
          <span key={i} className="flex items-center gap-8 pr-8 font-mono text-sm text-muted">
            {item}
            <span className="h-1 w-1 rounded-full bg-accent" />
          </span>
        ))}
      </div>
    </div>
  );
};

export default SubHeroMain;
