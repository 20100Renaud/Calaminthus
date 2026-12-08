import { useState, useEffect, useRef } from "react";
import { NavLink } from "react-router";
import { House, Menu, X } from "lucide-react";
import logo from "../assets/logos/Logo.webp";

const links = [
  { name: "À propos", path: "/a-propos" },
  { name: "Tisanes", path: "/tisanes" },
  { name: "Contact", path: "/contact" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [showHeader, setShowHeader] = useState(true);

  const lastScrollY = useRef(0);

  const closeMenu = () => setIsOpen(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const previousScrollY = lastScrollY.current;
      const difference = currentScrollY - previousScrollY;

      if (currentScrollY <= 80) {
        setShowHeader(true);
      } else if (difference < -2) {
        // Scroll vers le haut
        setShowHeader(true);
      } else if (difference > 2) {
        // Scroll vers le bas
        setShowHeader(false);
        setIsOpen(false);
      }

      lastScrollY.current = currentScrollY;
    };

    lastScrollY.current = window.scrollY;

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header className="w-full bg-[#F4F4ED]">
      {/* Logo et présentation */}
      <div
        className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
          showHeader ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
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

              {/* Hamburger mobile */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="sm:hidden shrink-0 text-[#354B38] p-2 rounded-lg hover:bg-[#E7E8DC] transition-colors"
                aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
                aria-expanded={isOpen}
              >
                {isOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation desktop : toujours visible */}
      <nav className="hidden sm:flex sticky top-0 z-50 items-center justify-center gap-3 bg-[#F4F4ED] border-y border-[#D8DDCE] py-2">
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

      {/* Menu hamburger mobile */}
      {isOpen && (
        <nav className="sm:hidden sticky top-0 z-50 border-t border-[#D8DDCE] bg-[#F4F4ED] px-6 py-4 flex flex-col gap-2">
          <NavLink
            to="/"
            end
            onClick={closeMenu}
            className={({ isActive }) =>
              `flex items-center justify-center gap-2 px-4 py-3 rounded-full font-medium text-sm transition-colors ${
                isActive
                  ? "bg-[#354B38] text-white"
                  : "text-[#354B38] hover:bg-[#E7E8DC]"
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
                `text-center px-4 py-3 rounded-full font-medium text-sm transition-colors ${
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
      )}
    </header>
  );
}
