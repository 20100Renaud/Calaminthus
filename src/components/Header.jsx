import { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router";
import { House, Menu, X, ArrowUp } from "lucide-react";
import logo from "../assets/logos/Logo.webp";
import NavButton from "./NavButton";

const links = [
  { name: "À propos", path: "/a-propos" },
  { name: "Tisanes", path: "/tisanes" },
  { name: "Contact", path: "/contact" },
];

export default function Header({ openMenu, setOpenMenu, hasSections }) {
  const [showFloatingMenu, setShowFloatingMenu] = useState(false);

  const isOpen = openMenu === "main";
  const location = useLocation();
  const isHome = location.pathname === "/";

  // Ombre uniquement si aucune navigation de sections n'existe
  const navShadow = hasSections ? "" : "shadow-md border-b border-[#D8DDCE]";

  const toggleMenu = () => {
    setOpenMenu(isOpen ? null : "main");
  };

  const closeMenu = () => setOpenMenu(null);

  // Gestion de la navigation flottante
  useEffect(() => {
    const handleScroll = () => {
      const shouldShow = window.scrollY > 150;

      setShowFloatingMenu((previous) =>
        previous === shouldShow ? previous : shouldShow,
      );

      if (!shouldShow) {
        setOpenMenu((current) => (current === "main" ? null : current));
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

  return (
    <header className="relative w-full bg-[#F4F4ED]">
      {/* Logo et présentation */}
      <div
        aria-hidden={isHome}
        inert={isHome}
        className={`
          bg-[#F4F4ED] overflow-hidden
          sm:transition-[max-height,opacity,transform]
          sm:duration-500
          ${
            isHome
              ? "max-h-0 opacity-0 sm:max-h-0 sm:opacity-0"
              : "max-h-56 opacity-100 sm:max-h-56 sm:opacity-100"
          }
        `}
      >
        <div className="mx-auto py-3 sm:py-5 bg-[#F4F4ED] border-b border-[#D8DDCE]">
          <div className="flex flex-col sm:flex-row items-center sm:items-end sm:gap-4 justify-center">
            <NavLink
              to="/"
              aria-label="Retour à l'accueil"
              onClick={closeMenu}
              className="shrink-0"
            >
              <img
                src={logo}
                alt="Calaminthus"
                className="h-14 sm:h-16 w-auto object-contain cursor-pointer"
              />
            </NavLink>

            <div className="sm:hidden flex items-center justify-center gap-2">
              <span className="w-7 h-px bg-[#A4AD91]" />
              <span className="text-[#657653] text-xs">✧</span>
              <span className="w-7 h-px bg-[#A4AD91]" />
            </div>

            <div className="text-center font-serif text-[#354B38] leading-tight">
              <p className="text-sm sm:text-base md:text-lg italic tracking-wide">
                La nature en infusion,
              </p>
              <p className="text-sm sm:text-base md:text-lg italic tracking-wide">
                le bien-être en harmonie.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation principale desktop */}
      <div className="hidden sm:block h-[52px]">
        <nav
          aria-label="Navigation principale"
          className={`
            flex items-center justify-center gap-3
            bg-[#F4F4ED]/95 py-2
            transition-shadow duration-300
            ${navShadow}
            ${
              showFloatingMenu
                ? "fixed top-0 left-0 right-0 z-50"
                : "relative w-full"
            }
          `}
        >
          <NavLink to="/" end>
            {({ isActive }) => (
              <NavButton
                active={isActive}
                size="desktop"
                variant="desktop"
                aria-label="Accueil"
                title="Accueil"
              >
                <House size={19} strokeWidth={2} />
              </NavButton>
            )}
          </NavLink>

          {links.map((link) => (
            <NavLink key={link.path} to={link.path}>
              {({ isActive }) => (
                <NavButton
                  active={isActive}
                  size="desktop"
                  variant="desktop"
                  className="relative"
                >
                  {link.name}

                  {isActive && hasSections && (
                    <span
                      className="
                        absolute top-full left-1/2 -translate-x-1/2
                        w-0 h-0
                        border-l-[5px] border-l-transparent
                        border-r-[5px] border-r-transparent
                        border-t-[5px] border-t-[#354B38]
                      "
                    />
                  )}
                </NavButton>
              )}
            </NavLink>
          ))}

          {showFloatingMenu && (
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
              className="
                  absolute right-6
                  flex items-center justify-center
                  w-9 h-9 rounded-full
                  text-[#354B38]
                  hover:bg-[#E7E8DC]
                  transition-colors duration-300
                  cursor-pointer
                "
            >
              <ArrowUp size={20} strokeWidth={2} />
            </button>
          )}
        </nav>
      </div>

      {/* Hamburger mobile */}
      {!isOpen && (
        <button
          onClick={toggleMenu}
          aria-label="Ouvrir le menu"
          aria-expanded={false}
          className={`
            sm:hidden fixed top-3 right-3 z-[70]
            p-3 rounded-full transition-all duration-300
            ${
              showFloatingMenu
                ? "bg-[#354B38] text-white shadow-lg"
                : "bg-transparent text-[#354B38] shadow-none"
            }
          `}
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
          className="sm:hidden fixed inset-0 z-[60] bg-black/20 backdrop-blur-sm"
        />
      )}

      {/* Menu principal mobile */}
      {isOpen && (
        <nav
          aria-label="Navigation principale mobile"
          className={`
            sm:hidden fixed top-4 left-4 right-4 z-[70]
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
            <NavLink to="/" end onClick={closeMenu}>
              {({ isActive }) => (
                <NavButton active={isActive} className="w-full">
                  <House size={18} />
                  Accueil
                </NavButton>
              )}
            </NavLink>

            {links.map((link) => (
              <NavLink key={link.path} to={link.path} onClick={closeMenu}>
                {({ isActive }) => (
                  <NavButton active={isActive} className="w-full">
                    {link.name}
                  </NavButton>
                )}
              </NavLink>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
