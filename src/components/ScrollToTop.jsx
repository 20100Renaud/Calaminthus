import { useEffect } from "react";
import { useLocation } from "react-router";

export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    // Si une ancre est présente dans l'URL
    if (hash) {
      const id = decodeURIComponent(hash.substring(1));

      // Attendre que la nouvelle page soit rendue
      requestAnimationFrame(() => {
        const element = document.getElementById(id);

        if (element) {
          element.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }
      });
    } else {
      // Sinon, revenir en haut de la page
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: "auto",
      });
    }
  }, [pathname, hash]);

  return null;
}
