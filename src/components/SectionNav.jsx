import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export default function SectionNav({ items }) {
  const [activeSection, setActiveSection] = useState(items[0].id);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 150);
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visibleSections.length > 0) {
          setActiveSection(visibleSections[0].target.id);
        }
      },
      {
        rootMargin: "-140px 0px -60% 0px",
        threshold: 0,
      },
    );

    items.forEach((item) => {
      const section = document.getElementById(item.id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, [items]);

  return (
    <nav
      aria-label="Navigation dans la page"
      className="sticky top-0 z-40 w-full bg-[#F4F4ED]/95 backdrop-blur-sm border-b border-[#D8DDCE]"
    >
      <div className="relative max-w-6xl mx-auto px-2 sm:px-4 py-2 sm:py-3">
        <div className="flex flex-wrap items-center justify-center gap-2">
          {/* Flèche */}
          <div
            className={`absolute right-0 sm:right-4 bottom-2 transition-all duration-300 ease-in-out ${
              showBackToTop
                ? "opacity-100 translate-y-0 visible"
                : "opacity-0 translate-y-2 invisible pointer-events-none"
            }`}
          >
            <button
              onClick={() => {
                window.scrollTo({
                  top: 0,
                  behavior: "smooth",
                });
              }}
              aria-label="Retour en haut de page"
              title="Retour en haut"
              tabIndex={showBackToTop ? 0 : -1}
              className="flex items-center justify-center p-2 rounded-full text-[#354B38] hover:bg-[#E7E8DC] transition-colors cursor-pointer"
            >
              <ArrowUp size={18} strokeWidth={2} />
            </button>
          </div>

          {/* Btns */}
          {items.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();

                document.getElementById(item.id)?.scrollIntoView({
                  behavior: "smooth",
                  block: "start",
                });
              }}
              aria-current={activeSection === item.id ? "location" : undefined}
              className={`px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors text-center ${
                activeSection === item.id
                  ? "bg-[#354B38] text-white"
                  : "text-[#354B38] hover:bg-[#E7E8DC]"
              }`}
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
