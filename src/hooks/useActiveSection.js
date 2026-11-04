import { useEffect, useState } from "react";

// Tracks which section crosses the middle of the viewport
const useActiveSection = (ids) => {
  const [active, setActive] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const { id } = entry.target;
          setActive((current) => {
            if (entry.isIntersecting) return id;
            return current === id ? "" : current;
          });
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );

    ids.forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, [ids]);

  return active;
};

export default useActiveSection;
