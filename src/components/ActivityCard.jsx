export default function ActivityCard({
  title,
  description,
  image,
  imageAlt,
  className = "",
}) {
  return (
    <article
      className={`overflow-hidden rounded-2xl bg-[#E7E8DC]
        border border-[#D8DDCE]
        transition-transform duration-300
        hover:-translate-y-1 ${className}`}
    >
      {image && (
        <img
          src={image}
          alt={imageAlt || ""}
          className="w-full aspect-[6/3] object-cover"
        />
      )}

      <div className="px-6 py-4">
        <h3 className="text-xl font-serif text-[#354B38]">{title}</h3>

        <p className="text-xs leading-relaxed text-[#53604D]">{description}</p>
      </div>
    </article>
  );
}
