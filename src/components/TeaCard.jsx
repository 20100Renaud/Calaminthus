export default function TeaCard({ tea }) {
  return (
    <article className="flex flex-col rounded-2xl bg-[#E7E8DC] border border-[#D8DDCE] overflow-hidden transition-transform duration-300 hover:-translate-y-1">
      <div className="px-6 pt-6 pb-5 flex-1">
        <h3 className="text-2xl font-serif text-[#354B38]">{tea.title}</h3>

        <div className="w-12 h-px bg-[#A5AE8B] my-4" />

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
      </div>

      <div className="px-6 py-4 bg-[#DDE1D3] border-t border-[#D0D6C8]">
        <p className="text-xs text-[#53604D]">
          <span className="font-semibold text-[#354B38]">Préparation :</span>{" "}
          {tea.dosage}
        </p>
      </div>
    </article>
  );
}
