import { FiArrowUpRight } from "react-icons/fi";

const SingleProject = ({ project }) => {
  const { name, year, image, description, tags, link } = project;

  return (
    <article className="group card relative h-full overflow-hidden transition-[transform,border-color] duration-300 ease-out hover:-translate-y-1 hover:border-line/20">
      <div className="aspect-[16/10] overflow-hidden bg-raised border-b border-line/10">
        <img
          src={image}
          alt={`${name} screenshot`}
          width={1000}
          height={625}
          loading="lazy"
          className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>

      <div className="p-5 md:p-6">
        <div className="flex items-baseline justify-between gap-4">
          <h4 className="font-display text-xl font-semibold">
            {link ? (
              <a
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 after:absolute after:inset-0"
              >
                {name}
                <FiArrowUpRight className="text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            ) : (
              name
            )}
          </h4>
          <span className="flex-shrink-0 font-mono text-xs text-muted">{year}</span>
        </div>
        <p className="mt-2 text-sm text-muted leading-relaxed">{description}</p>
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <li key={tag} className="chip">
              {tag}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
};

export default SingleProject;
