import { NavLink } from "react-router";
import logo from "../assets/logos/Logo.webp";

const links = [
  { name: "Accueil", path: "/" },
  { name: "À propos", path: "/a-propos" },
  { name: "Tisanes", path: "/tisanes" },
];

export default function Header() {
  return (
    <header className="w-full bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-6">
        {/* Logo et slogan */}
        <div className="flex flex-col items-center mb-6">
          <img src={logo} alt="Calaminthus" className="h-16 w-16 " />

          <p className="flex flex-col text-sm text-center text-gray-500 mt-2">
            <span>Praticienne en herboristerie</span>
            <span className="-my-2">~</span>
            <span>Créatrice de tisanes sur-mesure</span>
          </p>
        </div>

        {/* Navigation */}
        <nav className="flex flex-col sm:flex-row justify-center items-center gap-3">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              className={({ isActive }) =>
                `px-6 py-2 rounded-full font-medium transition-colors ${
                  isActive
                    ? "bg-green-800 text-white"
                    : "text-green-800 hover:bg-green-100"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
