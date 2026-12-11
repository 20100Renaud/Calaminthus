import { useEffect, useState } from "react";

export default function InstallPWA() {
  const [showInstall, setShowInstall] = useState(false);
  const [isIOS, setIsIOS] = useState(false);

  useEffect(() => {
    const ua = navigator.userAgent;

    // Détection iOS, y compris iPadOS
    const ios =
      /iPhone|iPad|iPod/.test(ua) ||
      (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

    // Détection application déjà installée
    const isStandalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      navigator.standalone === true;

    setIsIOS(ios);

    // Afficher uniquement si l'application n'est pas installée
    setShowInstall(!isStandalone);
  }, []);

  if (!showInstall) return null;

  return (
    <div className="fixed bottom-4 inset-x-4 sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2 w-fit z-[9999] text-[#F4F1E7]">
      <div className="flex flex-col items-center rounded-2xl bg-[#354B38] p-5 shadow-xl text-center w-fit">
        <div className="gap-3">
          <div>
            <h3 className="text-lg font-semibold">Installer Calaminthus</h3>

            <p className="mt-2 text-sm leading-relaxed">
              Retrouvez Calaminthus directement sur votre écran d'accueil.
            </p>
          </div>
        </div>

        {isIOS && (
          <div className="mt-4 text-sm leading-relaxed">
            <p>1. Ouvrez cette page dans Safari.</p>

            <p className="mt-2">2. Appuyez sur le bouton Partager.</p>

            <p className="mt-2">3. Sélectionnez « Sur l'écran d'accueil ».</p>

            <p className="mt-2">4. Appuyez sur « Ajouter ».</p>
          </div>
        )}

        {!isIOS && (
          <p className="mt-4 text-sm">
            Utilisez le menu de votre navigateur pour installer l'application.
          </p>
        )}

        <button
          onClick={() => setShowInstall(false)}
          className="mt-5 w-fit rounded-xl bg-[#F4F1E7] px-4 py-3 font-semibold text-[#354B38]"
        >
          J'ai compris
        </button>
      </div>

      <button
        onClick={() => setShowInstall(false)}
        aria-label="Fermer"
        className="absolute top-2 right-4 text-xl"
      >
        ×
      </button>
    </div>
  );
}
