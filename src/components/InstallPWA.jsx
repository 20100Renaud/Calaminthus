import { useState, useEffect } from "react";
import { SquareArrowUpExit, X, MonitorDown, Copy, Check } from "lucide-react";

const STORAGE_KEY = "calaminthus-install-dismissed";

export default function InstallPWA() {
  const [platform] = useState(() => {
    if (typeof navigator === "undefined") return "other";

    const ua = navigator.userAgent;

    const isIOS =
      /iPhone|iPad|iPod/.test(ua) ||
      (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

    const isAndroid = /Android/i.test(ua);

    return isIOS ? "ios" : isAndroid ? "android" : "other";
  });

  const [installed, setInstalled] = useState(() => {
    return (
      window.matchMedia("(display-mode: standalone)").matches ||
      navigator.standalone === true
    );
  });

  const [showInstall, setShowInstall] = useState(() => {
    return localStorage.getItem("calaminthus-install-dismissed") !== "true";
  });

  const [copied, setCopied] = useState(false);
  const copyUrl = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);

      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("Impossible de copier l'URL :", error);
    }
  };
  useEffect(() => {
    const handleInstalled = () => {
      setInstalled(true);
      setShowInstall(false);
    };

    window.addEventListener("appinstalled", handleInstalled);

    return () => {
      window.removeEventListener("appinstalled", handleInstalled);
    };
  }, []);

  const dismissInstall = () => {
    localStorage.setItem(STORAGE_KEY, "true");
    setShowInstall(false);
  };

  if (installed || !showInstall) {
    return null;
  }

  return (
    <div className="fixed bottom-4 inset-x-4 sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2 w-fit z-[9999] text-[#F4F1E7]">
      <div className="relative flex flex-col items-center rounded-2xl bg-[#354B38] p-5 shadow-xl text-center w-fit max-w-sm">
        <button
          onClick={dismissInstall}
          aria-label="Fermer"
          className="absolute top-3 right-3 text-[#F4F1E7]/70 hover:text-[#F4F1E7] transition-colors cursor-pointer"
        >
          <X size={20} />
        </button>

        <div className="pr-5">
          <h3 className="text-lg font-semibold">Installer Calaminthus</h3>

          <p className="mt-2 text-sm leading-relaxed">
            Retrouvez Calaminthus directement sur votre écran d'accueil.
          </p>
        </div>

        {platform === "ios" && (
          <div className="mt-4 text-sm leading-relaxed text-left">
            <div className="flex items-center justify-between gap-3">
              <p>1. Ouvrez cette page dans Safari.</p>

              <button
                onClick={copyUrl}
                className="inline-flex items-center gap-1.5 shrink-0 rounded-lg bg-[#F4F1E7]/15 px-2.5 py-1.5 text-xs font-medium hover:bg-[#F4F1E7]/25 transition-colors cursor-pointer"
                aria-label="Copier l'adresse de la page"
              >
                {copied ? (
                  <>
                    <Check size={14} />
                    Copié !
                  </>
                ) : (
                  <>
                    <Copy size={14} />
                    Copier
                  </>
                )}
              </button>
            </div>

            <p className="mt-2">
              2. Appuyez sur le bouton Partager{" "}
              <SquareArrowUpExit size={16} className="inline" />.
            </p>

            <p className="mt-2">3. Sélectionnez « Sur l'écran d'accueil ».</p>

            <p className="mt-2">4. Appuyez sur « Ajouter ».</p>
          </div>
        )}

        {platform === "android" && (
          <p>
            Dans le menu du navigateur (⋮), sélectionner
            <strong> Installer l'application </strong>
            ou <strong> Ajouter à l'écran d'accueil </strong>.
          </p>
        )}

        {platform === "other" && (
          <p className="mt-4 text-sm leading-relaxed">
            Utilisez le bouton d'installation de votre navigateur pour ajouter
            Calaminthus à votre appareil{" "}
            <MonitorDown size={16} className="inline" />
          </p>
        )}

        <button
          onClick={dismissInstall}
          className="mt-5 w-fit rounded-xl bg-[#F4F1E7] px-4 py-3 font-semibold text-[#354B38] hover:bg-white transition-colors cursor-pointer"
        >
          J'ai compris
        </button>
      </div>
    </div>
  );
}
