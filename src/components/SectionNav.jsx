import { useEffect, useState } from "react";
import { useOutletContext } from "react-router";
import { ArrowUp, ChevronUp, List, X } from "lucide-react";

export default function SectionNav({ items }) {
  const [activeSection, setActiveSection] = useState(items[0].id);
  const [showControls, setShowControls] = useState(false);
  const { openMenu, setOpenMenu } = useOutletContext();
  const isOpen = openMenu === "sections";

  // Affichage des commandes flottantes
  useEffect(() => {
    const handleScroll = () => {
      const shouldShow = window.scrollY > 150;

      setShowControls((previous) =>
        previous === shouldShow ? previous : shouldShow,
      );

      if (!shouldShow) {
        setOpenMenu(null);
      }
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [setOpenMenu]);

  // Détection de la section active
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visibleSections.length > 0) {
          const nextSection = visibleSections[0].target.id;

          setActiveSection((previous) =>
            previous === nextSection ? previous : nextSection,
          );
        }
      },
      {
        rootMargin: "-80px 0px -60% 0px",
        threshold: 0,
      },
    );

    items.forEach((item) => {
      const section = document.getElementById(item.id);

      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, [items.map((item) => item.id).join("|")]);

  const goToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

    setActiveSection(id);
    setOpenMenu(null);
  };

  return (
    <>
      {/* Navigation classique : ordinateur et haut de page mobile */}
      <nav
        aria-label="Sections"
        className="relative sm:sticky sm:top-0 z-40 w-full bg-[#F4F4ED]/95 border-b border-[#D8DDCE]"
      >
        <div className="relative max-w-6xl mx-auto px-2 sm:px-4 py-2 sm:py-3">
          {showControls && (
            <button
              onClick={() =>
                window.scrollTo({
                  top: 0,
                  behavior: "smooth",
                })
              }
              aria-label="Retour en haut"
              className="hidden sm:flex absolute right-4 bottom-3 p-2 rounded-full text-[#354B38] hover:bg-[#E7E8DC]"
            >
              <ArrowUp size={18} />
            </button>
          )}

          <div className="flex flex-wrap items-center justify-center gap-2">
            {items.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  goToSection(item.id);
                }}
                aria-current={
                  activeSection === item.id ? "location" : undefined
                }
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

      {/* Fond flouté lorsque les sections sont ouvertes */}
      {isOpen && showControls && (
        <button
          type="button"
          aria-label="Fermer la navigation des sections"
          onClick={() => setOpenMenu(null)}
          className="sm:hidden fixed inset-0 z-[50] bg-black/20 backdrop-blur-sm"
        />
      )}

      {/* Commandes flottantes mobiles */}
      <div
        className={`sm:hidden fixed left-4 right-4 z-[60] transition-all duration-300 ease-out ${
          showControls
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-8 pointer-events-none"
        }`}
        style={{
          bottom: "max(16px, env(safe-area-inset-bottom))",
        }}
      >
        {/* Panneau des sections */}
        {isOpen && (
          <div className="mb-3 max-h-[60vh] overflow-y-auto rounded-2xl border border-[#D8DDCE] bg-[#F4F4ED] p-3 shadow-xl">
            <div className="flex items-center justify-between mb-3 px-1">
              <p className="font-serif italic font-semibold text-[#354B38]">
                Sections
              </p>

              <button
                onClick={() => setOpenMenu(null)}
                aria-label="Fermer la navigation"
                className="p-2 rounded-full text-[#354B38] hover:bg-[#E7E8DC]"
              >
                <X size={20} />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-2">
              {items.map((item) => (
                <button
                  key={item.id}
                  onClick={() => goToSection(item.id)}
                  aria-current={
                    activeSection === item.id ? "location" : undefined
                  }
                  className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                    activeSection === item.id
                      ? "bg-[#354B38] text-white"
                      : "bg-white text-[#354B38] hover:bg-[#E7E8DC]"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Barre flottante */}
        <div className="flex items-center justify-between gap-3 rounded-full bg-[#354B38] p-2 shadow-lg">
          <button
            onClick={() => {
              setOpenMenu(openMenu === "sections" ? null : "sections");
            }}
            aria-expanded={isOpen}
            aria-label={
              isOpen ? "Fermer les sections" : "Afficher les sections"
            }
            className="flex flex-1 items-center justify-center gap-2 px-4 py-2 rounded-full text-white font-medium text-sm hover:bg-white/10 transition-colors"
          >
            {isOpen ? <X size={19} /> : <List size={19} />}

            {isOpen ? "Fermer" : "Sections"}

            <ChevronUp
              size={17}
              className={`transition-transform duration-300 ${
                isOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          <div className="w-px h-7 bg-white/30" />

          <button
            onClick={() => {
              setOpenMenu(null);
              window.scrollTo({
                top: 0,
                behavior: "smooth",
              });
            }}
            aria-label="Retour en haut de page"
            title="Retour en haut"
            className="flex items-center justify-center w-10 h-10 rounded-full bg-[#F4F4ED] text-[#354B38] hover:bg-[#E7E8DC] transition-colors"
          >
            <ArrowUp size={20} />
          </button>
        </div>
      </div>
    </>
  );
}
