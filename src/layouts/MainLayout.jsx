import { useState, useEffect } from "react";
import { Outlet, useLocation } from "react-router";
import Header from "../components/Header";
import ScrollToTop from "../components/ScrollToTop";
import SectionNav from "../components/SectionNav";
import { SectionProvider, useSections } from "../contexts/SectionContext";

function LayoutContent() {
  const [openMenu, setOpenMenu] = useState(null);
  const { setSections, sections } = useSections();
  const hasSections = sections.length > 0;
  const location = useLocation();

  useEffect(() => {
    setSections([]);
    setOpenMenu(null);
  }, [location.pathname, setSections]);

  return (
    <div className="min-h-screen flex flex-col">
      <ScrollToTop />

      <Header
        openMenu={openMenu}
        setOpenMenu={setOpenMenu}
        hasSections={hasSections}
      />

      <SectionNav openMenu={openMenu} setOpenMenu={setOpenMenu} />


      <main className="flex-1 w-full bg-[#f4f1e7]">
        <Outlet
          context={{
            openMenu,
            setOpenMenu,
          }}
        />
      </main>

      <footer className="pt-6 pb-20 sm:pb-6 text-center text-sm text-gray-500 bg-[#f4f1e7]">
        Calaminthus © 2026 - Tous droits réservés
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
