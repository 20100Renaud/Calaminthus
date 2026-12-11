import { useEffect, useState } from "react";
import NavButton from "./NavButton";
import { ArrowUp, ChevronDown, List, X } from "lucide-react";
import { useSections } from "../contexts/useSections";

export default function SectionNav({ openMenu, setOpenMenu }) {
  const { sections: items } = useSections();
  const hasSections = items.length > 0;
  const [activeSection, setActiveSection] = useState(items[0]?.id ?? null);
  const [showControls, setShowControls] = useState(false);
  const isOpen = openMenu === "sections";
  const activeSectionId = items.some((item) => item.id === activeSection)
    ? activeSection
    : (items[0]?.id ?? null);

  // Réinitialisation de l'animation de la barre flottante au changement de page
  useEffect(() => {
    const handlePageNavigation = () => {
      setShowControls(false);
    };

    window.addEventListener("page-navigation-start", handlePageNavigation);

    return () => {
      window.removeEventListener("page-navigation-start", handlePageNavigation);
    };
  }, []);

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
      <div
        className={`
          hidden min-[750px]:block
          fixed
          top-[52px] left-0 z-[65] w-full
          transition-all duration-600 ease-out
          ${
            hasSections
              ? "opacity-100 translate-y-0"
              : "opacity-0 -translate-y-14 pointer-events-none"
          }
        `}
      >
        {hasSections && (
          <nav aria-label="Navigation des sections" className=" w-full">
            <div className="relative w-fit mx-auto px-6 py-1 bg-[#F4F4ED]/95 shadow-md border border-[#D8DDCE] rounded-b-full">
              <div className="flex flex-wrap items-center justify-center gap-2">
                {items.map((item) => (
                  <NavButton
                    key={item.id}
                    active={activeSectionId === item.id}
                    size="section"
                    as="a"
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      goToSection(item.id);
                    }}
                    aria-current={
                      activeSectionId === item.id ? "location" : undefined
                    }
                  >
                    {item.label}
                  </NavButton>
                ))}
              </div>
            </div>
          </nav>
        )}
      </div>

      {/* Fond flouté mobile */}
      {hasSections && isOpen && showControls && (
        <div
          aria-hidden="true"
          onClick={() => setOpenMenu(null)}
          className="min-[750px]:hidden fixed inset-0 z-[50] bg-black/20 backdrop-blur"
        />
      )}

      {/* Navigation flottante mobile */}
      <div
        className={`
          min-[750px]:hidden fixed top-3 z-[60]
          ${hasSections ? "right-3 left-20" : "right-3 left-auto"}
          transition-all duration-300 ease-out
          ${
            showControls
              ? "opacity-100 translate-y-0"
              : "opacity-0 -translate-y-8 pointer-events-none"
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
                  active={activeSectionId === item.id}
                  onClick={() => goToSection(item.id)}
                  aria-current={
                    activeSectionId === item.id ? "location" : undefined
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
        {!isOpen && (
          <>
            {hasSections ? (
              <div
                className="
                  flex items-center justify-between gap-3
                  rounded-full bg-[#354B38] p-1 shadow-lg
                "
              >
                <button
                  onClick={() => setOpenMenu("sections")}
                  aria-label="Afficher les sections"
                  className="
                    flex flex-1 items-center justify-center gap-2
                    px-4 py-2 rounded-full
                    text-white font-medium text-sm
                  "
                >
                  <List size={19} />
                  Sections
                  <ChevronDown size={17} />
                </button>

                <div className="w-px h-7 bg-white/30" />

                <button
                  onClick={goToTop}
                  aria-label="Retour en haut de page"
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
            ) : (
              <button
                onClick={goToTop}
                aria-label="Retour en haut de page"
                title="Retour en haut"
                className="
                  flex items-center justify-center
                  w-12 h-12 rounded-full
                  bg-[#354B38] text-white
                  shadow-lg
                "
              >
                <ArrowUp size={22} />
              </button>
            )}
          </>
        )}
      </div>
    </>
  );
}
