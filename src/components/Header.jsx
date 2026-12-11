import { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router";
import { Menu, X, ArrowUp } from "lucide-react";
import links from "../routes";
import NavButton from "./NavButton";

export default function Header({ openMenu, setOpenMenu, hasSections }) {
  const navigate = useNavigate();
  const [showScrollTop, setShowScrollTop] = useState(false);
  const isOpen = openMenu === "main";

  // Ouverture du menu
  const toggleMenu = () => {
    setOpenMenu(isOpen ? null : "main");
  };

  // Fermeture du menu
  const closeMenu = () => setOpenMenu(null);

  // Affichage de la flèche après 150px de scroll
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 150);
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Gestion de la navigation
  const [isNavigating, setIsNavigating] = useState(false);

  const navigateWithTransition = (e, path) => {
    e.preventDefault();

    if (isNavigating) return;

    setIsNavigating(true);

    window.dispatchEvent(new Event("page-navigation-start"));

    setTimeout(() => {
      closeMenu();
      navigate(path);
      setIsNavigating(false);
    }, 200);
  };

  return (
    <header className="sticky top-0 z-[70] w-full bg-[#F4F4ED]/5 border-b border-[#F4F4ED]">
      {/* Navigation desktop */}
      <div className="hidden min-[750px]:block h-[52px]">
        <nav
          aria-label="Navigation principale"
          className={`
            relative w-full
            flex items-center justify-center gap-3
            bg-[#F4F4ED]/95 py-2
            transition-shadow duration-300
            shadow-md border-b border-[#D8DDCE]
          `}
        >
          {links.map((link) => {
            const Icon = link.icon;

            return (
              <NavLink key={link.path} to={link.path} end={link.path === "/"}>
                {({ isActive }) => (
                  <NavButton
                    active={isActive}
                    size="desktop"
                    className="relative"
                    aria-label={link.name}
                    title={link.name}
                  >
                    {Icon ? <Icon size={19} strokeWidth={2} /> : link.name}

                    {isActive && hasSections && (
                      <span
                        className="
                          absolute top-full left-1/2 -translate-x-1/2
                          w-0 h-0
                          border-l-[5px] border-l-transparent
                          border-r-[5px] border-r-transparent
                          border-t-[5px] border-t-[#354B38]"
                      />
                    )}
                  </NavButton>
                )}
              </NavLink>
            );
          })}

          {/* Retour en haut */}
          <button
            type="button"
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: "smooth",
              })
            }
            aria-label="Retour en haut de page"
            title="Retour en haut"
            className={`
              absolute right-6
              flex items-center justify-center
              w-9 h-9 rounded-full
              bg-[#354B38] text-white
              hover:bg-[#435D46]
              transition-all duration-300 cursor-pointer
              ${
                showScrollTop
                  ? "opacity-100 pointer-events-auto"
                  : "opacity-0 pointer-events-none"
              }
            `}
          >
            <ArrowUp size={20} strokeWidth={2} />
          </button>
        </nav>
      </div>

      {/* Hamburger mobile */}
      {!isOpen && (
        <button
          onClick={toggleMenu}
          aria-label="Ouvrir le menu"
          aria-expanded={false}
          className="
            min-[750px]:hidden fixed top-3 left-3 z-[80]
            p-3 rounded-full
            bg-[#354B38] text-white shadow-lg
            transition-all duration-300
          "
        >
          <Menu size={23} />
        </button>
      )}

      {/* Voile flouté */}
      {isOpen && (
        <button
          type="button"
          aria-label="Fermer le menu"
          onClick={closeMenu}
          className="min-[750px]:hidden fixed inset-0 z-[85] bg-black/20 backdrop-blur"
        />
      )}

      {/* Menu principal mobile */}
      {isOpen && (
        <nav
          aria-label="Navigation principale mobile"
          className={`
            min-[750px]:hidden fixed top-2 left-4 right-4 z-[90]
            rounded-2xl border border-[#D8DDCE]
            bg-[#F4F4ED] p-3
            ${hasSections ? "" : "shadow-xl"}
          `}
        >
          <div className="flex items-center justify-between mb-3 px-1">
            <p className="font-serif italic font-semibold text-[#354B38]">
              Menu
            </p>

            <button
              onClick={closeMenu}
              aria-label="Fermer le menu"
              className="p-2 rounded-full text-[#354B38] hover:bg-[#E7E8DC]"
            >
              <X size={20} />
            </button>
          </div>

          <div className="flex flex-col gap-2">
            {links.map((link) => {
              const Icon = link.icon;

              return (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.path === "/"}
                  onClick={(e) => navigateWithTransition(e, link.path)}
                >
                  {({ isActive }) => (
                    <NavButton active={isActive} className="w-full">
                      {Icon ? <Icon size={18} /> : link.name}
                      {Icon ? link.name : null}
                    </NavButton>
                  )}
                </NavLink>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
