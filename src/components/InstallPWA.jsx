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
    <div className="fixed bottom-4 left-4 right-4 z-[9999]">
      <div className="rounded-2xl bg-[#354B38] p-5 text-[#F4F1E7] shadow-xl">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold">Installer Calaminthus</h3>

            <p className="mt-2 text-sm leading-relaxed">
              Retrouvez Calaminthus directement sur votre écran d'accueil.
            </p>
          </div>

          <button
            onClick={() => setShowInstall(false)}
            aria-label="Fermer"
            className="text-xl"
          >
            ×
          </button>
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
          className="mt-5 w-full rounded-xl bg-[#F4F1E7] px-4 py-3 font-semibold text-[#354B38]"
        >
          J'ai compris
        </button>
      </div>
    </div>
  );
}
