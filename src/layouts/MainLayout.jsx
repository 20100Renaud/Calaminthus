import { useState, useCallback } from "react";
import { Outlet, useLocation } from "react-router";
import Header from "../components/Header";
import ScrollToTop from "../components/ScrollToTop";
import SectionNav from "../components/SectionNav";
import { SectionProvider } from "../contexts/SectionProvider";
import { useSections } from "../contexts/useSections";

function LayoutContent() {
  const { sections } = useSections();
  const hasSections = sections.length > 0;
  const location = useLocation();

  const [menuState, setMenuState] = useState({
    pathname: location.pathname,
    value: null,
  });

  const openMenu =
    menuState.pathname === location.pathname ? menuState.value : null;

  const setOpenMenu = useCallback(
    (value) => {
      setMenuState({
        pathname: location.pathname,
        value,
      });
    },
    [location.pathname],
  );

  return (
    <div className="min-h-screen flex flex-col">
      <ScrollToTop />

      <Header
        openMenu={openMenu}
        setOpenMenu={setOpenMenu}
        hasSections={hasSections}
      />

      <SectionNav openMenu={openMenu} setOpenMenu={setOpenMenu} />

      <main className="filigrane-background flex-1 w-full">
        <Outlet
          context={{
            openMenu,
            setOpenMenu,
          }}
        />
      </main>

      <footer className="pt-6 pb-6 text-center text-sm text-gray-500 bg-[#f4f1e7]">
        <p>
          Calaminthus © 2026 - Tous droits réservés
          <span className="hidden sm:inline mx-2">|</span>
          <span className="block sm:inline">
            Développé par{" "}
            <a
              href="https://20100renaud.github.io/lun-e/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-gray-700 hover:text-gray-900 underline underline-offset-2 transition-colors"
            >
              Lun-e
            </a>
          </span>
        </p>
      </footer>
    </div>
  );
}

export default function MainLayout() {
  return (
    <SectionProvider>
      <LayoutContent />
    </SectionProvider>
  );
}
