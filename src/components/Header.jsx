import { useState, useEffect } from "react";
import { NavLink } from "react-router";
import { House, Menu, X } from "lucide-react";
import logo from "../assets/logos/Logo.webp";

const links = [
  { name: "À propos", path: "/a-propos" },
  { name: "Tisanes", path: "/tisanes" },
  { name: "Contact", path: "/contact" },
];

export default function Header({ openMenu, setOpenMenu }) {
  const [showFloatingMenu, setShowFloatingMenu] = useState(false);

  const isOpen = openMenu === "main";

  const toggleMenu = () => {
    setOpenMenu(isOpen ? null : "main");
  };

  const closeMenu = () => setOpenMenu(null);

  useEffect(() => {
    const handleScroll = () => {
      const shouldShow = window.scrollY > 150;

      setShowFloatingMenu((previous) =>
        previous === shouldShow ? previous : shouldShow,
      );

      if (!shouldShow && isOpen) {
        setOpenMenu(null);
      }
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => window.removeEventListener("scroll", handleScroll);
  }, [isOpen, setOpenMenu]);

  return (
    <header className="relative w-full bg-[#F4F4ED]">
      {/* Logo et présentation */}
      <div className="bg-[#F4F4ED]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-5">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 sm:flex-col sm:gap-2 sm:flex-1">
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

              <div className="text-left sm:text-center font-serif italic text-[#354B38] leading-tight">
                <p className="text-xs sm:text-sm md:text-base font-medium">
                  Praticienne en herboristerie
                </p>
                <p className="text-xs sm:text-sm md:text-base font-medium">
                  Créatrice de tisanes à la demande
                </p>
                <p className="text-xs sm:text-sm md:text-base font-medium">
                  Artisanat et activités découvertes
                </p>
              </div>
            </div>

            {/* Hamburger initial mobile */}
            <button
              onClick={toggleMenu}
              className="sm:hidden shrink-0 text-[#354B38] p-2 rounded-lg hover:bg-[#E7E8DC]"
              aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
              aria-expanded={isOpen}
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Navigation desktop */}
      <nav className="hidden sm:flex items-center justify-center gap-3 bg-[#F4F4ED] border-y border-[#D8DDCE] py-2">
        <NavLink
          to="/"
          end
          aria-label="Accueil"
          title="Accueil"
          className={({ isActive }) =>
            `p-3 rounded-full transition-colors ${
              isActive
                ? "bg-[#354B38] text-white"
                : "text-[#354B38] hover:bg-[#E7E8DC]"
            }`
          }
        >
          <House size={19} strokeWidth={2} />
        </NavLink>

        {links.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            className={({ isActive }) =>
              `whitespace-nowrap px-4 md:px-5 py-2 rounded-full font-medium text-sm transition-colors ${
                isActive
                  ? "bg-[#354B38] text-white"
                  : "text-[#354B38] hover:bg-[#E7E8DC]"
              }`
            }
          >
            {link.name}
          </NavLink>
        ))}
      </nav>

      {/* Hamburger flottant mobile */}
      {showFloatingMenu && (
        <button
          onClick={toggleMenu}
          aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={isOpen}
          className="sm:hidden fixed top-3 right-3 z-[70] p-3 rounded-full bg-[#354B38] text-white shadow-lg"
        >
          {isOpen ? <X size={23} /> : <Menu size={23} />}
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
        <nav className="sm:hidden fixed top-16 left-4 right-4 z-[70] rounded-2xl border border-[#D8DDCE] bg-[#F4F4ED] p-3 shadow-xl">
          <div className="flex items-center justify-between mb-3 px-1">
            <p className="font-serif italic font-semibold text-[#354B38]">
              Navigation principale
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
            <NavLink
              to="/"
              end
              onClick={closeMenu}
              className={({ isActive }) =>
                `flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-medium text-sm ${
                  isActive
                    ? "bg-[#354B38] text-white"
                    : "bg-white text-[#354B38] hover:bg-[#E7E8DC]"
                }`
              }
            >
              <House size={18} />
              Accueil
            </NavLink>

            {links.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `text-center px-4 py-3 rounded-xl font-medium text-sm ${
                    isActive
                      ? "bg-[#354B38] text-white"
                      : "bg-white text-[#354B38] hover:bg-[#E7E8DC]"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
