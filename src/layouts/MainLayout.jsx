import { useState } from "react";
import { Outlet } from "react-router";
import Header from "../components/Header";
import ScrollToTop from "../components/ScrollToTop";

export default function MainLayout() {
  const [openMenu, setOpenMenu] = useState(null);

  return (
    <div className="min-h-screen flex flex-col">
      <ScrollToTop />

      <Header openMenu={openMenu} setOpenMenu={setOpenMenu} />

      <main className="flex-1 w-full bg-[#f4f1e7]">
        <Outlet
          context={{
            openMenu,
            setOpenMenu,
          }}
        />
      </main>

      <footer className="py-6 text-center text-sm text-gray-500 bg-[#f4f1e7]">
        Calaminthus © 2026 - Tous droits réservés
      </footer>
    </div>
  );
}
