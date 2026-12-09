import { useEffect, useState } from "react";
import NavButton from "./NavButton";
import { ArrowUp, ChevronUp, List, X } from "lucide-react";
import { useSections } from "../contexts/SectionContext";

export default function SectionNav({ openMenu, setOpenMenu }) {
  const { sections: items } = useSections();
  const hasSections = items.length > 0;

  const [activeSection, setActiveSection] = useState(items[0]?.id ?? null);
  const [showControls, setShowControls] = useState(false);

  const isOpen = openMenu === "sections";

  // Réinitialisation de la section active
  useEffect(() => {
    setActiveSection(items[0]?.id ?? null);
  }, [items]);

  // Gestion des commandes flottantes mobiles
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
    if (!hasSections) return;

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
  }, [items, hasSections]);

  // Retour en haut
  const goToTop = () => {
    setOpenMenu(null);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Navigation vers une section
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
      {/* Navigation secondaire desktop */}
      {hasSections && (
        <nav
          aria-label="Navigation des sections"
          className="
            hidden sm:block sticky top-[52px] z-40 w-full
            bg-[#F4F4ED]/95
            border-b border-[#D8DDCE]
            shadow-xl
          "
        >
          <div className="relative max-w-6xl mx-auto px-2 sm:px-4 py-2 sm:py-3">
            <div className="flex flex-wrap items-center justify-center gap-2">
              {items.map((item) => (
                <NavButton
                  key={item.id}
                  active={activeSection === item.id}
                  size="desktop"
                  variant="desktop"
                  as="a"
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    goToSection(item.id);
                  }}
                  aria-current={
                    activeSection === item.id ? "location" : undefined
                  }
                >
                  {item.label}
                </NavButton>
              ))}
            </div>
          </div>
        </nav>
      )}

      {/* Fond flouté mobile */}
      {hasSections && isOpen && showControls && (
        <div
          aria-hidden="true"
          onClick={() => setOpenMenu(null)}
          className="sm:hidden fixed inset-0 z-[50] bg-black/20 backdrop-blur-sm"
        />
      )}

      {/* Navigation flottante mobile */}
      <div
        className={`
          sm:hidden fixed left-4 right-4 z-[60]
          transition-all duration-300 ease-out
          ${
            showControls
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-8 pointer-events-none"
          }
        `}
        style={{
          bottom: "max(16px, env(safe-area-inset-bottom))",
        }}
      >
        {/* Menu des sections */}
        {hasSections && isOpen && (
          <div
            className="
            mb-3 max-h-[60vh] overflow-y-auto
            rounded-2xl border border-[#D8DDCE]
            bg-[#F4F4ED] p-3 shadow-xl
          "
          >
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
                <NavButton
                  key={item.id}
                  active={activeSection === item.id}
                  onClick={() => goToSection(item.id)}
                  aria-current={
                    activeSection === item.id ? "location" : undefined
                  }
                  className="w-full"
                >
                  {item.label}
                </NavButton>
              ))}
            </div>
          </div>
        )}

        {/* Barre flottante */}
        <div
          className="
          flex items-center justify-between gap-3
          rounded-full bg-[#354B38] p-2 shadow-lg
        "
        >
          <button
            onClick={() => {
              if (!hasSections) {
                goToTop();
                return;
              }

              setOpenMenu(isOpen ? null : "sections");
            }}
            aria-expanded={hasSections ? isOpen : undefined}
            aria-label={
              hasSections
                ? isOpen
                  ? "Fermer les sections"
                  : "Afficher les sections"
                : "Retour en haut de page"
            }
            className="
              flex flex-1 items-center justify-center gap-2
              px-4 py-2 rounded-full
              text-white font-medium text-sm
              hover:bg-white/10 transition-colors
            "
          >
            {hasSections ? (
              <>
                {isOpen ? <X size={19} /> : <List size={19} />}

                {isOpen ? "Fermer" : "Sections"}

                <ChevronUp
                  size={17}
                  className={`
                    transition-transform duration-300
                    ${isOpen ? "rotate-180" : ""}
                  `}
                />
              </>
            ) : (
              <>
                <ArrowUp size={19} />
                Haut de page
              </>
            )}
          </button>

          <div className="w-px h-7 bg-white/30" />

          <button
            onClick={goToTop}
            aria-label="Retour en haut de page"
            title="Retour en haut"
            className="
              flex items-center justify-center
              w-10 h-10 rounded-full
              bg-[#F4F4ED] text-[#354B38]
              hover:bg-[#E7E8DC] transition-colors
            "
          >
            <ArrowUp size={20} />
          </button>
        </div>
      </div>
    </>
  );
}
