import { useEffect, useRef } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

export default function TeaCard({ tea, isOpen, onToggle }) {
  const cardRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    // Petit délai pour laisser le contenu apparaître
    const timeout = setTimeout(() => {
      if (!cardRef.current) return;

      const rect = cardRef.current.getBoundingClientRect();

      const headerOffset = 100;

      if (rect.top < headerOffset) {
        window.scrollBy({
          top: rect.top - headerOffset,
          behavior: "smooth",
        });
      }
    }, 100);

    return () => clearTimeout(timeout);
  }, [isOpen]);

  return (
    <article
      ref={cardRef}
      className="w-full self-start rounded-2xl bg-[#E7E8DC] border border-[#D8DDCE] overflow-hidden transition-colors duration-300"
    >
      {/* EN-TÊTE */}
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
      >
        <h3 className="text-xl md:text-2xl font-serif text-[#354B38]">
          {tea.title}
        </h3>

        {isOpen ? (
          <ChevronUp
            size={22}
            strokeWidth={1.5}
            className="shrink-0 text-[#657653]"
          />
        ) : (
          <ChevronDown
            size={22}
            strokeWidth={1.5}
            className="shrink-0 text-[#657653]"
          />
        )}
      </button>

      {/* CONTENU */}
      {isOpen && (
        <div className="px-6 pb-6">
          <div className="w-12 h-px bg-[#A5AE8B] mb-4" />

          <p className="text-xs uppercase tracking-wider text-[#657653] mb-3">
            Composition
          </p>

          <div className="flex flex-wrap gap-2 mb-5">
            {tea.composition.map((plant) => (
              <span
                key={plant}
                className="text-xs text-[#53604D] bg-[#F4F4ED] rounded-full px-3 py-1"
              >
                {plant}
              </span>
            ))}
          </div>

          <p className="text-sm leading-relaxed text-[#53604D]">
            {tea.description}
          </p>

          <div className="mt-5 -mx-6 -mb-6 px-6 py-4 bg-[#DDE1D3] border-t border-[#D0D6C8]">
            <p className="text-xs text-[#53604D]">
              <span className="font-semibold text-[#354B38]">
                Préparation :
              </span>{" "}
              {tea.dosage}
            </p>
          </div>
        </div>
      )}
    </article>
  );
}
