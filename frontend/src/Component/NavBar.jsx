import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

const homeSections = [
  { id: "top", label: "Home" },
  { id: "collections", label: "Collections" },
  { id: "about", label: "About" },
  { id: "shopping-guide", label: "Shopping Guide" },
];

const Navbar = () => {
  const headerRef = useRef(null);
  const [activeSection, setActiveSection] = useState("top");

  useEffect(() => {
    const sections = homeSections
      .slice(1)
      .map(({ id }) => document.getElementById(id))
      .filter(Boolean);

    function updateActiveSection() {
      const headerBottom = headerRef.current?.getBoundingClientRect().bottom ?? 0;
      const readingLine = headerBottom + window.innerHeight * 0.2;
      let current = "top";

      for (const section of sections) {
        if (section.getBoundingClientRect().top <= readingLine) {
          current = section.id;
        }
      }

      const atPageEnd =
        window.scrollY > 0 &&
        window.scrollY + window.innerHeight >=
          document.documentElement.scrollHeight - 2;

      if (atPageEnd && sections.length > 0) {
        current = sections[sections.length - 1].id;
      }

      setActiveSection(current);
    }

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 border-b border-[#e4cbbb] bg-[#fff8ec]"
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-3 sm:px-8">
        <a
          href="#top"
          className="flex items-center gap-3 font-serif text-xl font-bold"
        >
          <span
            aria-hidden="true"
            className="grid size-10 shrink-0 place-items-center rounded-full bg-[#842849] text-xl text-white"
          >
            ✿
          </span>
          Sri Basava Textiles
        </a>

        <nav
          aria-label="Main navigation"
          className="flex min-w-0 max-w-full items-center gap-1 overflow-x-auto py-1 text-sm font-semibold sm:gap-2"
        >
          {homeSections.map(({ id, label }) => {
            const isActive = activeSection === id;

            return (
              <a
                key={id}
                href={`#${id}`}
                aria-current={isActive ? "location" : undefined}
                className={`shrink-0 rounded-full px-3 py-2 transition-colors focus-visible:outline-2 focus-visible:outline-[#842849] ${
                  isActive
                    ? "bg-[#842849] text-white"
                    : "text-[#362019] hover:bg-[#f8ded8] hover:text-[#842849]"
                }`}
              >
                {label}
              </a>
            );
          })}

          <Link
            to="/products"
            className="shrink-0 rounded-full border border-[#842849] px-4 py-2 text-[#842849] hover:bg-[#f8ded8]"
          >
            Products
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;