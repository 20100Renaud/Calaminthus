import { House } from "lucide-react";
import Home from "./pages/Home";
import About from "./pages/About";
import Tisanes from "./pages/Tisanes";
import Plantes from "./pages/Plantes";
import Herboristerie from "./pages/Herboristerie";
import Creations from "./pages/Creations";
import Atelier from "./pages/Atelier";
import Contact from "./pages/Contact";

const links = [
  { name: "Accueil", path: "/", element: <Home />, icon: House },
  { name: "À propos", path: "/a-propos", element: <About /> },
  { name: "Tisanes", path: "/tisanes", element: <Tisanes /> },
  { name: "Plantes", path: "/plantes", element: <Plantes /> },
  { name: "Herboristerie", path: "/herboristerie", element: <Herboristerie /> },
  { name: "Créations", path: "/creations", element: <Creations /> },
  { name: "Atelier", path: "/atelier", element: <Atelier /> },
  { name: "Contact", path: "/contact", element: <Contact /> },
];

export default links;
